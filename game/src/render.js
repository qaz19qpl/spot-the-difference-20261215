// Everything drawn on the 1280x720 stage: the twin panels, found rings,
// the remaining counter, timer pressure, overlays and the menu of scenes.

import { PANEL_W, PANEL_H, rr, circ, ell, poly, seg, glow, star, lantern, text } from './palette.js';
import { SCENES } from './game.js';

export const STAGE_W = 1280;
export const STAGE_H = 720;
export const PANELS = [
  { x: 36, y: 122, w: PANEL_W, h: PANEL_H },
  { x: 652, y: 122, w: PANEL_W, h: PANEL_H },
];

export function layoutButtons(game) {
  const buttons = [];
  if (game.mode === 'playing' || game.mode === 'paused') {
    buttons.push({ id: 'hint', x: 896, y: 606, w: 150, h: 52, label: `Hint  (${game.hintsLeft})  H` });
    buttons.push({ id: 'pause', x: 1058, y: 606, w: 86, h: 52, label: game.mode === 'paused' ? 'Resume' : 'Pause' });
    buttons.push({ id: 'menu', x: 1156, y: 606, w: 88, h: 52, label: 'Scenes' });
  }
  if (game.mode === 'complete') {
    if (game.sceneIndex < SCENES.length - 1) {
      buttons.push({ id: 'next', x: 520, y: 486, w: 240, h: 58, label: 'Next picture  →' });
    } else {
      buttons.push({ id: 'menu', x: 520, y: 486, w: 240, h: 58, label: 'All scenes' });
    }
    buttons.push({ id: 'replay', x: 520, y: 556, w: 240, h: 46, label: 'Play it again' });
  }
  if (game.mode === 'over') {
    buttons.push({ id: 'replay', x: 520, y: 486, w: 240, h: 58, label: 'Try again' });
    buttons.push({ id: 'menu', x: 520, y: 556, w: 240, h: 46, label: 'All scenes' });
  }
  if (game.mode === 'menu') {
    SCENES.forEach((scene, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      buttons.push({
        id: `scene:${i}`, x: 150 + col * 340, y: 252 + row * 168, w: 300, h: 142,
        label: scene.name, sceneIndex: i,
      });
    });
  }
  return buttons;
}

function backdrop(c, t) {
  const g = c.createLinearGradient(0, 0, 0, STAGE_H);
  g.addColorStop(0, '#241b3f'); g.addColorStop(0.6, '#2e2150'); g.addColorStop(1, '#1a1430');
  c.fillStyle = g; c.fillRect(0, 0, STAGE_W, STAGE_H);
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % STAGE_W, y = (i * 97) % STAGE_H;
    const tw = 0.35 + 0.3 * Math.sin(t * 1.7 + i * 1.3);
    circ(c, x, y, 1.6, `rgba(255,240,205,${tw})`);
  }
  lantern(c, 44, 52, 17, '#e8554f');
  lantern(c, 1236, 52, 17, '#f2a03d');
}

function panelFrame(c, panel, label, accent, labelOnRight = false) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  rr(c, panel.x - 6, panel.y - 6, panel.w + 12, panel.h + 12, 18);
  c.fillStyle = '#f2e3c9'; c.fill();
  c.restore();
  rr(c, panel.x - 6, panel.y - 6, panel.w + 12, panel.h + 12, 18);
  c.strokeStyle = accent; c.lineWidth = 3; c.stroke();
  c.fillStyle = accent;
  const labelX = labelOnRight ? panel.x + panel.w - 132 : panel.x + 14;
  rr(c, labelX, panel.y - 26, 118, 30, 15); c.fill();
  text(c, label, labelX + 59, panel.y - 10, 16, '#fff8ea');
}

function drawPanel(c, game, index, t) {
  const panel = PANELS[index];
  const changed = new Set(index === 1 ? game.scene.diffs.map((d) => d.id) : []);
  panelFrame(c, panel, index === 0 ? 'ORIGINAL' : 'TWIN', index === 0 ? '#2e7fa8' : '#c94f5e', index === 1);
  c.save();
  rr(c, panel.x, panel.y, panel.w, panel.h, 12); c.clip();
  c.translate(panel.x, panel.y);
  game.scene.paint(c, (id) => changed.has(id), t);
  // hint glow
  if (game.hintId && game.mode === 'playing') {
    const d = game.scene.diffs.find((v) => v.id === game.hintId);
    if (d) {
      const pulse = 1 + 0.16 * Math.sin(t * 7);
      glow(c, d.x, d.y, d.r * 2.1 * pulse, 'rgba(255,214,110,0.5)');
      c.strokeStyle = '#ffd35c'; c.lineWidth = 4; c.setLineDash([10, 8]);
      c.beginPath(); c.arc(d.x, d.y, (d.r + 16) * pulse, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
    }
  }
  // found rings on both panels, with a check badge
  for (const d of game.scene.diffs) {
    if (!game.found.has(d.id)) continue;
    c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 7;
    c.beginPath(); c.arc(d.x, d.y, d.r + 6, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#2fae5f'; c.lineWidth = 4.5;
    c.beginPath(); c.arc(d.x, d.y, d.r + 6, 0, Math.PI * 2); c.stroke();
    const bx = d.x + (d.r + 6) * 0.72, by = d.y - (d.r + 6) * 0.72;
    circ(c, bx, by, 12, '#2fae5f');
    c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(bx - 5.5, by); c.lineTo(bx - 1.5, by + 4.5); c.lineTo(bx + 6, by - 4.5); c.stroke();
  }
  // reveal the rest when time runs out
  if (game.mode === 'over') {
    for (const d of game.scene.diffs) {
      if (game.found.has(d.id)) continue;
      c.strokeStyle = '#e8554f'; c.lineWidth = 4; c.setLineDash([9, 7]);
      c.beginPath(); c.arc(d.x, d.y, d.r + 8, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
    }
  }
  // find bursts
  for (const b of game.findBursts) {
    const k = (game.now - b.at) / 0.8;
    c.strokeStyle = `rgba(255,211,92,${1 - k})`; c.lineWidth = 5 - k * 3;
    c.beginPath(); c.arc(b.x, b.y, 18 + k * 58, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + k;
      star(c, b.x + Math.cos(a) * (26 + k * 52), b.y + Math.sin(a) * (26 + k * 52),
        6 * (1 - k) + 2, `rgba(255,211,92,${1 - k})`);
    }
  }
  // wrong guesses
  for (const m of game.missMarks) {
    if (m.panel !== index) continue;
    const left = Math.max(0, m.until - game.now);
    c.strokeStyle = `rgba(232,85,79,${Math.min(1, left * 1.6)})`; c.lineWidth = 6; c.lineCap = 'round';
    seg(c, m.x - 13, m.y - 13, m.x + 13, m.y + 13, c.strokeStyle, 6);
    seg(c, m.x + 13, m.y - 13, m.x - 13, m.y + 13, c.strokeStyle, 6);
  }
  c.restore();
}

function drawCursor(c, game) {
  if (game.mode !== 'playing') return;
  const panel = PANELS[game.cursor.panel];
  const x = panel.x + game.cursor.x, y = panel.y + game.cursor.y;
  c.strokeStyle = 'rgba(255,211,92,0.95)'; c.lineWidth = 3;
  c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2); c.stroke();
  seg(c, x - 30, y, x - 12, y, '#ffd35c', 3); seg(c, x + 12, y, x + 30, y, '#ffd35c', 3);
  seg(c, x, y - 30, x, y - 12, '#ffd35c', 3); seg(c, x, y + 12, x, y + 30, '#ffd35c', 3);
  seg(c, x + 15, y + 15, x + 34, y + 34, '#ffd35c', 6);
}

function drawHud(c, game, t) {
  text(c, 'TWIN LANTERNS', 640, 34, 30, '#ffe9bd', 'center', 800);
  text(c, `${game.sceneIndex + 1}. ${game.scene.name} — ${game.scene.sub}`, 640, 64, 17, '#cfc3ec');
  // remaining counter, big and unmissable between the panels' tops
  const danger = game.timeLeft <= 15 && game.mode === 'playing';
  c.fillStyle = danger && Math.sin(t * 8) > 0 ? '#c94f5e' : '#3a2c5e';
  rr(c, 520, 78, 240, 40, 20); c.fill();
  c.strokeStyle = '#e8b64c'; c.lineWidth = 2.5; rr(c, 520, 78, 240, 40, 20); c.stroke();
  text(c, `FOUND ${game.found.size} / ${game.total}   ·   ${game.remaining} TO GO`, 640, 99, 19, '#fff3d6', 'center', 800);
  // timer bar across the top of the stage
  const frac = Math.max(0, game.timeLeft / game.scene.time);
  c.fillStyle = 'rgba(255,255,255,0.14)'; rr(c, 36, 84, 420, 16, 8); c.fill();
  c.fillStyle = danger ? '#e8554f' : frac < 0.35 ? '#f2a03d' : '#5fb878';
  if (frac > 0) { rr(c, 36, 84, 420 * frac, 16, 8); c.fill(); }
  text(c, `${Math.ceil(game.timeLeft)}s`, 246, 74, 16, danger ? '#ff9a94' : '#cfc3ec', 'center', 800);
  // score and streak, right
  text(c, `SCORE ${game.score}`, 1244, 84, 20, '#ffe9bd', 'right', 800);
  const streakText = game.streak >= 2 ? `STREAK ×${game.streak}  ·  CAMPAIGN ${game.campaign}` : `CAMPAIGN ${game.campaign}`;
  text(c, streakText, 1244, 108, 14, game.streak >= 2 ? '#ffd35c' : '#a99ad0', 'right', 700);
  // progress pips along the bottom
  const pipY = 632;
  game.scene.diffs.forEach((d, i) => {
    const x = 60 + i * 44;
    if (game.found.has(d.id)) {
      circ(c, x, pipY, 15, '#2fae5f');
      c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 6, pipY); c.lineTo(x - 2, pipY + 5); c.lineTo(x + 7, pipY - 5); c.stroke();
    } else {
      circ(c, x, pipY, 15, 'rgba(255,255,255,0.12)');
      c.strokeStyle = 'rgba(232,184,76,0.8)'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(x, pipY, 15, 0, Math.PI * 2); c.stroke();
      text(c, '?', x, pipY + 1, 16, '#e8b64c', 'center', 800);
    }
  });
  text(c, 'Click either picture · Arrows + Enter · H hint · P pause · M mute',
    60, 676, 15, '#a99ad0', 'left', 600);
  if (game.message && game.now < game.messageUntil) {
    c.fillStyle = 'rgba(26,20,48,0.88)';
    const w = Math.max(320, game.message.length * 10.5);
    rr(c, 640 - w / 2, 590, w, 40, 20); c.fill();
    c.strokeStyle = 'rgba(232,184,76,0.7)'; c.lineWidth = 2; rr(c, 640 - w / 2, 590, w, 40, 20); c.stroke();
    text(c, game.message, 640, 611, 18, '#fff3d6', 'center', 700);
  }
}

function drawButtons(c, game, hoverId) {
  for (const b of layoutButtons(game)) {
    if (game.mode === 'menu') continue; // menu cards draw themselves
    const hover = b.id === hoverId;
    c.fillStyle = hover ? '#e8b64c' : '#3a2c5e';
    rr(c, b.x, b.y, b.w, b.h, 14); c.fill();
    c.strokeStyle = '#e8b64c'; c.lineWidth = 2.4; rr(c, b.x, b.y, b.w, b.h, 14); c.stroke();
    text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 19, hover ? '#2e2150' : '#ffe9bd', 'center', 800);
  }
}

function overlayCard(c, title, lines) {
  c.fillStyle = 'rgba(20,14,40,0.55)'; c.fillRect(0, 0, STAGE_W, STAGE_H);
  c.fillStyle = '#2e2150'; rr(c, 430, 196, 420, 430, 24); c.fill();
  c.strokeStyle = '#e8b64c'; c.lineWidth = 3; rr(c, 430, 196, 420, 430, 24); c.stroke();
  lantern(c, 478, 244, 15, '#e8554f'); lantern(c, 802, 244, 15, '#f2a03d');
  text(c, title, 640, 248, 34, '#ffe9bd', 'center', 800);
  lines.forEach((line, i) => text(c, line, 640, 300 + i * 34, 19, '#e6ddf7'));
}

function drawMenu(c, game, hoverId, t) {
  text(c, 'TWIN LANTERNS', 640, 84, 54, '#ffe9bd', 'center', 800);
  text(c, 'Spot the difference — two near-identical pictures, a handful of quiet changes', 640, 128, 20, '#cfc3ec');
  text(c, 'Click a difference in either picture. Wrong guesses cost 5 seconds. Three lantern hints per scene.', 640, 158, 17, '#a99ad0');
  text(c, `Campaign score ${game.campaign}   ·   pick a scene (keys 1–6)`, 640, 196, 17, '#ffd35c', 'center', 700);
  for (const b of layoutButtons(game)) {
    const scene = SCENES[b.sceneIndex];
    const locked = b.sceneIndex >= game.unlocked;
    const hover = b.id === hoverId && !locked;
    c.save();
    rr(c, b.x, b.y, b.w, b.h, 16); c.clip();
    c.translate(b.x, b.y - 66);
    c.scale(b.w / PANEL_W, b.w / PANEL_W);
    scene.paint(c, () => false, t);
    c.restore();
    rr(c, b.x, b.y, b.w, b.h, 16);
    c.strokeStyle = hover ? '#ffd35c' : 'rgba(232,184,76,0.55)';
    c.lineWidth = hover ? 4 : 2.4; c.stroke();
    c.fillStyle = 'rgba(26,20,48,0.88)'; c.fillRect(b.x, b.y + b.h - 52, b.w, 52);
    text(c, `${b.sceneIndex + 1}. ${scene.name}`, b.x + 16, b.y + b.h - 34, 20, '#ffe9bd', 'left', 800);
    text(c, locked ? 'Finish the scene before to unlock'
      : `${scene.diffs.length} differences · ${scene.time}s`,
      b.x + 16, b.y + b.h - 12, 14, '#cfc3ec', 'left', 600);
    for (let s = 0; s < 3; s++) {
      star(c, b.x + b.w - 74 + s * 28, b.y + b.h - 26, 11,
        s < game.stars[b.sceneIndex] ? '#ffd35c' : 'rgba(255,255,255,0.25)');
    }
    if (locked) {
      c.fillStyle = 'rgba(20,14,40,0.55)'; rr(c, b.x, b.y, b.w, b.h, 16); c.fill();
      text(c, 'LOCKED', b.x + b.w / 2, b.y + 52, 22, '#e6ddf7', 'center', 800);
    }
  }
}

export function drawStage(c, game, hoverId, t) {
  backdrop(c, t);
  if (game.mode === 'menu') { drawMenu(c, game, hoverId, t); return; }
  c.save();
  if (game.now < game.shakeUntil) {
    const k = (game.shakeUntil - game.now) / 0.32;
    c.translate(Math.sin(game.now * 90) * 5 * k, 0);
  }
  drawPanel(c, game, 0, t);
  drawPanel(c, game, 1, t);
  c.restore();
  drawHud(c, game, t);
  drawCursor(c, game);
  if (game.mode === 'paused') {
    overlayCard(c, 'Paused', ['The lanterns wait for you.', 'Press P or Resume to keep hunting.']);
  }
  if (game.mode === 'complete') {
    const stars = game.stars[game.sceneIndex];
    overlayCard(c, 'Picture complete!', [
      `${game.scene.name} — all ${game.total} differences found`,
      `Time left ${Math.ceil(game.timeLeft)}s · time bonus +${game.timeBonus}`,
      game.cleanBonus ? `Flawless hunt bonus +${game.cleanBonus}` : `Misses ${game.misses} · best streak ×${game.bestStreak}`,
      `Scene score ${game.score} · campaign ${game.campaign}`,
    ]);
    for (let s = 0; s < 3; s++) {
      star(c, 588 + s * 52, 446, 22, s < stars ? '#ffd35c' : 'rgba(255,255,255,0.22)');
    }
  }
  if (game.mode === 'over') {
    overlayCard(c, 'Time up', [
      `${game.scene.name} kept ${game.remaining} secret${game.remaining === 1 ? '' : 's'}.`,
      'The dashed red rings show what hid.',
      `Found ${game.found.size} of ${game.total} · score ${game.score}`,
      'Wrong guesses cost 5 seconds — hunt calmly.',
    ]);
  }
  drawButtons(c, game, hoverId);
}
