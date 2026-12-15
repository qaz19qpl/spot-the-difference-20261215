// Game state and rules for Twin Lanterns: six pictures, a countdown that
// bites when you guess wrong, streak scoring, three hints a picture, and a
// campaign total that carries across scenes.

import { SCENES_A } from './scenes-a.js';
import { SCENES_B } from './scenes-b.js';

export const SCENES = [...SCENES_A, ...SCENES_B];
export const WRONG_PENALTY = 5;
export const HINTS_PER_SCENE = 3;

export class SpotGame {
  constructor() {
    this.mode = 'menu';           // menu | playing | paused | complete | over
    this.sceneIndex = 0;
    this.found = new Set();
    this.score = 0;
    this.campaign = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.misses = 0;
    this.hintsLeft = HINTS_PER_SCENE;
    this.timeLeft = 0;
    this.elapsed = 0;
    this.message = '';
    this.messageUntil = 0;
    this.hintId = null;
    this.hintUntil = 0;
    this.missMarks = [];          // {panel, x, y, until}
    this.findBursts = [];         // {x, y, at} panel-local, drawn on both
    this.cursor = { panel: 0, x: 296, y: 226 };
    this.stars = SCENES.map(() => 0);
    this.unlocked = 1;
    this.lastSecond = -1;
    this.shakeUntil = 0;
    this.now = 0;
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get total() { return this.scene.diffs.length; }
  get remaining() { return this.total - this.found.size; }

  say(text, seconds = 2.6) {
    this.message = text;
    this.messageUntil = this.now + seconds;
  }

  startScene(index, keepCampaign = true) {
    this.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    this.found = new Set();
    this.streak = 0;
    this.misses = 0;
    this.hintsLeft = HINTS_PER_SCENE;
    this.timeLeft = this.scene.time;
    this.elapsed = 0;
    this.hintId = null;
    this.missMarks = [];
    this.findBursts = [];
    this.cursor = { panel: 0, x: 296, y: 226 };
    this.lastSecond = -1;
    if (!keepCampaign) this.campaign = 0;
    this.score = 0;
    this.mode = 'playing';
    this.say(`${this.scene.name}: find ${this.total} differences`, 3.2);
  }

  // A guess in panel-local coordinates. Returns 'found' | 'miss' | 'again'.
  guess(panel, x, y) {
    if (this.mode !== 'playing') return 'again';
    let best = null, bestDist = Infinity;
    for (const d of this.scene.diffs) {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r + 12 && dist < bestDist) { best = d; bestDist = dist; }
    }
    if (best && !this.found.has(best.id)) {
      this.found.add(best.id);
      this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const points = 100 + (this.streak - 1) * 25;
      this.score += points;
      this.findBursts.push({ x: best.x, y: best.y, at: this.now });
      if (this.hintId === best.id) this.hintId = null;
      this.say(`Found it — ${best.label}  +${points}`, 2.8);
      if (this.remaining === 0) this.finishScene();
      return 'found';
    }
    if (best) { this.say('Already marked — keep hunting', 1.6); return 'again'; }
    this.misses++;
    this.streak = 0;
    this.timeLeft = Math.max(0, this.timeLeft - WRONG_PENALTY);
    this.missMarks.push({ panel, x, y, until: this.now + 0.9 });
    this.shakeUntil = this.now + 0.32;
    this.say(`Not there — minus ${WRONG_PENALTY} seconds`, 1.8);
    if (this.timeLeft <= 0) this.timeUp();
    return 'miss';
  }

  useHint() {
    if (this.mode !== 'playing' || this.hintsLeft <= 0) return null;
    const left = this.scene.diffs.filter((d) => !this.found.has(d.id));
    if (!left.length) return null;
    const pick = left[Math.floor(Math.random() * left.length)];
    this.hintsLeft--;
    this.hintId = pick.id;
    this.hintUntil = this.now + 3;
    this.score = Math.max(0, this.score - 40);
    this.say('A lantern glows near one difference  −40', 2.4);
    return pick;
  }

  finishScene() {
    const timeBonus = Math.round(this.timeLeft) * 10;
    const cleanBonus = this.misses === 0 ? 250 : 0;
    this.score += timeBonus + cleanBonus;
    this.campaign += this.score;
    const ratio = this.timeLeft / this.scene.time;
    const stars = ratio > 0.45 && this.misses <= 1 ? 3 : ratio > 0.2 ? 2 : 1;
    this.stars[this.sceneIndex] = Math.max(this.stars[this.sceneIndex], stars);
    this.unlocked = Math.max(this.unlocked, Math.min(SCENES.length, this.sceneIndex + 2));
    this.timeBonus = timeBonus;
    this.cleanBonus = cleanBonus;
    this.mode = 'complete';
  }

  timeUp() {
    this.mode = 'over';
    this.say('Time up — the dashed rings show the rest', 4);
  }

  togglePause() {
    if (this.mode === 'playing') this.mode = 'paused';
    else if (this.mode === 'paused') this.mode = 'playing';
  }

  // Advance clocks. Returns 'tick' when the final seconds should click.
  update(dt) {
    this.now += dt;
    this.missMarks = this.missMarks.filter((m) => m.until > this.now);
    this.findBursts = this.findBursts.filter((b) => this.now - b.at < 0.8);
    if (this.hintId && this.now > this.hintUntil) this.hintId = null;
    if (this.mode !== 'playing') return null;
    this.elapsed += dt;
    this.timeLeft -= dt;
    const whole = Math.ceil(this.timeLeft);
    let event = null;
    if (whole !== this.lastSecond) {
      this.lastSecond = whole;
      if (whole <= 10 && whole > 0) event = 'tick';
    }
    if (this.timeLeft <= 0) { this.timeLeft = 0; this.timeUp(); return 'over'; }
    return event;
  }
}
