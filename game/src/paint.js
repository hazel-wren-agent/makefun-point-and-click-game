// Every picture in the game: the four painted scenes, Wren and Soma, the ending, and
// the little icons the inventory strip shows. All of it is drawn with the canvas —
// gradients and shapes laid down like gouache — so the game carries no image files.

import { FIELD, PALETTE } from './config.js';

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function poly(ctx, points, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

/** A soft radial glow, the painter's one luxury: lamplight, stove fire, the great beam. */
function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function stars(ctx, t, count, seed) {
  ctx.fillStyle = '#dfe8ff';
  for (let i = 0; i < count; i += 1) {
    const x = ((i * 173 + seed * 97) % 1240) + 20;
    const y = ((i * 89 + seed * 41) % 210) + 14;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + i * 1.7));
    ctx.globalAlpha = tw * 0.8;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}

/** The sea at night: layered dark bands and a road of moonlight. */
function sea(ctx, horizonY, moonX) {
  const g = ctx.createLinearGradient(0, horizonY, 0, FIELD.height);
  g.addColorStop(0, '#16324f');
  g.addColorStop(1, '#081a2e');
  rect(ctx, 0, horizonY, FIELD.width, FIELD.height - horizonY, '#0d2b45');
  ctx.fillStyle = g;
  ctx.fillRect(0, horizonY, FIELD.width, FIELD.height - horizonY);
  ctx.fillStyle = 'rgba(230,238,255,0.20)';
  for (let i = 0; i < 26; i += 1) {
    const y = horizonY + 12 + i * 9;
    const w = 26 + ((i * 53) % 60);
    const x = moonX - w / 2 + ((i * 37) % 40) - 20;
    ctx.fillRect(x, y, w, 2);
  }
  ctx.strokeStyle = 'rgba(200,220,255,0.13)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i += 1) {
    const y = horizonY + 26 + i * 22;
    ctx.beginPath();
    for (let x = 0; x <= FIELD.width; x += 32) ctx.lineTo(x, y + Math.sin(x * 0.02 + i * 2.1) * 3);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------- the cottage

export function paintCottage(ctx, state, t) {
  // Wall and floor: warm boards, lamplit.
  const wall = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  wall.addColorStop(0, '#4a3421');
  wall.addColorStop(0.78, '#5a4028');
  wall.addColorStop(0.781, '#3a2817');
  wall.addColorStop(1, '#2c1e11');
  rect(ctx, 0, 0, FIELD.width, FIELD.height, '#4a3421');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 2;
  for (let x = 64; x < FIELD.width; x += 64) line(ctx, x, 0, x, 560, 'rgba(0,0,0,0.18)', 2);
  for (let x = 32; x < FIELD.width; x += 96) line(ctx, x, 560, x - 40, 656, 'rgba(0,0,0,0.25)', 3);
  glow(ctx, 1040, 470, 300, 'rgba(255,154,60,0.20)');
  glow(ctx, 640, 300, 420, 'rgba(255,217,138,0.07)');

  // The yard door, far left, with the night pressing at its window.
  rect(ctx, 8, 180, 104, 380, '#2e2013');
  rect(ctx, 16, 188, 88, 364, '#3d2b18');
  rect(ctx, 28, 204, 64, 92, '#131c3a');
  // Three stars only, and only in the little window — the night stays outside.
  ctx.fillStyle = '#dfe8ff';
  ctx.fillRect(40, 224, 2, 2);
  ctx.fillRect(58, 248, 2, 2);
  ctx.fillRect(46, 272, 2, 2);
  ellipse(ctx, 86, 226, 12, 12, '#e8ecf5');
  ellipse(ctx, 96, 548, 5, 5, PALETTE.brass);

  // Key hooks beside the door; the iron key hangs there until Wren takes it.
  rect(ctx, 120, 258, 50, 10, '#241809');
  if (!state.inventory.includes('ironKey')) {
    line(ctx, 140, 268, 140, 292, '#9aa0ab', 4);
    ellipse(ctx, 140, 300, 9, 11, 'rgba(0,0,0,0)');
    ctx.strokeStyle = '#9aa0ab';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(140, 300, 9, 0, Math.PI * 2);
    ctx.stroke();
    rect(ctx, 137, 308, 6, 26, '#9aa0ab');
    rect(ctx, 137, 326, 12, 5, '#9aa0ab');
  }

  // The shelf under the window, with the flask until it is taken.
  rect(ctx, 220, 322, 170, 12, '#2e2013');
  rect(ctx, 226, 334, 10, 104, '#2e2013');
  rect(ctx, 374, 334, 10, 104, '#2e2013');
  rect(ctx, 244, 286, 26, 36, '#6d7f4e');
  rect(ctx, 282, 292, 20, 30, '#8a5a33');
  if (!state.inventory.includes('flaskEmpty') && !state.inventory.includes('flaskFull')) {
    poly(ctx, [[330, 322], [330, 288], [338, 278], [350, 278], [358, 288], [358, 322]], '#b9c4c9');
    rect(ctx, 336, 268, 16, 12, '#7a4a21');
  }
  rect(ctx, 220, 430, 170, 10, '#2e2013');
  rect(ctx, 240, 398, 44, 32, '#71563a');
  rect(ctx, 300, 404, 60, 26, '#54683c');

  // The desk, its photograph, and the logbooks.
  rect(ctx, 462, 470, 208, 16, '#332412');
  rect(ctx, 474, 486, 14, 74, '#332412');
  rect(ctx, 644, 486, 14, 74, '#332412');
  rect(ctx, 486, 428, 52, 42, '#5d4a7a');
  rect(ctx, 492, 434, 40, 30, '#7a6a94');
  rect(ctx, 552, 440, 66, 30, '#74522c');
  rect(ctx, 558, 446, 54, 18, '#e8d9b0');
  if (!state.inventory.includes('photo')) {
    rect(ctx, 618, 420, 44, 52, '#c0c4cc');
    rect(ctx, 622, 424, 36, 34, '#31435f');
    ellipse(ctx, 634, 442, 5, 7, '#e8d9b0');
    ellipse(ctx, 646, 440, 5, 8, '#e8d9b0');
    rect(ctx, 622, 458, 36, 10, '#ffd98a');
  }

  // The chart of the bay, the cottage's treasure, in its frame.
  rect(ctx, 730, 132, 202, 208, '#241809');
  rect(ctx, 738, 140, 186, 192, '#d9c491');
  ctx.strokeStyle = '#8a744a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(752, 300);
  ctx.bezierCurveTo(800, 250, 830, 290, 872, 226);
  ctx.bezierCurveTo(890, 200, 906, 210, 916, 190);
  ctx.stroke();
  ctx.strokeStyle = '#b09a68';
  ctx.beginPath();
  ctx.moveTo(752, 316);
  ctx.bezierCurveTo(810, 280, 850, 306, 910, 250);
  ctx.stroke();
  ellipse(ctx, 786, 268, 7, 5, '#a34a3a');
  ellipse(ctx, 866, 236, 7, 5, '#a34a3a');
  ctx.fillStyle = '#5a4a28';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText('The Bay of Meridian', 762, 162);
  ctx.fillText('— soundings in fathoms —', 762, 322);
  if (!state.inventory.includes('storeKey')) glow(ctx, 922, 200, 26, 'rgba(255,233,168,0.5)');

  // The mantel: the fast clock and the matchbox.
  rect(ctx, 958, 292, 168, 12, '#2e2013');
  ellipse(ctx, 996, 262, 24, 24, '#e8d9b0');
  ctx.strokeStyle = '#241809';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(996, 262, 24, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 996, 262, 996, 246, '#241809', 3);
  line(ctx, 996, 262, 1008, 268, '#241809', 3);
  if (!state.inventory.includes('matches')) {
    rect(ctx, 1052, 268, 44, 24, '#a34a3a');
    rect(ctx, 1058, 258, 6, 12, '#e8d9b0');
    rect(ctx, 1070, 258, 6, 12, '#e8d9b0');
  }

  // The stove, heart of the house, kettle on.
  rect(ctx, 972, 420, 140, 124, '#1d1d22');
  rect(ctx, 962, 404, 160, 18, '#26262c');
  ellipse(ctx, 1042, 486, 30, 26, '#0c0c0f');
  glow(ctx, 1042, 486, 60 + Math.sin(t * 6) * 6, 'rgba(255,122,40,0.55)');
  ellipse(ctx, 1042, 486, 16, 13, '#ffb35c');
  poly(ctx, [[1006, 404], [1014, 356], [1058, 356], [1066, 404]], '#3a3f47');
  rect(ctx, 1028, 344, 16, 12, '#26262c');
  ctx.strokeStyle = 'rgba(230,230,230,0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1036, 340);
  ctx.bezierCurveTo(1028, 316, 1044, 306, 1036, 282);
  ctx.stroke();

  drawSoma(ctx, t);
}

// ---------------------------------------------------------------- the yard

export function paintYard(ctx, state, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, '#0a1128');
  sky.addColorStop(1, '#1d2c50');
  rect(ctx, 0, 0, FIELD.width, FIELD.height, '#0a1128');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD.width, 470);
  stars(ctx, t, 60, 7);
  ellipse(ctx, 700, 96, 34, 34, '#e8ecf5');
  ellipse(ctx, 688, 88, 30, 30, '#0d1730');
  sea(ctx, 300, 700);
  // The fleet's running lights, far off.
  for (let i = 0; i < 5; i += 1) {
    const x = 430 + i * 84 + Math.sin(t * 0.3 + i) * 4;
    ellipse(ctx, x, 318 + (i % 2) * 10, 3, 2, i % 2 ? '#ffd98a' : '#ff9a7a');
  }
  // The cliff the yard stands on.
  poly(ctx, [[0, 470], [FIELD.width, 452], [FIELD.width, 720], [0, 720]], '#1c2436');
  poly(ctx, [[0, 470], [FIELD.width, 452], [FIELD.width, 486], [0, 506]], '#28324a');
  ctx.strokeStyle = 'rgba(230,238,255,0.10)';
  for (let i = 0; i < 30; i += 1) {
    const x = (i * 173) % 1280;
    line(ctx, x, 560 + ((i * 37) % 120), x + 12, 556 + ((i * 37) % 120), 'rgba(230,238,255,0.10)', 2);
  }

  // The cottage, small and lamplit, at the yard's edge.
  rect(ctx, 6, 420, 118, 120, '#241a10');
  poly(ctx, [[-4, 424], [64, 372], [134, 424]], '#171008');
  rect(ctx, 44, 462, 34, 40, '#ffd98a');
  glow(ctx, 61, 482, 60, 'rgba(255,217,138,0.25)');
  rect(ctx, 96, 478, 20, 62, '#171008');

  // The store shed.
  rect(ctx, 160, 356, 200, 206, '#2c2417');
  poly(ctx, [[148, 360], [260, 316], [372, 360]], '#1c150c');
  rect(ctx, 196, 386, 120, 176, state.flags.shedOpen ? '#120d06' : '#3d2f1c');
  ctx.strokeStyle = '#191207';
  ctx.lineWidth = 3;
  for (let x = 216; x < 316; x += 24) line(ctx, x, 390, x, 558, '#191207', 3);
  ellipse(ctx, 302, 478, 5, 5, PALETTE.brass);
  if (!state.flags.shedOpen) {
    rect(ctx, 288, 452, 26, 22, '#8a8f98');
    ctx.strokeStyle = '#8a8f98';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(301, 452, 9, Math.PI, 0);
    ctx.stroke();
  }

  // The rain barrel.
  poly(ctx, [[520, 462], [594, 462], [586, 562], [528, 562]], '#4a3520');
  ellipse(ctx, 557, 462, 37, 8, '#0d2b45');
  ellipse(ctx, 550, 460, 3, 2, '#dfe8ff');
  line(ctx, 522, 496, 592, 496, '#2e2013', 5);
  line(ctx, 526, 532, 588, 532, '#2e2013', 5);

  // The lighthouse: a tower of banded stone, its lamp dark — for now.
  poly(ctx, [[996, 562], [1024, 120], [1180, 120], [1236, 562]], '#3d4454');
  poly(ctx, [[1010, 380], [1196, 380], [1212, 470], [998, 470]], '#7a3038');
  poly(ctx, [[1024, 200], [1180, 200], [1190, 290], [1016, 290]], '#7a3038');
  rect(ctx, 1018, 66, 168, 58, '#262b38');
  rect(ctx, 1032, 76, 140, 40, state.flags.litLamp ? '#ffd98a' : '#141a28');
  poly(ctx, [[1000, 70], [1102, 30], [1204, 70]], '#171008');
  if (state.flags.litLamp) glow(ctx, 1102, 96, 200, 'rgba(255,217,138,0.5)');
  // Its door.
  rect(ctx, 1062, 420, 112, 146, '#241a10');
  rect(ctx, 1072, 430, 92, 126, '#2e2013');
  ellipse(ctx, 1148, 496, 5, 5, PALETTE.brass);
  ctx.strokeStyle = '#171008';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(1118, 470, 12, 0, Math.PI * 2);
  ctx.stroke();
}

// ---------------------------------------------------------------- the shed

export function paintShed(ctx, state, t) {
  const wall = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  wall.addColorStop(0, '#232d26');
  wall.addColorStop(0.8, '#2c362c');
  wall.addColorStop(0.801, '#1a211a');
  wall.addColorStop(1, '#141a14');
  rect(ctx, 0, 0, FIELD.width, FIELD.height, '#232d26');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  for (let x = 80; x < FIELD.width; x += 80) line(ctx, x, 0, x, 562, 'rgba(0,0,0,0.22)', 3);
  glow(ctx, 570, 420, 260, 'rgba(255,217,138,0.10)');
  glow(ctx, 1120, 420, 200, 'rgba(160,190,255,0.12)');

  // The logbook's shelf.
  rect(ctx, 188, 384, 156, 10, '#171208');
  rect(ctx, 206, 316, 108, 68, '#5d3a22');
  rect(ctx, 214, 324, 92, 52, '#e8d9b0');
  ctx.fillStyle = '#5a4a28';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('STORE', 232, 346);
  ctx.fillText('LOG', 240, 364);
  line(ctx, 206, 384, 196, 430, '#8a8f98', 2);

  // Crates and sacks along the wall.
  rect(ctx, 120, 470, 120, 92, '#4a3a22');
  rect(ctx, 380, 486, 96, 76, '#42331e');
  ellipse(ctx, 700, 520, 52, 42, '#5a5142');

  // The great oil can on its stand.
  rect(ctx, 486, 544, 168, 14, '#171208');
  poly(ctx, [[500, 544], [500, 420], [516, 384], [624, 384], [640, 420], [640, 544]], '#6e5636');
  poly(ctx, [[516, 384], [624, 384], [640, 420], [500, 420]], '#83683f');
  ellipse(ctx, 570, 380, 20, 8, '#3a2c16');
  rect(ctx, 540, 448, 60, 44, '#e8d9b0');
  ctx.fillStyle = '#5a4a28';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('MERIDIAN', 546, 468);
  ctx.fillText('LIGHT No.4', 544, 484);
  ctx.strokeStyle = '#3a2c16';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(570, 428, 44, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();

  // The crate of cloths.
  rect(ctx, 748, 470, 140, 92, '#4a3a22');
  ctx.strokeStyle = '#2e2412';
  ctx.lineWidth = 3;
  line(ctx, 748, 502, 888, 502, '#2e2412', 3);
  line(ctx, 748, 534, 888, 534, '#2e2412', 3);
  if (!state.inventory.includes('cloth')) {
    poly(ctx, [[764, 470], [780, 436], [856, 436], [872, 470]], '#cfc4e8');
    poly(ctx, [[780, 436], [856, 436], [848, 452], [788, 452]], '#e2dbf2');
  }

  // The jar of wicks.
  rect(ctx, 940, 452, 92, 12, '#171208');
  poly(ctx, [[950, 452], [950, 384], [1016, 384], [1016, 452]], 'rgba(190,205,215,0.5)');
  for (let i = 0; i < 4; i += 1) {
    rect(ctx, 962 + i * 14, 396, 7, 52, '#e8d9b0');
    rect(ctx, 964 + i * 14, 388, 3, 10, '#3a3a3a');
  }

  // The door back to the yard, open on the night.
  rect(ctx, 1058, 300, 130, 262, '#0d1730');
  stars(ctx, t, 8, 11);
  ellipse(ctx, 1150, 336, 14, 14, '#e8ecf5');
  rect(ctx, 1058, 540, 130, 22, '#1c2436');
}

// ---------------------------------------------------------------- the lamp room

export function paintLampRoom(ctx, state, t) {
  const wall = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  wall.addColorStop(0, '#1a2030');
  wall.addColorStop(0.82, '#232b40');
  wall.addColorStop(0.821, '#12151f');
  wall.addColorStop(1, '#0d0f16');
  rect(ctx, 0, 0, FIELD.width, FIELD.height, '#1a2030');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);

  // The gallery window, with the fleet's lights below the stars.
  rect(ctx, 80, 122, 236, 276, '#0a1128');
  ctx.strokeStyle = '#3d4454';
  ctx.lineWidth = 8;
  ctx.strokeRect(80, 122, 236, 276);
  line(ctx, 198, 122, 198, 398, '#3d4454', 6);
  line(ctx, 80, 260, 316, 260, '#3d4454', 6);
  stars(ctx, t, 14, 5);
  for (let i = 0; i < 4; i += 1) ellipse(ctx, 120 + i * 52, 356 + (i % 2) * 12, 3, 2, '#ffd98a');

  // The great lens: rings of prisms around the lamp at its heart.
  const cx = 640;
  const cy = 286;
  for (let ring = 5; ring >= 1; ring -= 1) {
    const r = ring * 34;
    ctx.fillStyle = ring % 2 ? 'rgba(150,190,220,0.20)' : 'rgba(190,220,245,0.30)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.08, r, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(220,238,255,0.5)';
  ctx.lineWidth = 2;
  for (let ring = 1; ring <= 5; ring += 1) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, ring * 36.7, ring * 34, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, cx + Math.cos(a) * 40, cy + Math.sin(a) * 37, cx + Math.cos(a) * 178, cy + Math.sin(a) * 164, 'rgba(220,238,255,0.28)', 2);
  }
  if (state.flags.lensPolished) {
    glow(ctx, cx, cy, 240, 'rgba(200,230,255,0.18)');
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    const sx = cx + 110 + Math.sin(t * 1.3) * 6;
    const sy = cy - 90;
    poly(ctx, [[sx, sy - 14], [sx + 4, sy - 4], [sx + 14, sy], [sx + 4, sy + 4], [sx, sy + 14], [sx - 4, sy + 4], [sx - 14, sy], [sx - 4, sy - 4]], '#ffffff');
  } else {
    // The salt film: a dull bloom over the lower prisms.
    ctx.fillStyle = 'rgba(210,215,205,0.20)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 60, 170, 100, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // The brass frame and the gallery rail.
  rect(ctx, 452, 96, 376, 14, PALETTE.brassDark);
  rect(ctx, 452, 452, 376, 14, PALETTE.brassDark);
  rect(ctx, 446, 96, 12, 370, PALETTE.brassDark);
  rect(ctx, 822, 96, 12, 370, PALETTE.brassDark);
  line(ctx, 60, 560, 1220, 560, '#3d4454', 6);
  for (let x = 100; x < 1220; x += 60) line(ctx, x, 560, x, 520, '#3d4454', 4);

  // The lamp at the lens's heart, and its pedestal.
  rect(ctx, 600, 540, 80, 42, '#262b38');
  if (state.flags.litLamp) {
    glow(ctx, cx, cy, 320, 'rgba(255,190,90,0.65)');
    ellipse(ctx, cx, cy, 26, 34, '#ffca6a');
    ellipse(ctx, cx, cy + 6, 13, 20, '#fff2cf');
  } else {
    poly(ctx, [[614, 330], [626, 252], [654, 252], [666, 330]], 'rgba(190,205,215,0.45)');
    rect(ctx, 606, 330, 68, 26, '#3a3f47');
    rect(ctx, 620, 356, 40, 44, state.flags.oilPoured ? '#8a6420' : '#22262e');
  }
  // The burner works below the lens (the lamp hotspot).
  rect(ctx, 566, 470, 148, 112, '#2b2f38');
  rect(ctx, 580, 484, 120, 40, '#1a1d24');
  ellipse(ctx, 640, 552, 16, 10, PALETTE.brass);
  rect(ctx, 596, 496, 20, 16, '#3d4454');
  rect(ctx, 664, 496, 20, 16, '#3d4454');

  // The stair hatch.
  poly(ctx, [[1052, 570], [1202, 570], [1180, 470], [1074, 470]], '#12151f');
  ctx.strokeStyle = '#3d4454';
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i += 1) line(ctx, 1070 + i * 4, 492 + i * 22, 1184 - i * 4, 492 + i * 22, '#3d4454', 4);
}

// ---------------------------------------------------------------- the ending

export function paintEnding(ctx, state, t) {
  rect(ctx, 0, 0, FIELD.width, FIELD.height, '#0a1128');
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, '#0a1128');
  sky.addColorStop(1, '#22355e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD.width, 470);
  stars(ctx, t, 70, 9);
  sea(ctx, 300, 700);
  // The fleet, answering: every ship lit, strung along the narrows.
  for (let i = 0; i < 6; i += 1) {
    const x = 330 + i * 92;
    const y = 330 + (i % 3) * 16;
    poly(ctx, [[x - 20, y + 10], [x + 22, y + 10], [x + 14, y + 18], [x - 12, y + 18]], '#0a0f1c');
    rect(ctx, x - 1, y - 12, 2, 22, '#0a0f1c');
    ellipse(ctx, x, y - 14, 3, 3, '#ffd98a');
    ellipse(ctx, x - 14, y + 6, 2, 2, '#ff9a7a');
    ellipse(ctx, x + 15, y + 6, 2, 2, '#ffd98a');
  }
  poly(ctx, [[0, 470], [FIELD.width, 452], [FIELD.width, 720], [0, 720]], '#1c2436');
  // The lighthouse, and its beam going round.
  poly(ctx, [[996, 562], [1024, 120], [1180, 120], [1236, 562]], '#3d4454');
  poly(ctx, [[1010, 380], [1196, 380], [1212, 470], [998, 470]], '#7a3038');
  rect(ctx, 1018, 66, 168, 58, '#262b38');
  rect(ctx, 1032, 76, 140, 40, '#ffd98a');
  poly(ctx, [[1000, 70], [1102, 30], [1204, 70]], '#171008');
  const a = Math.sin(t * 0.45) * 0.5 - 0.35;
  const bx = 1102;
  const by = 96;
  const len = 1150;
  const spread = 0.16;
  const grad = ctx.createLinearGradient(bx, by, bx - len, by + Math.tan(a) * len);
  grad.addColorStop(0, 'rgba(255,224,150,0.55)');
  grad.addColorStop(1, 'rgba(255,224,150,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(bx - Math.cos(a - spread) * len, by + Math.sin(a - spread) * len);
  ctx.lineTo(bx - Math.cos(a + spread) * len, by + Math.sin(a + spread) * len);
  ctx.closePath();
  ctx.fill();
  glow(ctx, bx, by, 190, 'rgba(255,217,138,0.55)');
  // Two keepers on the cliff, watching her come home.
  drawFigure(ctx, 430, 640, 1, PALETTE.wrenCloak, PALETTE.wrenCloakDark, false, 0);
  drawSomaSilhouette(ctx, 500, 640);
}

// ---------------------------------------------------------------- people

/** Wren, the apprentice keeper: a hooded figure in a violet cloak, satchel at her hip. */
export function drawWren(ctx, state, t) {
  const { x, y, facing, walkPhase } = state.wren;
  const walking = state.wren.target !== null;
  const bob = walking ? Math.abs(Math.sin(walkPhase)) * 5 : Math.sin(t * 1.6) * 1.5;
  drawFigure(ctx, x, y - bob, facing, PALETTE.wrenCloak, PALETTE.wrenCloakDark, walking, walkPhase);
}

export function drawFigure(ctx, x, y, facing, cloak, cloakDark, walking, phase) {
  const legSwing = walking ? Math.sin(phase) * 9 : 0;
  // Legs and boots.
  poly(ctx, [[x - 10 + legSwing, y - 26], [x - 3 + legSwing, y - 26], [x - 3, y], [x - 12, y]], '#2b2135');
  poly(ctx, [[x + 4 - legSwing, y - 26], [x + 11 - legSwing, y - 26], [x + 12, y], [x + 3, y]], '#2b2135');
  // The cloak: a clear silhouette, bell-shaped, darker at the hem.
  poly(ctx, [[x, y - 104], [x + 20, y - 62], [x + 26, y - 22], [x - 26, y - 22], [x - 20, y - 62]], cloak);
  poly(ctx, [[x - 26, y - 22], [x + 26, y - 22], [x + 22, y - 40], [x - 22, y - 40]], cloakDark);
  // The satchel, on the hip away from the viewer.
  rect(ctx, x + facing * 14 - 10, y - 58, 20, 16, '#8a6420');
  rect(ctx, x + facing * 14 - 10, y - 58, 20, 6, '#6d4e16');
  // Head and hood.
  ellipse(ctx, x, y - 104, 15, 16, cloakDark);
  ellipse(ctx, x + facing * 3, y - 100, 10, 11, PALETTE.wrenSkin);
  poly(ctx, [[x - 15, y - 106], [x, y - 124], [x + 15, y - 106], [x + 8, y - 100], [x - 8, y - 100]], cloak);
  // A scarf tail that answers the wind.
  poly(ctx, [[x - facing * 8, y - 92], [x - facing * 26, y - 84], [x - facing * 10, y - 78]], '#c9973f');
}

/** Captain Soma in the cottage: seated, bearded, pipe in hand, watching the night. */
export function drawSoma(ctx, t) {
  const x = 1188;
  const y = 572;
  // The chair.
  rect(ctx, x - 52, y - 120, 10, 120, '#241809');
  rect(ctx, x + 42, y - 120, 10, 120, '#241809');
  rect(ctx, x - 56, y - 60, 112, 10, '#2e2013');
  // Legs, crossed at the ankle like a man settling in.
  poly(ctx, [[x - 16, y - 52], [x - 2, y - 52], [x + 22, y - 4], [x + 8, y]], '#33302a');
  poly(ctx, [[x + 4, y - 52], [x + 18, y - 52], [x - 14, y - 2], [x - 26, y - 6]], '#3a372f');
  // The coat and the great beard.
  poly(ctx, [[x, y - 158], [x + 30, y - 104], [x + 34, y - 48], [x - 34, y - 48], [x - 30, y - 104]], PALETTE.somaCoat);
  poly(ctx, [[x - 13, y - 138], [x + 13, y - 138], [x + 18, y - 92], [x, y - 78], [x - 18, y - 92]], PALETTE.somaBeard);
  ellipse(ctx, x, y - 148, 17, 18, '#d9a878');
  poly(ctx, [[x - 18, y - 156], [x + 18, y - 156], [x + 12, y - 168], [x - 12, y - 168]], '#31405c');
  rect(ctx, x - 19, y - 158, 38, 5, '#31405c');
  // The pipe, and its slow smoke.
  rect(ctx, x + 12, y - 128, 18, 5, '#4a2e16');
  ellipse(ctx, x + 32, y - 126, 5, 4, '#2b1a0c');
  glow(ctx, x + 32, y - 126, 8, 'rgba(255,122,40,0.7)');
  ctx.strokeStyle = 'rgba(220,220,220,0.30)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 32, y - 134);
  ctx.bezierCurveTo(x + 24, y - 156, x + 40, y - 168, x + 30, y - 196 - Math.sin(t) * 3);
  ctx.stroke();
}

function drawSomaSilhouette(ctx, x, y) {
  poly(ctx, [[x, y - 96], [x + 22, y - 56], [x + 26, y], [x - 26, y], [x - 22, y - 56]], '#0d1220');
  ellipse(ctx, x, y - 100, 13, 14, '#0d1220');
  poly(ctx, [[x - 10, y - 88], [x + 10, y - 88], [x + 13, y - 62], [x, y - 54], [x - 13, y - 62]], '#1a2236');
}

// ---------------------------------------------------------------- inventory icons

/** One inventory object, drawn in a square of the given size at (x, y). */
export function drawItemIcon(ctx, id, x, y, size) {
  const u = size / 52;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(u, u);
  if (id === 'ironKey' || id === 'storeKey') {
    const metal = id === 'ironKey' ? '#9aa0ab' : '#d9a441';
    ctx.strokeStyle = metal;
    ctx.lineWidth = id === 'ironKey' ? 6 : 5;
    ctx.beginPath();
    ctx.arc(16, 16, 10, 0, Math.PI * 2);
    ctx.stroke();
    rect(ctx, 22, 22, 6, 24, metal);
    rect(ctx, 22, 38, 12, 6, metal);
    rect(ctx, 22, 28, 9, 5, metal);
  } else if (id === 'flaskEmpty' || id === 'flaskFull') {
    poly(ctx, [[16, 50], [16, 20], [22, 12], [30, 12], [36, 20], [36, 50]], 'rgba(200,214,220,0.85)');
    if (id === 'flaskFull') poly(ctx, [[18, 48], [18, 28], [34, 28], [34, 48]], '#c9822e');
    rect(ctx, 21, 2, 10, 10, '#7a4a21');
  } else if (id === 'matches') {
    rect(ctx, 6, 22, 40, 24, '#a34a3a');
    rect(ctx, 6, 22, 40, 8, '#7c3527');
    rect(ctx, 14, 6, 5, 18, '#e8d9b0');
    rect(ctx, 24, 4, 5, 20, '#e8d9b0');
    rect(ctx, 34, 7, 5, 17, '#e8d9b0');
    ellipse(ctx, 16, 5, 3, 3, '#5a3a28');
    ellipse(ctx, 26, 3, 3, 3, '#5a3a28');
    ellipse(ctx, 36, 6, 3, 3, '#5a3a28');
  } else if (id === 'cloth') {
    poly(ctx, [[8, 40], [14, 14], [40, 12], [46, 38], [26, 46]], '#cfc4e8');
    poly(ctx, [[14, 14], [40, 12], [36, 26], [18, 28]], '#e2dbf2');
  } else if (id === 'tea') {
    poly(ctx, [[10, 22], [42, 22], [38, 44], [14, 44]], '#e8e4da');
    ctx.strokeStyle = '#e8e4da';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(44, 30, 7, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    rect(ctx, 14, 26, 24, 5, '#8a4a1f');
    ctx.strokeStyle = 'rgba(240,240,240,0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(20, 18);
    ctx.bezierCurveTo(16, 10, 24, 8, 20, 2);
    ctx.moveTo(32, 18);
    ctx.bezierCurveTo(28, 10, 36, 8, 32, 2);
    ctx.stroke();
  } else if (id === 'photo') {
    rect(ctx, 8, 8, 36, 40, '#c0c4cc');
    rect(ctx, 12, 12, 28, 24, '#31435f');
    ellipse(ctx, 21, 26, 4, 6, '#e8d9b0');
    ellipse(ctx, 30, 24, 4, 7, '#e8d9b0');
    rect(ctx, 12, 36, 28, 6, '#ffd98a');
    rect(ctx, 12, 40, 28, 4, '#e8e4da');
  }
  ctx.restore();
}

/** A four-point glint that breathes over a hotspot, so the eye finds what can be used. */
export function drawGlint(ctx, x, y, t, phase) {
  const s = 7 + Math.sin(t * 2.2 + phase) * 2.2;
  const a = 0.45 + 0.35 * Math.sin(t * 2.2 + phase);
  const pts = [[x, y - s], [x + s * 0.28, y - s * 0.28], [x + s, y], [x + s * 0.28, y + s * 0.28], [x, y + s], [x - s * 0.28, y + s * 0.28], [x - s, y], [x - s * 0.28, y - s * 0.28]];
  ctx.fillStyle = `rgba(255,233,168,${a.toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fill();
}
