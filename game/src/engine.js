// The engine: input, walking, dialogue, and everything drawn over the painted scene —
// the hotspot glints, the hover label, the dialogue panel and the inventory strip.
// It owns no story; it asks the scenes what a click means and carries out the answer.

import { FIELD, FONT, FONT_UI, PALETTE, UI, WALK } from './config.js';
import { ITEMS } from './state.js';
import { NO_USE_LINE, SCENES } from './scenes.js';
import { ENDING_CARD, ENDING_LINES, INTRO } from './story.js';
import { drawGlint, drawItemIcon, drawWren, paintCottage, paintEnding, paintLampRoom, paintShed, paintYard } from './paint.js';

const PAINTERS = { cottage: paintCottage, yard: paintYard, shed: paintShed, lamp: paintLampRoom, ending: paintEnding };

export function createEngine(canvas, state, announce) {
  const ctx = canvas.getContext('2d');
  canvas.width = FIELD.width;
  canvas.height = FIELD.height;

  // The effects the scenes act through: speak, travel, and end the game.
  const fx = {
    say(lines) {
      state.dialogue = { lines, index: 0 };
      announce(lines[0].who ? `${lines[0].who}: ${lines[0].text}` : lines[0].text);
    },
    goto(scene, x, y) {
      state.scene = scene;
      state.wren.x = x;
      state.wren.y = y;
      state.wren.target = null;
      state.pending = null;
      state.hover = null;
      announce(SCENES[scene].title);
    },
    endGame() {
      state.afterDialogue = 'ending';
    },
  };

  function sceneHotspots() {
    return SCENES[state.scene].hotspots;
  }

  function hotspotAt(x, y) {
    const list = sceneHotspots();
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const r = list[i].rect;
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return list[i];
    }
    return null;
  }

  function walkTo(x, y, pending) {
    state.wren.target = { x, y: Math.min(WALK.maxY, Math.max(WALK.minY, y)) };
    state.pending = pending ?? null;
  }

  function advanceDialogue() {
    const d = state.dialogue;
    if (!d) return;
    d.index += 1;
    if (d.index < d.lines.length) {
      const line = d.lines[d.index];
      announce(line.who ? `${line.who}: ${line.text}` : line.text);
      return;
    }
    state.dialogue = null;
    if (state.afterDialogue === 'ending') {
      state.afterDialogue = 'card';
      state.scene = 'ending';
      state.dialogue = { lines: ENDING_LINES, index: 0 };
      announce(`Soma: ${ENDING_LINES[0].text}`);
    } else if (state.afterDialogue === 'card') {
      state.afterDialogue = null;
      state.flags.ending = true;
    }
  }

  function useHotspot(hotspot) {
    if (state.selected) {
      const handler = hotspot.withItem?.[state.selected];
      const item = state.selected;
      state.selected = null;
      if (handler) handler(state, fx);
      else fx.say([{ who: 'Wren', text: NO_USE_LINE }]);
      return;
    }
    hotspot.use(state, fx);
  }

  function click(x, y, button) {
    if (state.flags.ending) {
      if (button === 0) restart();
      return;
    }
    if (state.dialogue) {
      if (button === 0) advanceDialogue();
      return;
    }
    if (button === 2) {
      if (state.selected) {
        state.selected = null;
        return;
      }
      const hotspot = hotspotAt(x, y);
      if (hotspot) fx.say([{ who: null, text: hotspot.look }]);
      return;
    }
    // The inventory strip: pick an object up, or put it down.
    if (y >= UI.stripY) {
      const slot = Math.floor((x - UI.slotFirstX) / (UI.slotSize + UI.slotGap));
      const id = state.inventory[slot];
      if (id && x - UI.slotFirstX - slot * (UI.slotSize + UI.slotGap) <= UI.slotSize) {
        if (state.selected === id) fx.say([{ who: null, text: ITEMS[id].hint }]);
        else {
          state.selected = id;
          announce(`${ITEMS[id].name} selected.`);
        }
      } else state.selected = null;
      return;
    }
    const hotspot = hotspotAt(x, y);
    if (hotspot) walkTo(hotspot.walk.x, hotspot.walk.y, () => useHotspot(hotspot));
    else {
      state.selected = null;
      walkTo(x, y, null);
    }
  }

  function restart() {
    const fresh = createFreshState();
    for (const key of Object.keys(state)) delete state[key];
    Object.assign(state, fresh);
    fx.say(INTRO);
  }

  // Filled in below by main.js's state import without a cycle: see setFreshFactory.
  let createFreshState = null;

  function move(x, y) {
    if (state.dialogue || state.flags.ending) {
      canvas.style.cursor = 'default';
      state.hover = null;
      return;
    }
    if (y >= UI.stripY) {
      canvas.style.cursor = 'pointer';
      state.hover = null;
      return;
    }
    const hotspot = hotspotAt(x, y);
    state.hover = hotspot;
    canvas.style.cursor = hotspot ? 'pointer' : 'default';
  }

  function update(dt) {
    const wren = state.wren;
    if (!wren.target || state.dialogue) return;
    const dx = wren.target.x - wren.x;
    const dy = wren.target.y - wren.y;
    const dist = Math.hypot(dx, dy);
    const stepLen = WALK.speed * dt;
    if (dist <= Math.max(WALK.arrive, stepLen)) {
      wren.x = wren.target.x;
      wren.y = wren.target.y;
      wren.target = null;
      const pending = state.pending;
      state.pending = null;
      if (pending) pending();
      return;
    }
    wren.x += (dx / dist) * stepLen;
    wren.y += (dy / dist) * stepLen;
    if (Math.abs(dx) > 2) wren.facing = dx > 0 ? 1 : -1;
    wren.walkPhase += dt * 11;
  }

  function wrap(text, maxWidth, font) {
    ctx.font = font;
    const words = text.split(' ');
    const lines = [];
    let line = '';
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawPanel() {
    const d = state.dialogue;
    if (!d) return;
    const line = d.lines[d.index];
    // The panel rides at the top of the stage, so the speaker stays in view below it:
    // a dialogue that hid the character would hide the game.
    const y0 = 14;
    ctx.fillStyle = PALETTE.panel;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(16, y0, FIELD.width - 32, UI.panelHeight, 10);
    ctx.fill();
    ctx.stroke();
    let ty = y0 + 34;
    if (line.who) {
      ctx.fillStyle = PALETTE.brass;
      ctx.font = `bold 19px ${FONT_UI}`;
      ctx.fillText(line.who.toUpperCase(), 36, ty);
      ty += 30;
    }
    ctx.fillStyle = PALETTE.text;
    const lines = wrap(line.text, FIELD.width - 90, `23px ${FONT}`);
    for (const l of lines.slice(0, 3)) {
      ctx.font = `23px ${FONT}`;
      ctx.fillText(l, 36, ty);
      ty += 29;
    }
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `14px ${FONT_UI}`;
    const more = d.index < d.lines.length - 1 ? 'click ▸' : 'click ✕';
    ctx.fillText(more, FIELD.width - 92, y0 + UI.panelHeight - 14);
  }

  function drawStrip() {
    ctx.fillStyle = 'rgba(10, 12, 20, 0.94)';
    ctx.fillRect(0, UI.stripY, FIELD.width, UI.stripHeight);
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(0, UI.stripY, FIELD.width, 2);
    state.inventory.forEach((id, i) => {
      const x = UI.slotFirstX + i * (UI.slotSize + UI.slotGap);
      const y = UI.stripY + 6;
      ctx.fillStyle = state.selected === id ? 'rgba(201,151,63,0.35)' : 'rgba(255,255,255,0.06)';
      ctx.strokeStyle = state.selected === id ? PALETTE.brass : 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, UI.slotSize, UI.slotSize, 8);
      ctx.fill();
      ctx.stroke();
      drawItemIcon(ctx, id, x + 4, y + 4, 44);
    });
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `15px ${FONT_UI}`;
    const label = state.selected ? `Carrying: ${ITEMS[state.selected].name} — click a place to use it` : SCENES[state.scene].title;
    ctx.fillText(label, 640, UI.stripY + 38);
  }

  function drawHoverLabel(x, y) {
    const hotspot = state.hover;
    if (!hotspot) return;
    const label = state.selected ? `${ITEMS[state.selected].name} → ${hotspot.name}` : hotspot.name;
    ctx.font = `16px ${FONT_UI}`;
    const w = ctx.measureText(label).width + 20;
    const lx = Math.min(FIELD.width - w - 8, Math.max(8, x + 16));
    const ly = Math.max(8, y - 38);
    ctx.fillStyle = PALETTE.panel;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(lx, ly, w, 26, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(label, lx + 10, ly + 18);
  }

  function drawCard() {
    ctx.fillStyle = 'rgba(6, 8, 16, 0.55)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    const lines = ENDING_CARD.split('\n');
    ctx.textAlign = 'center';
    lines.forEach((line, i) => {
      if (i === 0) {
        ctx.fillStyle = PALETTE.lampGlow;
        ctx.font = `44px ${FONT}`;
      } else if (line.startsWith('—')) {
        ctx.fillStyle = PALETTE.brass;
        ctx.font = `26px ${FONT}`;
      } else {
        ctx.fillStyle = PALETTE.text;
        ctx.font = `22px ${FONT}`;
      }
      ctx.fillText(line, FIELD.width / 2, 250 + i * 44);
    });
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `15px ${FONT_UI}`;
    ctx.fillText('click to keep the light again', FIELD.width / 2, 250 + lines.length * 44 + 16);
    ctx.textAlign = 'left';
  }

  function draw(t, pointer) {
    PAINTERS[state.scene](ctx, state, t);
    if (state.scene !== 'ending') {
      // The glints stay lit while someone is speaking: what can be used should
      // never stop looking usable just because a line is on screen.
      sceneHotspots().forEach((hotspot, i) => {
        drawGlint(ctx, hotspot.rect.x + hotspot.rect.w / 2, hotspot.rect.y + 16, t, i * 1.37);
      });
      drawWren(ctx, state, t);
      if (pointer && state.hover) drawHoverLabel(pointer.x, pointer.y);
    }
    drawPanel();
    drawStrip();
    if (state.flags.ending) drawCard();
  }

  return {
    click,
    move,
    update,
    draw,
    setFreshFactory(factory) { createFreshState = factory; },
    start() { fx.say(INTRO); },
  };
}
