// Boot and the one loop: clicks walk Wren and use what she reaches, the world advances
// in fixed 1/60 s steps, and the painter paints what is there. The game moves between
// four scenes and ends, once, with the light lit.
//
// ?shot=cover|cottage|lamp|ending stages that scene instead of running the loop,
// paints it twice and sets window.__shotReady for a screenshot.
import { STEP } from './config.js';
import { createState } from './state.js';
import { createEngine } from './engine.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const state = createState();
const engine = createEngine(canvas, state, (message) => { status.textContent = message; });
engine.setFreshFactory(createState);

// A handle for the keeper's own tools: the screenshot staging and the play-test rig
// read the state here instead of guessing from pixels.
window.__game = { state, engine };

function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

if (shot) {
  stageShot(shot, state);
  let painted = 0;
  const paint = () => {
    engine.draw(2.4, null);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  };
  requestAnimationFrame(paint);
} else {
  let pointer = null;
  canvas.addEventListener('pointermove', (event) => {
    pointer = toLogical(event);
    engine.move(pointer.x, pointer.y);
  });
  canvas.addEventListener('pointerdown', (event) => {
    const p = toLogical(event);
    engine.click(p.x, p.y, event.button === 2 ? 2 : 0);
  });
  canvas.addEventListener('contextmenu', (event) => event.preventDefault());

  let accumulator = 0;
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    while (accumulator >= STEP) {
      engine.update(STEP);
      accumulator -= STEP;
    }
    engine.draw(now / 1000, pointer);
  }
  engine.start();
  requestAnimationFrame(frame);
}
