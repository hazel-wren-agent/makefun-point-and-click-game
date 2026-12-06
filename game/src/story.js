// Every spoken line and narration in the game, in one place, so the story can be read
// top to bottom like a script. Lines that depend on what Wren has done are functions of
// the flags: Captain Soma remembers, and his words change with what he remembers.

export const INTRO = [
  { who: 'Wren', text: 'The last night. Tomorrow the engineers come, and the lamp lights itself.' },
  { who: 'Wren', text: 'Tonight the fleet comes home through the narrows — and the light is dark.' },
  { who: 'Wren', text: 'One last lighting, done properly. The way Soma taught me.' },
];

export const CHART_LINES = [
  { who: 'Wren', text: 'The chart of the bay, every rock in Soma\u2019s hand. Something glints behind the frame…' },
  { who: 'Wren', text: 'The brass store key, hung behind the chart. "Where it always is," he\u2019d say.' },
];

export const PHOTO_LINES = [
  { who: 'Wren', text: 'The crew of the Meridian, 1962. Mara — keeper here before Soma — stands tallest of them all.' },
  { who: 'Wren', text: 'The lamp is lit behind her. She always lit it early, "so the dark never gets a head start."' },
];

/** What Soma says when Wren talks to him; it turns on everything he has seen her do. */
export function somaDialogue(flags) {
  const lines = [];
  if (!flags.metSoma) {
    lines.push(
      { who: 'Soma', text: 'Sit a moment, Wren. No — don\u2019t. You\u2019ve the look of a keeper with a dark lamp.' },
      { who: 'Wren', text: 'The fleet\u2019s due through the narrows by midnight, Captain.' },
      { who: 'Soma', text: 'Then hear the whole of it. The lamp-room wants three things: oil in the lamp, a clean lens, and a steady match.' },
    );
  } else if (flags.triedLampDoor && !flags.askedSupplies) {
    lines.push(
      { who: 'Soma', text: 'Heard you rattling the lamp-room door earlier. It\u2019s locked, girl — I locked it myself in October.' },
      { who: 'Soma', text: 'The iron key hangs by the door here, same as always. You walk past it every morning.' },
    );
  } else {
    lines.push({ who: 'Soma', text: 'Well? The lamp won\u2019t light itself. Not until tomorrow, anyway.' });
  }
  if (!flags.askedSupplies) {
    lines.push(
      { who: 'Wren', text: 'The oil, Captain. The flask on the shelf is empty.' },
      { who: 'Soma', text: 'There\u2019s a full can in the store shed, and the shed key hangs behind the bay chart — where it always is.' },
      { who: 'Soma', text: 'And mind the lens. Salt film dims a light worse than fog. The clean cloth is in the shed too.' },
    );
  } else if (!flags.flaskFilled) {
    lines.push({ who: 'Soma', text: 'Oil\u2019s in the shed, key\u2019s behind the chart. Even an old man\u2019s memory can hold two things.' });
  }
  if (flags.gaveTea && !flags.litLamp) {
    lines.push({ who: 'Soma', text: 'That tea, though. First warm thing in this house all winter. Go on, now — light her up.' });
  }
  if (flags.showedPhoto) {
    lines.push({ who: 'Soma', text: 'Mara would\u2019ve liked you, Wren. All questions and no fear of heights.' });
  }
  return lines;
}

export const SOMA_TEA_LINES = [
  { who: 'Wren', text: 'Tea, Captain. Strong, with honey.' },
  { who: 'Soma', text: 'Well now. Sixty years I\u2019ve made my own. Sit — no. Drink standing, like keepers.' },
  { who: 'Soma', text: 'Mind you take the cloth to that lens before you light. A dim lens is a poor welcome home.' },
];

export const SOMA_PHOTO_LINES = [
  { who: 'Wren', text: 'I found this on the desk, Captain. The Meridian crew.' },
  { who: 'Soma', text: 'Mara. Keeper here thirty years, and never once let the light go out on her watch.' },
  { who: 'Soma', text: 'Tonight it\u2019s your watch, Wren. She\u2019d tell you the same as me: oil, clean lens, steady match.' },
];

export const LOGBOOK_LINES = [
  { who: 'Wren', text: 'The store logbook. The last entry is in Mara\u2019s hand, dated the night of the great storm:' },
  { who: 'Wren', text: '"Lens polished at dusk. A clean lens throws the light twice as far. — M."' },
];

export const ENDING_LINES = [
  { who: 'Wren', text: 'There. There she goes.' },
  { who: 'Soma', text: 'Steady on the narrows… look — they\u2019re answering. Every ship in the fleet, answering.' },
  { who: 'Soma', text: 'Sixty years I\u2019ve watched that light go round. Tonight it went round for the last time — and it was lit right.' },
  { who: 'Wren', text: 'Tomorrow it lights itself, Captain.' },
  { who: 'Soma', text: 'Aye. But tonight, it was lit by hand. That\u2019s the part they can\u2019t automate.' },
];

export const ENDING_CARD = 'THE LAST LIGHTING\nThe fleet came home safe through the narrows.\nSome lights are lit by hand, and those are the ones that are remembered.\n\n— The End —';
