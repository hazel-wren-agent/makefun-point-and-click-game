// The whole mutable state of the adventure in one object: where Wren stands, what she
// carries, which story flags are set, and what is being said. Nothing here draws or
// listens; the engine reads and writes it, the scenes decide what changes.

/** Every object Wren can carry, by the id the inventory and the scenes share. */
export const ITEMS = {
  ironKey: { name: 'Iron key', hint: 'The heavy key to the lamp-room door.' },
  storeKey: { name: 'Brass store key', hint: 'Small, bright, and smelling faintly of chart paper.' },
  flaskEmpty: { name: 'Empty oil flask', hint: 'The lamp drinks a full flask on a lighting night.' },
  flaskFull: { name: 'Flask of oil', hint: 'Full to the cork. Enough for one last lighting.' },
  matches: { name: 'Matches', hint: 'Soma\u2019s good matches. One steady strike is all it takes.' },
  cloth: { name: 'Lens cloth', hint: 'Soft, clean, and smelling of lavender soap.' },
  tea: { name: 'Cup of tea', hint: 'Strong enough to stand a spoon in. Soma takes it with honey.' },
  photo: { name: 'Old photograph', hint: 'The crew of the Meridian, 1962. Mara stands tallest, lamp lit behind her.' },
};

export function createState() {
  return {
    scene: 'cottage',
    // Wren's feet, in stage coordinates, and where she is walking to (null when still).
    wren: { x: 340, y: 624, target: null, facing: 1, walkPhase: 0 },
    // The hotspot interaction to run when Wren arrives at her target.
    pending: null,
    inventory: [],
    selected: null,
    flags: {
      metSoma: false,
      askedSupplies: false,
      triedLampDoor: false,
      chartRead: false,
      gaveTea: false,
      showedPhoto: false,
      shedOpen: false,
      flaskFilled: false,
      lensPolished: false,
      oilPoured: false,
      litLamp: false,
      logbookRead: false,
      ending: false,
    },
    // The dialogue on screen: a list of { who, text } and the index being shown.
    dialogue: null,
    // A one-line narration shown in the dialogue panel without a speaker.
    notice: null,
    hover: null,
    startedAt: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  const index = state.inventory.indexOf(id);
  if (index >= 0) state.inventory.splice(index, 1);
  if (state.selected === id) state.selected = null;
}

/** Swap one carried object for another in the same slot (the empty flask for the full one). */
export function swapItem(state, from, to) {
  const index = state.inventory.indexOf(from);
  if (index >= 0) state.inventory[index] = to;
  else giveItem(state, to);
  if (state.selected === from) state.selected = to;
}
