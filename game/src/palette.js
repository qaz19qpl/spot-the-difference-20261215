// Drawing primitives shared by every scene painter. All coordinates are in a
// panel-local space of 592 x 452; painters clip to the panel before drawing.

export const PANEL_W = 592;
export const PANEL_H = 452;

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function seg(c, x1, y1, x2, y2, stroke, width = 3, cap = 'round') {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = cap; c.stroke();
}

export function curve(c, pts, stroke, width = 3) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i + 1 < pts.length; i += 2) {
    c.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
  }
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round'; c.stroke();
}

export function skyGrad(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}

export function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}

export function cloud(c, x, y, s, fill) {
  ell(c, x, y, 34 * s, 15 * s, fill);
  ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ell(c, x + 2 * s, y - 9 * s, 22 * s, 13 * s, fill);
}

export function pine(c, x, y, s, dark, light, snow) {
  c.fillStyle = '#6b4632'; c.fillRect(x - 4 * s, y - 16 * s, 8 * s, 18 * s);
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s, top = y - (96 - i * 26) * s, bot = y - (34 - i * 24) * s;
    poly(c, [[x - w / 2, bot], [x + w / 2, bot], [x, top]], i % 2 ? light : dark);
    if (snow) poly(c, [[x - w * 0.22, bot - 14 * s], [x + w * 0.22, bot - 14 * s], [x, top + 8 * s]], 'rgba(255,255,255,0.85)');
  }
}

export function lantern(c, x, y, r, body, cap = '#7a2e35') {
  glow(c, x, y, r * 2.6, 'rgba(255,190,90,0.35)');
  ell(c, x, y, r * 0.82, r, body);
  c.strokeStyle = 'rgba(120,40,30,0.45)'; c.lineWidth = 1.6;
  for (const k of [-0.5, 0, 0.5]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(r * 0.82 * Math.cos(k * 1.4)) + 1, r, 0, 0, Math.PI * 2); c.stroke();
  }
  c.fillStyle = cap;
  c.fillRect(x - r * 0.42, y - r - 5, r * 0.84, 7);
  c.fillRect(x - r * 0.42, y + r - 2, r * 0.84, 7);
  seg(c, x, y + r + 5, x, y + r + 16, '#e8b64c', 3);
  circ(c, x, y + r + 19, 3.5, '#e8b64c');
}

export function windowLit(c, x, y, w, h, lit, frame = '#3a2b3f') {
  c.fillStyle = frame; c.fillRect(x - 3, y - 3, w + 6, h + 6);
  c.fillStyle = lit ? '#ffd97a' : '#2c3550'; c.fillRect(x, y, w, h);
  seg(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  seg(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
  if (lit) glow(c, x + w / 2, y + h / 2, w * 1.1, 'rgba(255,205,110,0.30)');
}

export function bird(c, x, y, s, col) {
  curve(c, [x - 13 * s, y, x - 5 * s, y - 7 * s, x, y], col, 2.6 * s);
  curve(c, [x, y, x + 5 * s, y - 7 * s, x + 13 * s, y], col, 2.6 * s);
}

export function waveRow(c, y, amp, col, width, phase) {
  c.beginPath();
  for (let x = -10; x <= PANEL_W + 10; x += 8) {
    const yy = y + Math.sin((x + phase) / 34) * amp;
    if (x === -10) c.moveTo(x, yy); else c.lineTo(x, yy);
  }
  c.strokeStyle = col; c.lineWidth = width; c.lineCap = 'round'; c.stroke();
}

export function text(c, str, x, y, size, fill, align = 'center', weight = 700) {
  c.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = fill;
  c.fillText(str, x, y);
}
