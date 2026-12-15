// Boot, input and the frame loop. Mouse clicks either panel, the arrow keys
// steer a magnifier, Enter marks, H spends a hint, P pauses, M mutes.
// ?shot=cover|lane|reef|complete stages a deterministic frame for screenshots.

import { SpotGame, SCENES } from './game.js';
import { drawStage, layoutButtons, PANELS, STAGE_W, STAGE_H } from './render.js';
import { SoundBoard } from './audio.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = new SpotGame();
const sound = new SoundBoard();
let hoverId = null;
let frozenAt = null;

function fitCanvas() {
  const scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  canvas.width = Math.round(STAGE_W * Math.min(scale, 1.6) * (window.devicePixelRatio || 1));
  canvas.height = Math.round(STAGE_H * Math.min(scale, 1.6) * (window.devicePixelRatio || 1));
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / STAGE_W, rect.height / STAGE_H);
  const ox = rect.left + (rect.width - STAGE_W * scale) / 2;
  const oy = rect.top + (rect.height - STAGE_H * scale) / 2;
  return { x: (event.clientX - ox) / scale, y: (event.clientY - oy) / scale };
}

function buttonAt(x, y) {
  return layoutButtons(game).find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) || null;
}

function announce() {
  status.textContent = game.mode === 'playing'
    ? `${game.scene.name}. Found ${game.found.size} of ${game.total}, ${game.remaining} remaining, ${Math.ceil(game.timeLeft)} seconds left.`
    : game.message;
}

function act(button) {
  sound.wake();
  if (!button) return;
  if (button.id.startsWith('scene:')) {
    const index = button.sceneIndex;
    if (index < game.unlocked) { sound.click(); game.startScene(index, game.campaign > 0); }
    return;
  }
  sound.click();
  if (button.id === 'hint') { if (game.useHint()) sound.hint(); }
  if (button.id === 'pause') game.togglePause();
  if (button.id === 'menu') game.mode = 'menu';
  if (button.id === 'replay') game.startScene(game.sceneIndex);
  if (button.id === 'next') game.startScene(game.sceneIndex + 1);
  announce();
}

canvas.addEventListener('pointermove', (event) => {
  const p = toStage(event);
  const b = buttonAt(p.x, p.y);
  hoverId = b ? b.id : null;
  canvas.style.cursor = b ? 'pointer' : 'crosshair';
  PANELS.forEach((panel, i) => {
    if (p.x >= panel.x && p.x <= panel.x + panel.w && p.y >= panel.y && p.y <= panel.y + panel.h) {
      game.cursor = { panel: i, x: p.x - panel.x, y: p.y - panel.y };
    }
  });
});

canvas.addEventListener('pointerdown', (event) => {
  sound.wake();
  const p = toStage(event);
  const b = buttonAt(p.x, p.y);
  if (b && game.mode !== 'playing') { act(b); return; }
  if (b && p.y > 590) { act(b); return; }
  if (game.mode !== 'playing') return;
  for (let i = 0; i < PANELS.length; i++) {
    const panel = PANELS[i];
    if (p.x >= panel.x && p.x <= panel.x + panel.w && p.y >= panel.y && p.y <= panel.y + panel.h) {
      const result = game.guess(i, p.x - panel.x, p.y - panel.y);
      if (result === 'found') {
        sound.find(game.streak);
        if (game.mode === 'complete') sound.complete();
      } else if (result === 'miss') {
        sound.miss();
        if (game.mode === 'over') sound.gameOver();
      }
      announce();
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  sound.wake();
  if (game.mode === 'menu' && key >= '1' && key <= '6') {
    const index = Number(key) - 1;
    if (index < game.unlocked) game.startScene(index, game.campaign > 0);
    return;
  }
  if (key === 'm') { sound.muted = !sound.muted; game.say(sound.muted ? 'Sound off' : 'Sound on', 1.4); return; }
  if (key === 'p' || key === 'escape') {
    if (game.mode === 'playing' || game.mode === 'paused') game.togglePause();
    else if (game.mode === 'complete' || game.mode === 'over') game.mode = 'menu';
    return;
  }
  if (game.mode === 'complete' && (key === 'n' || key === 'enter')) {
    if (game.sceneIndex < SCENES.length - 1) game.startScene(game.sceneIndex + 1);
    return;
  }
  if (game.mode === 'over' && (key === 'r' || key === 'enter')) { game.startScene(game.sceneIndex); return; }
  if (game.mode !== 'playing') return;
  const step = event.shiftKey ? 42 : 16;
  if (key === 'arrowleft') game.cursor.x = Math.max(8, game.cursor.x - step);
  else if (key === 'arrowright') game.cursor.x = Math.min(PANELS[0].w - 8, game.cursor.x + step);
  else if (key === 'arrowup') game.cursor.y = Math.max(8, game.cursor.y - step);
  else if (key === 'arrowdown') game.cursor.y = Math.min(PANELS[0].h - 8, game.cursor.y + step);
  else if (key === 'tab') { game.cursor.panel = 1 - game.cursor.panel; event.preventDefault(); }
  else if (key === 'h') { if (game.useHint()) sound.hint(); }
  else if (key === 'enter' || key === ' ') {
    const result = game.guess(game.cursor.panel, game.cursor.x, game.cursor.y);
    if (result === 'found') { sound.find(game.streak); if (game.mode === 'complete') sound.complete(); }
    if (result === 'miss') { sound.miss(); if (game.mode === 'over') sound.gameOver(); }
    event.preventDefault();
  } else return;
  announce();
});

// Deterministic staged frames for the entry screenshots: real gameplay state,
// several differences marked, several still hiding, the counter on show.
function stageShot(name) {
  const stage = (sceneIndex, foundIds, timeLeft, score, campaign, streak) => {
    game.startScene(sceneIndex, false);
    game.campaign = campaign;
    for (const id of foundIds) game.found.add(id);
    game.timeLeft = timeLeft;
    game.score = score;
    game.streak = streak;
    game.bestStreak = streak;
    game.now = 40;
    game.messageUntil = 0;
    frozenAt = 12.5;
  };
  if (name === 'cover') {
    stage(0, ['lighthouse', 'sailstripe', 'buoy', 'pennant'], 63, 475, 0, 4);
    game.cursor = { panel: 1, x: 430, y: 150 };
    game.say('Found it — the buoy turned yellow  +175', 99);
  } else if (name === 'lane') {
    stage(1, ['moon', 'lantern', 'cat'], 58, 350, 1240, 3);
    game.hintsLeft = 2;
    game.hintId = 'sign';
    game.hintUntil = 99;
    game.cursor = { panel: 0, x: 180, y: 300 };
    game.say('A lantern glows near one difference  −40', 99);
  } else if (name === 'reef') {
    stage(3, ['fish', 'turtlespot', 'chest', 'starfish'], 41, 520, 3410, 4);
    game.cursor = { panel: 1, x: 300, y: 250 };
    game.say('Found it — the chest spilled its gold  +175', 99);
  } else if (name === 'complete') {
    stage(2, SCENES[2].diffs.map((d) => d.id), 52, 0, 2210, 7);
    game.score = 0;
    game.finishScene();
    frozenAt = 12.5;
  } else if (name === 'menu') {
    game.mode = 'menu';
    game.unlocked = 4;
    game.stars = [3, 2, 3, 0, 0, 0];
    game.campaign = 3410;
    frozenAt = 12.5;
  }
}

const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) stageShot(shot);

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (frozenAt === null) {
    const event = game.update(dt);
    if (event === 'tick') sound.tick();
    if (event === 'over') sound.gameOver();
    sound.music(dt, game.mode === 'playing');
  }
  const t = frozenAt !== null ? frozenAt : nowMs / 1000;
  ctx.setTransform(canvas.width / STAGE_W, 0, 0, canvas.height / STAGE_H, 0, 0);
  drawStage(ctx, game, hoverId, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
announce();
