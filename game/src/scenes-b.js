// Scenes 4-6, same contract as scenes-a: paint(c, has, t), has(id) marks the
// right-hand panel where that one detail differs.

import { PANEL_W, PANEL_H, rr, circ, ell, poly, seg, curve, skyGrad, glow, star, cloud, lantern, windowLit, bird } from './palette.js';

function fish(c, x, y, s, body, fin, flip = 1) {
  ell(c, x, y, 22 * s, 11 * s, body);
  poly(c, [[x - flip * 20 * s, y], [x - flip * 34 * s, y - 11 * s], [x - flip * 34 * s, y + 11 * s]], fin);
  poly(c, [[x - flip * 2 * s, y - 9 * s], [x + flip * 8 * s, y - 18 * s], [x + flip * 12 * s, y - 7 * s]], fin);
  circ(c, x + flip * 13 * s, y - 2 * s, 2.6 * s, '#17323f');
  curve(c, [x + flip * 6 * s, y - 8 * s, x + flip * 1 * s, y, x + flip * 6 * s, y + 8 * s], 'rgba(255,255,255,0.55)', 2.4 * s);
}

function paintReef(c, has, t) {
  skyGrad(c, [[0, '#39b8c9'], [0.5, '#1d84a8'], [1, '#0f5b82']]);
  // light rays from the surface
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 118 + Math.sin(t * 0.7 + i) * 6;
    poly(c, [[x, 0], [x + 34, 0], [x + 92, 300], [x + 30, 300]], 'rgba(255,255,230,0.10)');
  }
  waveRowTop(c, t);
  // distant rock arch
  poly(c, [[0, 452], [0, 300], [90, 258], [170, 300], [170, 452], [120, 452], [120, 352], [52, 352], [52, 452]], 'rgba(16,80,105,0.55)');
  // sandy floor
  ell(c, 296, 470, 360, 62, '#ecd9a8');
  ell(c, 120, 452, 150, 34, '#f4e4ba');
  // seaweed
  for (const [x, h, col] of [[36, 120, '#2e9a6b'], [66, 88, '#37b57e'], [528, 132, '#2e9a6b'], [560, 96, '#37b57e'], [250, 64, '#2e9a6b']]) {
    curve(c, [x, 452, x - 14, 452 - h * 0.5, x + 6, 452 - h], col, 9);
    curve(c, [x + 12, 452, x + 24, 452 - h * 0.45, x + 8, 452 - h * 0.8], col, 7);
  }
  // corals
  coralBranch(c, 120, 440, 1, '#ff8a7a');
  coralBranch(c, 470, 446, 0.85, has('coral') ? '#b07fe8' : '#ff8a7a');
  ell(c, 196, 436, 34, 20, '#ffb37a');
  for (let i = 0; i < 5; i++) circ(c, 176 + i * 11, 430 - (i % 2) * 7, 6, '#ff9a5c');
  // treasure chest
  c.fillStyle = '#8a5a3d'; rr(c, 288, 392, 84, 48, 8); c.fill();
  c.fillStyle = '#6e4630'; rr(c, 288, 392, 84, 16, 8); c.fill();
  seg(c, 330, 392, 330, 440, '#e8b64c', 7);
  rr(c, 320, 406, 20, 20, 5); c.fillStyle = '#e8b64c'; c.fill();
  circ(c, 330, 414, 4, '#6e4630');
  if (has('chest')) {
    glow(c, 330, 384, 44, 'rgba(255,220,120,0.55)');
    circ(c, 308, 388, 8, '#f2c94c'); circ(c, 330, 382, 9, '#f2c94c'); circ(c, 352, 388, 8, '#f2c94c');
    star(c, 330, 366, 9, '#7fe8d4');
  }
  // turtle gliding centre-right
  const bob = Math.sin(t * 1.1) * 4;
  ell(c, 408, 196 + bob, 52, 34, '#4e9a6b');
  ell(c, 408, 190 + bob, 42, 26, '#6fbf8a');
  for (const [dx, dy, r] of [[-20, -8, 10], [4, -14, 12], [24, -2, 9], [-2, 6, 10]]) {
    circ(c, 408 + dx, 190 + bob + dy, r, 'rgba(38,110,72,0.75)');
  }
  if (!has('turtlespot')) circ(c, 392, 178 + bob, 7, '#2e7a4e');
  circ(c, 466, 188 + bob, 14, '#6fbf8a');
  circ(c, 471, 184 + bob, 2.8, '#17323f');
  ell(c, 372, 228 + bob, 20, 9, '#4e9a6b', 0.6);
  ell(c, 442, 230 + bob, 20, 9, '#4e9a6b', -0.5);
  // school of fish, one changes colour, one leaves
  fish(c, 128, 128, 1, '#f2a03d', '#e8734a');
  fish(c, 196, 96, 0.85, '#f2c94c', '#e8a13d');
  fish(c, 104, 196, 0.8, '#f28a6b', '#d95f4f');
  fish(c, 238, 158, 0.95, has('fish') ? '#4fa8e8' : '#f2a03d', '#e8734a');
  if (!has('school')) fish(c, 176, 240, 0.75, '#f2c94c', '#e8a13d');
  fish(c, 512, 108, 0.9, '#7fd4e8', '#3d9ab8', -1);
  fish(c, 540, 292, 0.8, '#f28ab8', '#d95f8e', -1);
  // jellyfish
  const jx = 84, jy = 300 + Math.sin(t * 1.6) * 5;
  c.beginPath(); c.arc(jx, jy, 24, Math.PI, 0); c.closePath();
  c.fillStyle = 'rgba(255,170,205,0.85)'; c.fill();
  for (let i = -2; i <= 2; i++) {
    curve(c, [jx + i * 9, jy, jx + i * 11, jy + 26, jx + i * 8, jy + 48], 'rgba(255,170,205,0.8)', 3.4);
  }
  circ(c, jx - 8, jy - 10, 2.6, '#7a3b5e'); circ(c, jx + 8, jy - 10, 2.6, '#7a3b5e');
  // bubbles rising from the chest
  const bubbles = [[306, 356, 6], [330, 330, 8], [352, 300, 5], [322, 268, 7], [346, 232, 5]];
  bubbles.forEach(([x, y, r], i) => {
    if (has('bubble') && i === 1) return;
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 2.2;
    c.beginPath(); c.arc(x, y - ((t * 9 + i * 13) % 16), r, 0, Math.PI * 2); c.stroke();
    circ(c, x - r * 0.35, y - r * 0.35 - ((t * 9 + i * 13) % 16), r * 0.28, 'rgba(255,255,255,0.9)');
  });
  // starfish and shell on the sand
  star(c, 228, 428, 17, has('starfish') ? '#b07fe8' : '#ff9a5c', -Math.PI / 2 + 0.4);
  circ(c, 228, 428, 4, 'rgba(255,255,255,0.7)');
  c.beginPath(); c.arc(420, 432, 16, Math.PI, 0); c.closePath();
  c.fillStyle = '#f6c9d8'; c.fill();
  for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
    seg(c, 420, 432, 420 + Math.sin(a) * 16, 432 - Math.cos(a) * 16, '#e08ab0', 2.4);
  }
  if (!has('shell')) { circ(c, 452, 436, 8, '#f2e3c9'); curve(c, [446, 432, 452, 438, 458, 432], '#d9b98a', 2.4); }
}

function waveRowTop(c, t) {
  c.beginPath();
  for (let x = -10; x <= PANEL_W + 10; x += 8) {
    const y = 12 + Math.sin((x + t * 26) / 30) * 5;
    if (x === -10) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 4; c.stroke();
}

function coralBranch(c, x, y, s, col) {
  const branch = (bx, by, ang, len, w) => {
    if (len < 12) { circ(c, bx, by, w * 0.9, col); return; }
    const nx = bx + Math.sin(ang) * len, ny = by - Math.cos(ang) * len;
    seg(c, bx, by, nx, ny, col, w);
    branch(nx, ny, ang - 0.45, len * 0.72, w * 0.75);
    branch(nx, ny, ang + 0.4, len * 0.72, w * 0.75);
  };
  branch(x, y, 0, 44 * s, 11 * s);
}

function palm(c, x, y, s, lean) {
  curve(c, [x, y, x + lean * 18 * s, y - 62 * s, x + lean * 44 * s, y - 116 * s], '#8a6248', 11 * s);
  const tx = x + lean * 44 * s, ty = y - 116 * s;
  for (const a of [-2.6, -2.0, -1.3, -0.6, 0.05]) {
    curve(c, [tx, ty, tx + Math.cos(a) * 52 * s, ty + Math.sin(a) * 30 * s - 16 * s,
      tx + Math.cos(a) * 84 * s, ty + Math.sin(a) * 44 * s + 20 * s], '#3d9a5f', 7 * s);
  }
  circ(c, tx - 8 * s, ty + 8 * s, 8 * s, '#6e4630');
  circ(c, tx + 9 * s, ty + 9 * s, 8 * s, '#7c5238');
  return [tx, ty];
}

function paintOasis(c, has, t) {
  skyGrad(c, [[0, '#f7b267'], [0.45, '#fcd9a0'], [0.7, '#fdeecb'], [1, '#f2d49b']]);
  glow(c, 110, 84, 92, 'rgba(255,190,100,0.6)');
  circ(c, 110, 84, 40, '#ff9e57'); circ(c, 110, 84, 31, '#ffb877');
  cloud(c, 330, 66, 0.85, 'rgba(255,244,224,0.9)');
  if (!has('cloud')) cloud(c, 486, 110, 0.65, 'rgba(255,244,224,0.8)');
  bird(c, 420, 58, 0.9, '#8a5a3d'); bird(c, 464, 78, 0.75, '#8a5a3d');
  if (!has('bird')) bird(c, 250, 104, 0.85, '#8a5a3d');
  // dunes
  poly(c, [[0, 300], [170, 232], [360, 292], [592, 248], [592, 452], [0, 452]], '#eebd7f');
  poly(c, [[0, 356], [210, 300], [430, 348], [592, 322], [592, 452], [0, 452]], '#e5a964');
  curve(c, [30, 330, 170, 292, 330, 322], 'rgba(255,240,210,0.65)', 4);
  curve(c, [330, 356, 470, 330, 580, 350], 'rgba(255,240,210,0.5)', 4);
  // oasis pond
  ell(c, 430, 404, 128, 36, '#57b8c9');
  ell(c, 430, 398, 108, 27, '#7fd0dd');
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(430, 404, 74, 17, 0, 0.4, 2.5); c.stroke();
  ell(c, 380, 400, 26, 6, 'rgba(255,220,160,0.65)');
  // palms
  palm(c, 330, 408, 1.05, -1);
  const [tx, ty] = palm(c, 536, 402, 0.92, 1);
  if (!has('dates')) {
    for (let i = 0; i < 6; i++) circ(c, tx - 14 + (i % 3) * 11, ty + 20 + Math.floor(i / 3) * 11, 5.5, '#e8734a');
  }
  palm(c, 66, 396, 0.8, 1);
  // striped tent
  poly(c, [[118, 398], [196, 288], [274, 398]], '#f2e3c9');
  for (let i = 0; i < 4; i++) {
    const k = i / 4;
    poly(c, [[196 - 78 * (1 - k) - 10, 398 - 110 * k], [196 - 78 * (1 - (k + 0.12)), 398 - 110 * (k + 0.12)],
      [196 + 78 * (1 - (k + 0.12)), 398 - 110 * (k + 0.12)], [196 + 78 * (1 - k) + 10, 398 - 110 * k]],
      has('tent') && i === 1 ? '#2e7fa8' : '#c94f5e');
  }
  poly(c, [[196, 398], [172, 398], [196, 332]], '#5d3d28');
  poly(c, [[196, 398], [220, 398], [196, 332]], '#7c5238');
  seg(c, 196, 288, 196, 262, '#6b4632', 4);
  poly(c, [[196, 262], [226, 270], [196, 278]], has('flag') ? '#5b8c5a' : '#f2b134');
  // camel resting by the tent
  ell(c, 96, 420, 40, 20, '#d9a05f');
  ell(c, 88, 400, 18, 15, '#d9a05f'); ell(c, 112, 402, 15, 13, '#d9a05f');
  curve(c, [66, 414, 48, 392, 52, 364], '#d9a05f', 15);
  ell(c, 58, 358, 15, 10, '#e2ac6b', -0.3);
  circ(c, 64, 354, 2.6, '#4a3220');
  poly(c, [[46, 350], [42, 338], [52, 346]], '#d9a05f');
  c.fillStyle = has('blanket') ? '#7a4fa3' : '#c94f5e';
  rr(c, 82, 392, 34, 20, 6); c.fill();
  star(c, 99, 402, 6, '#f2e3c9');
  seg(c, 74, 434, 58, 444, '#c98d4e', 8); seg(c, 118, 434, 134, 444, '#c98d4e', 8);
  // clay jars and a lantern
  for (const [x, col] of [[252, '#b45a41'], [282, '#c97a4e']]) {
    ell(c, x, 424, 15, 19, col); c.fillStyle = '#8a4630'; c.fillRect(x - 8, 400, 16, 8);
    curve(c, [x - 14, 420, x, 428, x + 14, 420], 'rgba(255,235,200,0.7)', 3);
  }
  if (!has('jar')) { ell(c, 222, 430, 12, 15, '#a8503c'); c.fillStyle = '#7c3a2c'; c.fillRect(215, 411, 14, 7); }
  lantern(c, 316, 356, 14, '#f2a03d');
  seg(c, 316, 320, 316, 338, '#6b4632', 4);
  seg(c, 300, 320, 332, 320, '#6b4632', 4);
  seg(c, 316, 320, 316, 404, '#6b4632', 5);
  // cactus with a flower
  c.fillStyle = '#3d8a5f';
  rr(c, 24, 300, 22, 86, 11); c.fill();
  rr(c, 2, 326, 14, 38, 7); c.fill(); rr(c, 2, 356, 28, 13, 6); c.fill();
  rr(c, 54, 316, 14, 44, 7); c.fill(); rr(c, 40, 350, 28, 13, 6); c.fill();
  if (!has('flower')) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circ(c, 35 + Math.cos(a) * 8, 292 + Math.sin(a) * 8, 6, '#f28ab8');
    }
    circ(c, 35, 292, 5, '#f2c94c');
  }
}

function paintClocktower(c, has, t) {
  skyGrad(c, [[0, '#5a4a8a'], [0.5, '#b06a8a'], [0.78, '#f2a56b'], [1, '#f7c98a']]);
  glow(c, 296, 300, 150, 'rgba(255,190,110,0.4)');
  circ(c, 296, 316, 44, '#ffd9a0');
  cloud(c, 104, 70, 0.85, 'rgba(255,220,205,0.75)');
  cloud(c, 478, 56, 0.7, 'rgba(255,220,205,0.7)');
  bird(c, 170, 128, 0.85, '#3d3358'); bird(c, 214, 108, 0.7, '#3d3358');
  // hot-air balloon
  const bx = 486, by = 138 + Math.sin(t * 0.9) * 4;
  ell(c, bx, by, 34, 40, has('balloon') ? '#2e9ab8' : '#e8554f');
  ell(c, bx, by, 15, 40, has('balloon') ? '#7fd4e8' : '#f2a03d');
  ell(c, bx, by, 34, 12, 'rgba(255,255,255,0.25)');
  seg(c, bx - 20, by + 34, bx - 11, by + 58, '#5d3d28', 2.6);
  seg(c, bx + 20, by + 34, bx + 11, by + 58, '#5d3d28', 2.6);
  c.fillStyle = '#8a6248'; rr(c, bx - 13, by + 58, 26, 18, 4); c.fill();
  // rooftops row
  const houses = [
    [0, 300, 108, '#7a4a63', '#4a3560'], [100, 322, 96, '#8a5a5e', '#54386a'],
    [396, 316, 98, '#7a4a63', '#4a3560'], [486, 296, 106, '#8a5a5e', '#54386a'],
  ];
  for (const [x, y, w, wall, roof] of houses) {
    c.fillStyle = wall; c.fillRect(x, y, w, 452 - y);
    poly(c, [[x - 8, y + 4], [x + w / 2, y - 44], [x + w + 8, y + 4]], roof);
  }
  windowLit(c, 30, 336, 26, 34, true, '#3a2b3f');
  windowLit(c, 128, 356, 26, 34, !has('housewin'), '#3a2b3f');
  windowLit(c, 426, 350, 26, 34, true, '#3a2b3f');
  windowLit(c, 520, 332, 26, 34, true, '#3a2b3f');
  windowLit(c, 30, 396, 26, 34, false, '#3a2b3f');
  windowLit(c, 520, 392, 26, 34, false, '#3a2b3f');
  // chimneys, one smoking
  c.fillStyle = '#5d4457'; c.fillRect(66, 262, 18, 34); c.fillRect(512, 258, 18, 34);
  if (!has('smoke')) {
    for (let i = 0; i < 3; i++) {
      c.strokeStyle = `rgba(255,240,230,${0.85 - i * 0.2})`; c.lineWidth = 5 - i;
      c.beginPath(); c.arc(75 + i * 10, 248 - i * 22, 8 + i * 4, 0, Math.PI * 2); c.stroke();
    }
  }
  // the clock tower
  c.fillStyle = '#e8d9bd'; c.fillRect(248, 196, 96, 256);
  c.fillStyle = '#d9c4a0'; c.fillRect(248, 196, 14, 256); c.fillRect(330, 196, 14, 256);
  for (let y = 300; y < 452; y += 26) seg(c, 248, y, 344, y, 'rgba(160,130,95,0.5)', 3);
  poly(c, [[236, 200], [296, 116], [356, 200]], '#4a6b8a');
  poly(c, [[236, 200], [296, 116], [356, 200], [340, 200], [296, 136], [252, 200]], '#5d84a6');
  seg(c, 296, 116, 296, 92, '#3a2b3f', 4);
  poly(c, [[296, 92], [326, 100], [296, 108]], has('flag') ? '#f2b134' : '#c94f5e');
  // clock face: hands move on the right
  circ(c, 296, 248, 38, '#fdf6e9');
  c.strokeStyle = '#8a6248'; c.lineWidth = 6;
  c.beginPath(); c.arc(296, 248, 38, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    seg(c, 296 + Math.sin(a) * 30, 248 - Math.cos(a) * 30,
      296 + Math.sin(a) * 34, 248 - Math.cos(a) * 34, '#8a6248', 3);
  }
  const hourA = has('clock') ? 2.6 : -0.9;
  seg(c, 296, 248, 296 + Math.sin(hourA) * 19, 248 - Math.cos(hourA) * 19, '#33424f', 6);
  seg(c, 296, 248, 296 + Math.sin(0.5) * 27, 248 - Math.cos(0.5) * 27, '#33424f', 4);
  circ(c, 296, 248, 4.5, '#c94f5e');
  windowLit(c, 282, 322, 28, 40, true, '#8a6248');
  c.fillStyle = '#5d3d28'; rr(c, 274, 392, 44, 60, 20); c.fill();
  circ(c, 310, 424, 3.6, '#e8b64c');
  // bunting between the houses
  curve(c, [108, 300, 178, 344, 248, 306], 'rgba(255,240,220,0.7)', 2.4);
  curve(c, [344, 306, 414, 344, 486, 300], 'rgba(255,240,220,0.7)', 2.4);
  const flagCols = ['#e8554f', '#f2a03d', '#5fb878', '#4fa8e8', '#b07fe8'];
  for (const [x0, x1] of [[108, 248], [344, 486]]) {
    for (let i = 0; i < 5; i++) {
      const k = (i + 0.5) / 5;
      const x = x0 + (x1 - x0) * k;
      const y = 300 + Math.sin(k * Math.PI) * 26 + (x0 === 108 ? k * 6 : 6 - k * 6);
      let col = flagCols[i];
      if (has('bunting') && x0 === 108 && i === 2) col = '#f2e3c9';
      poly(c, [[x - 9, y], [x + 9, y], [x, y + 18]], col);
    }
  }
  // street lamps and cobbles
  for (const x of [196, 396]) {
    seg(c, x, 452, x, 378, '#3a2b3f', 6);
    lantern(c, x, 364, 13, '#ffd97a', '#3a2b3f');
  }
  ell(c, 296, 452, 300, 26, 'rgba(70,45,80,0.35)');
  // a bicycle leaning by the tower
  const wheel = (x) => {
    c.strokeStyle = '#33424f'; c.lineWidth = 3.4;
    c.beginPath(); c.arc(x, 428, 15, 0, Math.PI * 2); c.stroke();
    seg(c, x - 15, 428, x + 15, 428, 'rgba(51,66,79,0.6)', 2);
    seg(c, x, 413, x, 443, 'rgba(51,66,79,0.6)', 2);
  };
  wheel(150); wheel(192);
  seg(c, 150, 428, 170, 404, has('bike') ? '#2e9ab8' : '#c94f5e', 4);
  seg(c, 170, 404, 192, 428, has('bike') ? '#2e9ab8' : '#c94f5e', 4);
  seg(c, 170, 404, 188, 402, has('bike') ? '#2e9ab8' : '#c94f5e', 4);
  seg(c, 188, 402, 192, 428, '#33424f', 3.4);
  seg(c, 162, 400, 176, 400, '#33424f', 5);
}

export const SCENES_B = [
  {
    id: 'reef', name: 'Coral Reef', sub: 'A turtle, a chest and rising bubbles',
    time: 85, paint: paintReef,
    diffs: [
      { id: 'fish', x: 238, y: 158, r: 34, label: 'one fish turned blue' },
      { id: 'school', x: 176, y: 240, r: 30, label: 'a fish left the school' },
      { id: 'turtlespot', x: 392, y: 178, r: 26, label: 'the turtle lost a spot' },
      { id: 'bubble', x: 330, y: 322, r: 26, label: 'a bubble is missing' },
      { id: 'chest', x: 330, y: 386, r: 38, label: 'the chest spilled its gold' },
      { id: 'coral', x: 470, y: 404, r: 40, label: 'the coral turned purple' },
      { id: 'starfish', x: 228, y: 428, r: 28, label: 'the starfish changed colour' },
      { id: 'shell', x: 452, y: 436, r: 24, label: 'a shell vanished' },
    ],
  },
  {
    id: 'oasis', name: 'Desert Oasis', sub: 'A striped tent at golden hour',
    time: 80, paint: paintOasis,
    diffs: [
      { id: 'cloud', x: 486, y: 110, r: 40, label: 'a cloud drifted away' },
      { id: 'bird', x: 250, y: 104, r: 26, label: 'a bird is missing' },
      { id: 'tent', x: 196, y: 340, r: 42, label: 'a tent stripe turned blue' },
      { id: 'flag', x: 211, y: 270, r: 26, label: 'the tent flag changed colour' },
      { id: 'blanket', x: 99, y: 402, r: 30, label: 'the camel blanket turned purple' },
      { id: 'jar', x: 222, y: 428, r: 26, label: 'a clay jar is missing' },
      { id: 'dates', x: 566, y: 312, r: 34, label: 'the dates are gone' },
      { id: 'flower', x: 35, y: 292, r: 26, label: 'the cactus flower fell' },
    ],
  },
  {
    id: 'clocktower', name: 'Clocktower Dusk', sub: 'Bunting, bicycles and a balloon',
    time: 75, paint: paintClocktower,
    diffs: [
      { id: 'balloon', x: 486, y: 138, r: 44, label: 'the balloon changed colour' },
      { id: 'flag', x: 311, y: 100, r: 26, label: 'the tower flag turned gold' },
      { id: 'clock', x: 296, y: 248, r: 44, label: 'the clock shows a new time' },
      { id: 'smoke', x: 85, y: 226, r: 36, label: 'chimney smoke is missing' },
      { id: 'housewin', x: 141, y: 373, r: 30, label: 'a house window went dark' },
      { id: 'bunting', x: 178, y: 335, r: 28, label: 'a bunting flag turned cream' },
      { id: 'bike', x: 171, y: 414, r: 38, label: 'the bicycle changed colour' },
    ],
  },
];
