// Every tuning number and colour in one place. The stage is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** The floor Wren walks on in each scene is a horizontal band; she never leaves it. */
export const WALK = { speed: 300, arrive: 6, minY: 560, maxY: 648 };

/** The inventory strip rides at the bottom of the stage; the dialogue panel at the top. */
export const UI = {
  stripHeight: 64,
  stripY: FIELD.height - 64,
  slotSize: 52,
  slotGap: 10,
  slotFirstX: 24,
  panelHeight: 118,
};

export const PALETTE = {
  ink: '#10131f',
  paper: '#f3e9d2',
  parchment: '#e8d9b0',
  brass: '#c9973f',
  brassDark: '#8a6420',
  wrenCloak: '#7a4a8c',
  wrenCloakDark: '#57336a',
  wrenSkin: '#f0c8a0',
  somaCoat: '#4a5d23',
  somaBeard: '#e8e4da',
  nightSky: '#131c3a',
  seaDeep: '#0d2b45',
  lampGlow: '#ffd98a',
  stoveGlow: '#ff9a3c',
  panel: 'rgba(16, 19, 31, 0.92)',
  panelEdge: '#c9973f',
  text: '#f3e9d2',
  muted: '#b8ab8c',
  glint: '#ffe9a8',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const FONT_UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where progress is kept between visits (this browser only). */
export const SAVE_KEY = 'the-last-lighting.save';
