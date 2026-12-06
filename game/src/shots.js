// The screenshot scenes behind ?shot=cover|cottage|lamp|ending. Each one arranges the
// real game state — a real scene, real inventory, a real line of dialogue — exactly as
// play could leave it, so the frame is the game itself and the same name always gives
// the same frame.

export function stageShot(name, state) {
  if (name === 'cottage') {
    state.scene = 'cottage';
    state.inventory = ['storeKey', 'photo'];
    state.wren.x = 880;
    state.wren.y = 620;
    state.wren.facing = 1;
    state.flags.metSoma = true;
    state.dialogue = {
      lines: [{ who: 'Soma', text: 'The lamp-room wants three things: oil in the lamp, a clean lens, and a steady match. Mara\u2019s rule — and mine.' }],
      index: 0,
    };
    return;
  }
  if (name === 'lamp') {
    state.scene = 'lamp';
    state.inventory = ['flaskFull', 'matches'];
    state.flags.lensPolished = true;
    state.wren.x = 520;
    state.wren.y = 622;
    state.wren.facing = 1;
    state.dialogue = {
      lines: [{ who: 'Wren', text: 'The lens is clean as spring water. Now — the oil, and one steady match.' }],
      index: 0,
    };
    return;
  }
  if (name === 'ending') {
    state.scene = 'ending';
    state.flags.litLamp = true;
    state.dialogue = {
      lines: [{ who: 'Soma', text: 'Look — they\u2019re answering. Every ship in the fleet, answering.' }],
      index: 0,
    };
    return;
  }
  // cover: the yard at night, the fleet already on the water, the work half done.
  state.scene = 'yard';
  state.inventory = ['ironKey', 'flaskFull'];
  state.flags.metSoma = true;
  state.flags.shedOpen = true;
  state.wren.x = 706;
  state.wren.y = 626;
  state.wren.facing = 1;
  state.dialogue = {
    lines: [{ who: 'Wren', text: 'The fleet comes home tonight, and the light is dark. One last lighting — oil, clean lens, steady match.' }],
    index: 0,
  };
}
