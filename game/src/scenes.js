// The four rooms of the adventure and everything in them that answers a click.
// Each hotspot says where it is, where Wren walks to use it, what a plain click does
// (use), what a right click says (look), and what happens when a carried object is
// used on it (withItem). The story's puzzles live here; the engine only walks and asks.

import { CHART_LINES, ENDING_LINES, LOGBOOK_LINES, PHOTO_LINES, SOMA_PHOTO_LINES, SOMA_TEA_LINES, somaDialogue } from './story.js';
import { giveItem, hasItem, swapItem, takeItem } from './state.js';

function note(fx, text) {
  fx.say([{ who: null, text }]);
}

export const SCENES = {
  cottage: {
    title: 'The Keeper\u2019s Cottage',
    hotspots: [
      {
        id: 'door', name: 'Door to the yard', rect: { x: 8, y: 180, w: 104, h: 380 }, walk: { x: 120, y: 622 },
        look: 'The yard door. The wind worries at it all night, like a dog at a fence.',
        use(state, fx) { fx.goto('yard', 190, 624); },
      },
      {
        id: 'keyhook', name: 'Key hook', rect: { x: 122, y: 262, w: 46, h: 74 }, walk: { x: 170, y: 618 },
        look: 'A row of hooks by the door. One hangs empty but for the draught.',
        use(state, fx) {
          if (hasItem(state, 'ironKey')) return note(fx, 'The iron key is in my satchel already, heavy as a secret.');
          giveItem(state, 'ironKey');
          fx.say([{ who: 'Wren', text: 'The iron key to the lamp room. If Soma notices it gone, he hasn\u2019t said.' }]);
        },
      },
      {
        id: 'shelf', name: 'Shelf', rect: { x: 226, y: 322, w: 158, h: 116 }, walk: { x: 300, y: 616 },
        look: 'Jars, twine, a spare wick, and the oil flask, standing ready for lighting night.',
        use(state, fx) {
          if (hasItem(state, 'flaskEmpty') || hasItem(state, 'flaskFull')) return note(fx, 'Nothing else on the shelf that tonight needs.');
          giveItem(state, 'flaskEmpty');
          fx.say([{ who: 'Wren', text: 'The oil flask — empty. The lamp drinks a full one on a lighting night.' }]);
        },
      },
      {
        id: 'desk', name: 'Desk', rect: { x: 462, y: 392, w: 208, h: 96 }, walk: { x: 560, y: 618 },
        look: 'Soma\u2019s desk: logbooks in a careful hand, and a photograph in a tin frame.',
        use(state, fx) {
          if (hasItem(state, 'photo')) return note(fx, 'Ink, logbooks, a stub of pencil. The rest of the desk can keep its counsel.');
          giveItem(state, 'photo');
          fx.say(PHOTO_LINES);
        },
      },
      {
        id: 'chart', name: 'Chart of the bay', rect: { x: 736, y: 138, w: 190, h: 196 }, walk: { x: 820, y: 614 },
        look: 'Every rock and shoal of the bay, drawn by a hand that knew them by drowning-light.',
        use(state, fx) {
          if (hasItem(state, 'storeKey')) return note(fx, 'The narrows run safe between the two shoals — if the light is lit.');
          state.flags.chartRead = true;
          giveItem(state, 'storeKey');
          fx.say(CHART_LINES);
        },
      },
      {
        id: 'stove', name: 'Stove', rect: { x: 972, y: 344, w: 140, h: 200 }, walk: { x: 1010, y: 620 },
        look: 'The stove, heart of the house. The kettle has sung itself hoarse.',
        use(state, fx) {
          if (state.flags.gaveTea) return note(fx, 'The kettle simmers on. One good deed is enough for the stove tonight.');
          if (hasItem(state, 'tea')) return note(fx, 'The tea is made. It wants taking to a certain captain, while it\u2019s hot.');
          giveItem(state, 'tea');
          fx.say([{ who: 'Wren', text: 'Tea, strong enough to stand a spoon in. Soma takes it with honey — and pretends not to wait for it.' }]);
        },
      },
      {
        id: 'soma', name: 'Captain Soma', rect: { x: 1124, y: 396, w: 128, h: 176 }, walk: { x: 1078, y: 622 },
        look: 'Captain Soma, keeper of this light for forty years, watching the dark come down like an old opponent.',
        use(state, fx) {
          const first = !state.flags.metSoma;
          state.flags.metSoma = true;
          if (first) state.flags.askedSupplies = true;
          fx.say(somaDialogue(state.flags));
        },
        withItem: {
          tea(state, fx) {
            takeItem(state, 'tea');
            state.flags.gaveTea = true;
            fx.say(SOMA_TEA_LINES);
          },
          photo(state, fx) {
            state.flags.showedPhoto = true;
            fx.say(SOMA_PHOTO_LINES);
          },
        },
      },
      {
        id: 'mantel', name: 'Mantel', rect: { x: 962, y: 292, w: 160, h: 44 }, walk: { x: 1024, y: 616 },
        look: 'Above the stove: a clock that runs five minutes fast, "to keep the keepers honest", and a box of matches.',
        use(state, fx) {
          if (hasItem(state, 'matches')) return note(fx, 'The clock ticks on, five minutes ahead of the truth.');
          giveItem(state, 'matches');
          fx.say([{ who: 'Wren', text: 'Soma\u2019s good matches. One steady strike is all a lighting should take.' }]);
        },
      },
    ],
  },

  yard: {
    title: 'The Lighthouse Yard',
    hotspots: [
      {
        id: 'cottageDoor', name: 'Cottage', rect: { x: 6, y: 372, w: 118, h: 168 }, walk: { x: 150, y: 624 },
        look: 'The cottage, lamplit and low against the wind. Soma is in there, listening to the kettle.',
        use(state, fx) { fx.goto('cottage', 190, 624); },
      },
      {
        id: 'shedDoor', name: 'Store shed', rect: { x: 196, y: 386, w: 120, h: 176 }, walk: { x: 256, y: 626 },
        look: 'The store shed. Everything tonight needs is in there — oil, cloth, and sixty years of spares.',
        use(state, fx) {
          if (state.flags.shedOpen) return fx.goto('shed', 1080, 624);
          note(fx, 'Locked, and swollen with the damp. The shed key is small and brass — where it always is.');
        },
        withItem: {
          storeKey(state, fx) {
            state.flags.shedOpen = true;
            fx.say([{ who: 'Wren', text: 'The brass key turns like it was oiled yesterday. Somebody keeps this place properly.' }]);
            fx.goto('shed', 1080, 624);
          },
        },
      },
      {
        id: 'barrel', name: 'Rain barrel', rect: { x: 520, y: 462, w: 74, h: 100 }, walk: { x: 520, y: 624 },
        look: 'The rain barrel, full to the brim and black as the bay. A star looks back out of it.',
        use(state, fx) { note(fx, 'Cold enough to wake the dead. The lamp wants oil, not water — I\u2019ll leave the barrel to its star.'); },
      },
      {
        id: 'narrows', name: 'The narrows', rect: { x: 380, y: 120, w: 420, h: 180 }, walk: { x: 620, y: 620 },
        look: 'The narrows between the shoals. On a dark night, a ship\u2019s chances are a coin toss with the sea.',
        use(state, fx) {
          fx.say([
            { who: 'Wren', text: 'There — running lights, far off. The first of the fleet, feeling for the narrows.' },
            { who: 'Wren', text: 'They\u2019re trusting this light to be lit. It has never once not been.' },
          ]);
        },
      },
      {
        id: 'lampDoor', name: 'Lighthouse door', rect: { x: 1062, y: 420, w: 112, h: 146 }, walk: { x: 1118, y: 626 },
        look: 'The lighthouse door, iron-bound, with a lock like a fist. Ninety-one steps above it, the lamp waits.',
        use(state, fx) {
          state.flags.triedLampDoor = true;
          note(fx, 'Locked fast. The iron key for this door hangs by the cottage door — where it always is.');
        },
        withItem: {
          ironKey(state, fx) {
            fx.say([{ who: 'Wren', text: 'Ninety-one steps, and every one of them draughty. Up we go.' }]);
            fx.goto('lamp', 150, 624);
          },
        },
      },
    ],
  },

  shed: {
    title: 'The Store Shed',
    hotspots: [
      {
        id: 'oilCan', name: 'Oil can', rect: { x: 492, y: 372, w: 156, h: 172 }, walk: { x: 570, y: 622 },
        look: 'The great oil can, stencilled MERIDIAN LIGHT — No. 4. Full, if the weight of it tells true.',
        use(state, fx) {
          if (!hasItem(state, 'flaskEmpty') && !hasItem(state, 'flaskFull')) return note(fx, 'Oil enough for a month of nights. I need the flask from the cottage shelf to carry any of it.');
          if (state.flags.flaskFilled) return note(fx, 'The flask is full already. One lighting is all tonight asks.');
          note(fx, 'I could fill the flask from the can — if I use the flask on it.');
        },
        withItem: {
          flaskEmpty(state, fx) {
            swapItem(state, 'flaskEmpty', 'flaskFull');
            state.flags.flaskFilled = true;
            fx.say([{ who: 'Wren', text: 'Filled to the cork and stoppered tight. Enough for one last lighting.' }]);
          },
        },
      },
      {
        id: 'crate', name: 'Crate of cloths', rect: { x: 748, y: 428, w: 140, h: 96 }, walk: { x: 800, y: 620 },
        look: 'A crate of polishing cloths, folded like sails. The top one smells of lavender soap.',
        use(state, fx) {
          if (hasItem(state, 'cloth')) return note(fx, 'One cloth is enough. The rest can sleep another sixty years.');
          giveItem(state, 'cloth');
          fx.say([{ who: 'Wren', text: 'The lens cloth. Soft as a moth\u2019s wing — a lens wants a gentle hand, Soma always said.' }]);
        },
      },
      {
        id: 'logbook', name: 'Store logbook', rect: { x: 196, y: 292, w: 140, h: 92 }, walk: { x: 270, y: 616 },
        look: 'The store logbook, chained to its shelf so the wind can\u2019t file it.',
        use(state, fx) {
          state.flags.logbookRead = true;
          fx.say(LOGBOOK_LINES);
        },
      },
      {
        id: 'wicks', name: 'Jar of wicks', rect: { x: 946, y: 372, w: 80, h: 92 }, walk: { x: 960, y: 618 },
        look: 'Spare wicks in a jar, trimmed and ready. The lamp\u2019s own wick was renewed in October — Soma saw to it.',
        use(state, fx) { note(fx, 'The lamp\u2019s wick is sound. Oil, a clean lens, and a match: that is the whole of the list.'); },
      },
      {
        id: 'shedExit', name: 'Back to the yard', rect: { x: 1058, y: 300, w: 130, h: 262 }, walk: { x: 1100, y: 624 },
        look: 'The shed door, standing open on the night and the sea wind.',
        use(state, fx) { fx.goto('yard', 300, 624); },
      },
    ],
  },

  lamp: {
    title: 'The Lamp Room',
    hotspots: [
      {
        id: 'lens', name: 'The great lens', rect: { x: 452, y: 108, w: 376, h: 356 }, walk: { x: 640, y: 620 },
        look: 'The great lens, a beehive of glass prisms, taller than Wren. Tonight it wears a film of salt like a cataract.',
        use(state, fx) {
          if (state.flags.lensPolished) return note(fx, 'The lens gleams, prism over prism. It could throw light to the moon.');
          note(fx, 'Salt film, thick as frost. Lit like this, the beam would be a candle in fog. It wants the cloth.');
        },
        withItem: {
          cloth(state, fx) {
            state.flags.lensPolished = true;
            fx.say([
              { who: 'Wren', text: 'Round and round, gentle as Mara wrote. Salt, then dust, then — there. Glass like spring water.' },
              { who: 'Wren', text: 'A clean lens throws the light twice as far. The fleet will see her for certain now.' },
            ]);
          },
        },
      },
      {
        id: 'lampWorks', name: 'The lamp', rect: { x: 566, y: 470, w: 148, h: 112 }, walk: { x: 640, y: 624 },
        look: 'The lamp itself: burner, mantle and tank, waiting at the lens\u2019s heart like a held breath.',
        use(state, fx) {
          const missing = [];
          if (!state.flags.oilPoured) missing.push('oil in the tank');
          if (!state.flags.lensPolished) missing.push('a polished lens');
          if (!hasItem(state, 'matches')) missing.push('a match to strike');
          if (missing.length === 0) return note(fx, 'Everything is ready. All that is left is to strike the match — use the matches on the lamp.');
          note(fx, `Not yet. The lamp still wants: ${missing.join(', ')}.`);
        },
        withItem: {
          flaskFull(state, fx) {
            swapItem(state, 'flaskFull', 'flaskEmpty');
            state.flags.oilPoured = true;
            fx.say([{ who: 'Wren', text: 'The tank takes the whole flask, gulp by gulp. That\u2019s the smell of every lighting night of my life.' }]);
          },
          matches(state, fx) {
            if (!state.flags.oilPoured) return note(fx, 'A match struck over a dry lamp lights nothing but the match. Oil first.');
            if (!state.flags.lensPolished) return note(fx, 'Lit behind a salted lens, the beam would drown in its own glass. The cloth first — Mara\u2019s rule.');
            state.flags.litLamp = true;
            fx.say([
              { who: 'Wren', text: 'One steady strike…' },
              { who: 'Wren', text: 'Oh. Oh, there she is.' },
            ]);
            fx.endGame();
          },
        },
      },
      {
        id: 'lampWindow', name: 'Gallery window', rect: { x: 88, y: 130, w: 220, h: 260 }, walk: { x: 220, y: 618 },
        look: 'The gallery window. Below, the yard, the shed, the whole small world of the light.',
        use(state, fx) {
          fx.say([
            { who: 'Wren', text: 'Running lights on the water, more of them now. The fleet, coming home through the dark.' },
            { who: 'Wren', text: 'Hold on, all of you. The light is coming.' },
          ]);
        },
      },
      {
        id: 'stairs', name: 'Stairs down', rect: { x: 1052, y: 400, w: 150, h: 170 }, walk: { x: 1100, y: 624 },
        look: 'The stair hatch. Ninety-one steps down to the yard and the kettle.',
        use(state, fx) { fx.goto('yard', 1060, 624); },
      },
    ],
  },

  ending: { title: 'The Last Lighting', hotspots: [] },
};

/** The line Wren says when a carried object is used on something it does not fit. */
export const NO_USE_LINE = 'No — that isn\u2019t how that goes. The story of tonight is simpler than that.';
