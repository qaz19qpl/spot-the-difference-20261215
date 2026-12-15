// Scenes 1-3. Each painter draws the same picture twice; `has(id)` is true
// only on the right panel, where that difference is applied. Difference
// coordinates sit on the element that changes, so clicks test fairly.

import { PANEL_W, PANEL_H, rr, circ, ell, poly, seg, curve, skyGrad, glow, star, cloud, pine, lantern, windowLit, bird, waveRow } from './palette.js';

function paintHarbor(c, has, t) {
  skyGrad(c, [[0, '#7ec8e3'], [0.45, '#cdeef2'], [0.62, '#fdeecb'], [1, '#f7d9a8']]);
  // sun and its rays
  glow(c, 492, 74, 86, 'rgba(255,214,110,0.55)');
  circ(c, 492, 74, has('sun') ? 26 : 36, '#ffd35c');
  circ(c, 492, 74, has('sun') ? 19 : 27, '#ffe79a');
  cloud(c, 110, 62, 1.05, 'rgba(255,255,255,0.95)');
  if (!has('cloud')) cloud(c, 318, 46, 0.8, 'rgba(255,255,255,0.9)');
  cloud(c, 196, 116, 0.65, 'rgba(255,255,255,0.75)');
  bird(c, 150, 150, 1, '#33566b'); bird(c, 196, 132, 0.8, '#33566b');
  if (!has('gull')) bird(c, 428, 128, 0.9, '#33566b');
  // far headland
  poly(c, [[0, 252], [120, 196], [252, 238], [330, 262], [0, 286]], '#7fae9b');
  poly(c, [[392, 262], [500, 214], [592, 250], [592, 286], [392, 286]], '#6d9c8a');
  // lighthouse on the left point
  poly(c, [[18, 300], [118, 300], [96, 268], [40, 268]], '#8a7a68');
  const stripe = has('lighthouse') ? '#2e7fa8' : '#d9534f';
  poly(c, [[52, 272], [84, 272], [80, 196], [56, 196]], '#fdf6e9');
  poly(c, [[54, 248], [82, 248], [81, 226], [55, 226]], stripe);
  poly(c, [[56, 208], [80, 208], [80, 196], [56, 196]], stripe);
  c.fillStyle = '#33424f'; c.fillRect(52, 178, 32, 18);
  windowLit(c, 62, 181, 12, 12, true, '#33424f');
  poly(c, [[48, 178], [88, 178], [68, 158]], '#33424f');
  windowLit(c, 63, 232, 10, 13, has('lampwin'), '#8a7a68');
  // sea
  const sea = c.createLinearGradient(0, 282, 0, PANEL_H);
  sea.addColorStop(0, '#4fb3c9'); sea.addColorStop(1, '#1d6f8e');
  c.fillStyle = sea; c.fillRect(0, 282, PANEL_W, PANEL_H - 282);
  for (let i = 0; i < 5; i++) {
    waveRow(c, 306 + i * 30, 3.2, `rgba(255,255,255,${0.5 - i * 0.07})`, 3, t * 22 + i * 47);
  }
  ell(c, 492, 330, 46, 7, 'rgba(255,220,130,0.5)');
  ell(c, 492, 362, 34, 6, 'rgba(255,220,130,0.35)');
  // big sailboat, centre
  seg(c, 300, 356, 300, 238, '#6b4632', 5);
  poly(c, [[306, 244], [306, 344], [368, 344]], '#fdf6e9');
  if (!has('sailstripe')) {
    poly(c, [[306, 286], [306, 308], [338, 308], [326, 286]], '#e8734a');
  }
  poly(c, [[294, 254], [294, 344], [244, 344]], '#f6d8a0');
  poly(c, [[300, 238], [330, 246], [300, 254]], has('pennant') ? '#7a4fa3' : '#d9534f');
  poly(c, [[228, 350], [384, 350], [358, 382], [254, 382]], '#a8503c');
  c.fillStyle = '#7c3a2c'; c.fillRect(228, 350, 156, 8);
  circ(c, 282, 366, 7, '#fdf6e9'); circ(c, 314, 366, 7, '#fdf6e9'); circ(c, 346, 366, 7, '#fdf6e9');
  ell(c, 306, 392, 84, 8, 'rgba(255,255,255,0.35)');
  // small boat right
  seg(c, 478, 392, 478, 322, '#6b4632', 4);
  poly(c, [[483, 328], [483, 384], [522, 384]], '#fdf6e9');
  poly(c, [[473, 336], [473, 384], [442, 384]], '#bfe3ea');
  poly(c, [[430, 388], [532, 388], [514, 408], [448, 408]], '#2e7fa8');
  // buoy
  circ(c, 150, 402, 13, has('buoy') ? '#f2b134' : '#d9534f');
  c.fillStyle = '#fdf6e9'; c.fillRect(137, 398, 26, 7);
  seg(c, 150, 389, 150, 376, '#33424f', 3); circ(c, 150, 373, 4, '#33424f');
  ell(c, 150, 420, 30, 6, 'rgba(255,255,255,0.4)');
  // dock with crates, bottom left
  c.fillStyle = '#8a6248'; c.fillRect(0, 420, 196, 14);
  for (let x = 8; x < 196; x += 30) { c.fillStyle = '#75513c'; c.fillRect(x, 420, 5, 32); }
  c.fillStyle = '#c98d54'; c.fillRect(26, 384, 40, 36); c.fillRect(70, 392, 34, 28);
  c.strokeStyle = '#9a6a3e'; c.lineWidth = 3;
  c.strokeRect(26, 384, 40, 36); c.strokeRect(70, 392, 34, 28);
  seg(c, 26, 384, 66, 420, '#9a6a3e', 3); seg(c, 66, 384, 26, 420, '#9a6a3e', 3);
  if (has('crate')) star(c, 87, 406, 10, '#d9534f');
  // coiled rope and bucket on the dock
  c.strokeStyle = '#e0c084'; c.lineWidth = 5;
  c.beginPath(); c.ellipse(140, 412, 20, 8, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(140, 412, 11, 4.5, 0, 0, Math.PI * 2); c.stroke();
  poly(c, [[168, 396], [192, 396], [188, 420], [172, 420]], '#5b8c5a');
}

function paintLanternLane(c, has, t) {
  skyGrad(c, [[0, '#1d1b3d'], [0.55, '#37305e'], [1, '#57406b']]);
  const starsAt = [[40, 36], [120, 70], [210, 30], [300, 58], [390, 26], [470, 66], [545, 34], [70, 120], [520, 118], [255, 96]];
  starsAt.forEach(([x, y], i) => {
    if (has('star') && i === 3) return;
    star(c, x, y, i % 3 === 0 ? 5 : 3.4, 'rgba(255,240,200,0.9)');
  });
  // moon: full on the left, crescent on the right
  glow(c, 508, 70, 62, 'rgba(255,238,190,0.4)');
  circ(c, 508, 70, 30, '#f7e8bb');
  circ(c, 498, 62, 6, '#e8d49c'); circ(c, 518, 82, 4.5, '#e8d49c');
  if (has('moon')) circ(c, 524, 60, 26, '#26224a');
  // rooftops silhouette
  poly(c, [[0, 150], [90, 112], [180, 150], [180, 452], [0, 452]], '#2c2547');
  poly(c, [[412, 150], [502, 112], [592, 150], [592, 452], [412, 452]], '#2c2547');
  // left house
  c.fillStyle = '#4a3560'; c.fillRect(14, 168, 150, 284);
  poly(c, [[4, 172], [89, 122], [174, 172]], '#33234a');
  windowLit(c, 36, 196, 34, 44, true);
  windowLit(c, 104, 196, 34, 44, !has('window'));
  windowLit(c, 36, 272, 34, 44, false);
  // door: teal, or plum on the right
  c.fillStyle = has('door') ? '#8e3b63' : '#1f7a72';
  rr(c, 104, 348, 46, 104, 20); c.fill();
  circ(c, 140, 404, 4, '#e8b64c');
  windowLit(c, 116, 364, 22, 26, true);
  // right house
  c.fillStyle = '#54386a'; c.fillRect(428, 168, 150, 284);
  poly(c, [[418, 172], [503, 122], [588, 172]], '#33234a');
  windowLit(c, 452, 196, 34, 44, true);
  windowLit(c, 520, 196, 34, 44, true);
  windowLit(c, 520, 272, 34, 44, false);
  // shop awning over a stall
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? '#f2e3c9' : (has('awning') ? '#2e7fa8' : '#c94f5e');
    poly(c, [[428 + i * 25, 330], [453 + i * 25, 330], [458 + i * 25, 356], [423 + i * 25, 356]], c.fillStyle);
  }
  c.fillStyle = '#6b4632'; c.fillRect(436, 392, 132, 12);
  c.fillRect(444, 404, 10, 48); c.fillRect(550, 404, 10, 48);
  const jars = ['#e8734a', '#f2b134', '#5b8c5a', '#2e7fa8', '#c94f5e'];
  jars.forEach((col, i) => {
    const x = 458 + i * 26;
    ell(c, x, 378, 10, 14, col); c.fillStyle = '#3a2b3f'; c.fillRect(x - 6, 360, 12, 6);
  });
  // hanging sign with a fish / a bird
  seg(c, 452, 272, 452, 292, '#e8b64c', 3);
  c.fillStyle = '#f2e3c9'; rr(c, 424, 292, 56, 40, 8); c.fill();
  c.strokeStyle = '#8a6248'; c.lineWidth = 3; rr(c, 424, 292, 56, 40, 8); c.stroke();
  if (has('sign')) bird(c, 452, 312, 1.9, '#1d5b78');
  else {
    ell(c, 448, 312, 16, 9, '#2e7fa8');
    poly(c, [[462, 312], [474, 303], [474, 321]], '#2e7fa8');
    circ(c, 440, 309, 2.6, '#fff');
  }
  // strings of lanterns across the lane
  const sway = Math.sin(t * 1.4) * 3;
  for (const [y0, sag] of [[118, 44], [196, 38]]) {
    curve(c, [150, y0, 296, y0 + sag * 2, 442, y0], 'rgba(240,220,190,0.55)', 2.4);
    for (let i = 0; i < 7; i++) {
      const k = (i + 0.5) / 7;
      const x = 150 + k * 292;
      const y = y0 + Math.sin(k * Math.PI) * sag + 16;
      let col = ['#e8554f', '#f2a03d', '#e8d44d', '#5fb878'][i % 4];
      if (has('lantern') && y0 === 118 && i === 3) col = '#4fa8e8';
      lantern(c, x + sway * Math.sin(k * Math.PI), y, 15, col);
    }
  }
  // cobbled lane
  poly(c, [[164, 452], [240, 330], [356, 330], [428, 452]], '#3d3358');
  for (let i = 0; i < 5; i++) {
    const y = 352 + i * 22, w = 58 + i * 22;
    ell(c, 296, y, w, 9, 'rgba(255,220,170,0.10)');
  }
  // cat on the left wall — gone on the right
  c.fillStyle = '#241d3d'; c.fillRect(150, 300, 66, 12);
  if (!has('cat')) {
    ell(c, 183, 282, 17, 15, '#17122b');
    circ(c, 197, 268, 10, '#17122b');
    poly(c, [[190, 262], [192, 250], [198, 260]], '#17122b');
    poly(c, [[200, 260], [206, 250], [207, 262]], '#17122b');
    curve(c, [168, 288, 152, 282, 154, 262], '#17122b', 6);
    circ(c, 194, 268, 1.8, '#ffd97a'); circ(c, 201, 268, 1.8, '#ffd97a');
  }
  // potted plant by the door
  poly(c, [[52, 416], [86, 416], [80, 452], [58, 452]], '#b45a41');
  for (const a of [-0.7, -0.3, 0.1, 0.5]) {
    curve(c, [69, 416, 69 + Math.sin(a) * 26, 392, 69 + Math.sin(a) * 40, 372 + Math.abs(a) * 22], '#4e9a5f', 5);
  }
}

function paintAlpine(c, has, t) {
  skyGrad(c, [[0, '#8fc7e8'], [0.5, '#d9eef7'], [1, '#fdf3dd']]);
  glow(c, 84, 70, 70, 'rgba(255,230,160,0.6)');
  circ(c, 84, 70, 30, '#ffdf7e'); circ(c, 84, 70, 22, '#ffedb0');
  cloud(c, 300, 58, 0.9, 'rgba(255,255,255,0.95)');
  cloud(c, 486, 96, 0.7, 'rgba(255,255,255,0.85)');
  // peaks
  poly(c, [[-10, 300], [130, 110], [270, 300]], '#7d9bbd');
  poly(c, [[96, 158], [130, 110], [166, 160], [146, 148], [130, 164], [114, 146]], '#ffffff');
  poly(c, [[180, 300], [340, 84], [500, 300]], '#6d8cb2');
  poly(c, [[298, 140], [340, 84], [384, 142], [360, 128], [340, 148], [318, 126]], '#ffffff');
  poly(c, [[400, 300], [520, 150], [610, 300]], '#86a6c4');
  poly(c, [[492, 184], [520, 150], [550, 186], [534, 174], [520, 188], [506, 172]], '#ffffff');
  // snowfield
  c.fillStyle = '#f4f9fd'; c.fillRect(0, 296, PANEL_W, PANEL_H - 296);
  ell(c, 120, 330, 170, 34, '#e6f1f9'); ell(c, 480, 322, 160, 30, '#e9f3fa');
  // frozen pond
  ell(c, 452, 402, 118, 34, '#bfe0f2');
  ell(c, 452, 402, 118, 34, null);
  c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(452, 402, 88, 22, 0, 0.3, 2.4); c.stroke();
  curve(c, [392, 396, 430, 408, 478, 398], 'rgba(120,170,205,0.7)', 2.4);
  // pines, one wearing a star
  pine(c, 44, 360, 1.15, '#2c5f4a', '#38755a', true);
  pine(c, 104, 376, 0.85, '#2c5f4a', '#38755a', true);
  pine(c, 540, 356, 1.0, '#2c5f4a', '#38755a', true);
  pine(c, 496, 340, 0.7, '#2c5f4a', '#38755a', true);
  if (!has('treestar')) star(c, 44, 252, 11, '#f2b134');
  // cabin
  c.fillStyle = '#8a5a3d'; c.fillRect(196, 300, 168, 104);
  for (let y = 314; y < 404; y += 16) seg(c, 196, y, 364, y, 'rgba(90,55,35,0.55)', 3);
  poly(c, [[182, 304], [280, 240], [378, 304]], '#6e4630');
  poly(c, [[182, 304], [280, 240], [378, 304], [362, 304], [280, 254], [198, 304]], '#ffffff');
  // icicles under the eave — shorter row on the right
  const icicles = has('icicles') ? 3 : 6;
  for (let i = 0; i < icicles; i++) {
    const x = 206 + i * 26;
    poly(c, [[x, 304], [x + 9, 304], [x + 4.5, 322]], 'rgba(190,225,245,0.95)');
  }
  // chimney and smoke rings
  c.fillStyle = '#7a6a5f'; c.fillRect(322, 238, 26, 44);
  c.fillStyle = '#ffffff'; c.fillRect(318, 232, 34, 10);
  const rings = has('smoke') ? 1 : 3;
  for (let i = 0; i < rings; i++) {
    const y = 214 - i * 26, x = 336 + i * 12 + Math.sin(t + i) * 3;
    c.strokeStyle = `rgba(255,255,255,${0.9 - i * 0.2})`; c.lineWidth = 6 - i;
    c.beginPath(); c.arc(x, y, 10 + i * 5, 0, Math.PI * 2); c.stroke();
  }
  windowLit(c, 216, 326, 36, 40, true, '#5d3d28');
  windowLit(c, 312, 326, 36, 40, !has('cabinwin'), '#5d3d28');
  // door with a wreath
  c.fillStyle = '#5d3d28'; rr(c, 264, 330, 40, 74, 16); c.fill();
  circ(c, 296, 370, 3.6, '#e8b64c');
  c.strokeStyle = '#2c5f4a'; c.lineWidth = 7;
  c.beginPath(); c.arc(284, 350, 12, 0, Math.PI * 2); c.stroke();
  circ(c, 284, 338, 3.4, '#d9534f'); circ(c, 274, 356, 3.4, '#d9534f'); circ(c, 294, 356, 3.4, '#d9534f');
  // snowman
  circ(c, 140, 404, 30, '#ffffff'); circ(c, 140, 356, 21, '#ffffff'); circ(c, 140, 322, 15, '#ffffff');
  circ(c, 135, 318, 2.4, '#33424f'); circ(c, 146, 318, 2.4, '#33424f');
  if (!has('carrot')) poly(c, [[140, 322], [166, 326], [140, 330]], '#e8734a');
  else circ(c, 140, 326, 3, '#33424f');
  seg(c, 122, 352, 96, 332, '#6b4632', 4); seg(c, 158, 352, 184, 336, '#6b4632', 4);
  c.fillStyle = has('scarf') ? '#2e7fa8' : '#c94f5e';
  c.fillRect(124, 334, 32, 9); c.fillRect(146, 340, 10, 26);
  circ(c, 140, 356, 3, '#33424f'); circ(c, 140, 372, 3, '#33424f');
  // red sled by the pond
  const sled = has('sled') ? '#5b8c5a' : '#c94f5e';
  curve(c, [352, 428, 404, 428, 420, 414], '#8a6248', 5);
  c.fillStyle = sled; rr(c, 354, 408, 58, 10, 5); c.fill();
  seg(c, 364, 418, 364, 428, '#8a6248', 4); seg(c, 400, 418, 400, 428, '#8a6248', 4);
  // fence
  for (let x = 14; x < 120; x += 26) { c.fillStyle = '#9a7a5c'; c.fillRect(x, 420, 7, 28); }
  seg(c, 8, 430, 122, 430, '#9a7a5c', 5);
}

export const SCENES_A = [
  {
    id: 'harbor', name: 'Harbor Dawn', sub: 'Sails, gulls and a striped lighthouse',
    time: 100, paint: paintHarbor,
    diffs: [
      { id: 'sun', x: 492, y: 74, r: 40, label: 'the sun shrank' },
      { id: 'cloud', x: 318, y: 46, r: 42, label: 'a cloud drifted away' },
      { id: 'gull', x: 428, y: 128, r: 26, label: 'a gull is missing' },
      { id: 'lighthouse', x: 68, y: 202, r: 26, label: 'lighthouse stripes turned blue' },
      { id: 'lampwin', x: 68, y: 240, r: 20, label: 'a lighthouse window lit up' },
      { id: 'sailstripe', x: 322, y: 297, r: 30, label: 'the sail lost its stripe' },
      { id: 'pennant', x: 315, y: 246, r: 24, label: 'the pennant changed colour' },
      { id: 'buoy', x: 150, y: 398, r: 26, label: 'the buoy turned yellow' },
      { id: 'crate', x: 87, y: 406, r: 26, label: 'a star appeared on the crate' },
    ],
  },
  {
    id: 'lane', name: 'Lantern Lane', sub: 'A night market under paper moons',
    time: 95, paint: paintLanternLane,
    diffs: [
      { id: 'moon', x: 508, y: 70, r: 40, label: 'the moon became a crescent' },
      { id: 'star', x: 300, y: 58, r: 24, label: 'a star went out' },
      { id: 'lantern', x: 296, y: 178, r: 30, label: 'one lantern turned blue' },
      { id: 'window', x: 121, y: 218, r: 32, label: 'a window went dark' },
      { id: 'door', x: 127, y: 400, r: 36, label: 'the door changed colour' },
      { id: 'awning', x: 503, y: 343, r: 40, label: 'the awning stripes turned blue' },
      { id: 'sign', x: 452, y: 312, r: 34, label: 'the sign fish became a bird' },
      { id: 'cat', x: 183, y: 276, r: 34, label: 'the cat slipped away' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Cabin', sub: 'Smoke rings over a frozen pond',
    time: 90, paint: paintAlpine,
    diffs: [
      { id: 'treestar', x: 44, y: 252, r: 26, label: 'the pine lost its star' },
      { id: 'smoke', x: 348, y: 188, r: 38, label: 'smoke rings are missing' },
      { id: 'icicles', x: 270, y: 312, r: 40, label: 'fewer icicles on the eave' },
      { id: 'cabinwin', x: 330, y: 346, r: 32, label: 'a cabin window went dark' },
      { id: 'carrot', x: 150, y: 325, r: 26, label: 'the snowman lost its carrot' },
      { id: 'scarf', x: 140, y: 348, r: 30, label: 'the scarf changed colour' },
      { id: 'sled', x: 383, y: 416, r: 36, label: 'the sled turned green' },
    ],
  },
];
