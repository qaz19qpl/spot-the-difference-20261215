// All sound is synthesised with WebAudio: no audio files, nothing to load.
// A soft two-note chime for a find, a low thud for a miss, a little arpeggio
// for a finished picture, and a quiet plucked loop underneath play.

export class SoundBoard {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicTimer = 0;
    this.step = 0;
  }

  wake() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  tone(freq, dur, type = 'sine', gain = 0.16, when = 0, slideTo = null) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + when;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    amp.gain.setValueAtTime(0, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(this.ctx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }

  find(streak) {
    const base = 660 * Math.pow(1.059, Math.min(streak, 8));
    this.tone(base, 0.22, 'sine', 0.18);
    this.tone(base * 1.5, 0.3, 'sine', 0.14, 0.07);
    this.tone(base * 2, 0.34, 'triangle', 0.08, 0.14);
  }

  miss() {
    this.tone(150, 0.22, 'triangle', 0.16, 0, 92);
    this.tone(96, 0.26, 'sine', 0.12, 0.02, 70);
  }

  hint() {
    this.tone(1180, 0.16, 'sine', 0.1);
    this.tone(1560, 0.22, 'sine', 0.08, 0.09);
  }

  tick() { this.tone(990, 0.06, 'square', 0.035); }

  complete() {
    [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.42, 'triangle', 0.14, i * 0.11));
  }

  gameOver() {
    [392, 330, 262].forEach((f, i) => this.tone(f, 0.4, 'triangle', 0.13, i * 0.16));
  }

  click() { this.tone(740, 0.07, 'triangle', 0.07); }

  // Gentle pentatonic plucks while a picture is in play.
  music(dt, playing) {
    if (!playing || !this.ctx || this.muted) return;
    this.musicTimer -= dt;
    if (this.musicTimer > 0) return;
    this.musicTimer = 0.46;
    const scale = [262, 294, 330, 392, 440, 523, 587];
    const pattern = [0, 2, 4, 3, 5, 4, 2, 1, 0, 2, 3, 2, 4, 3, 1, 2];
    const note = scale[pattern[this.step % pattern.length]];
    this.step++;
    this.tone(note, 0.5, 'triangle', 0.028);
    if (this.step % 8 === 0) this.tone(note / 2, 1.1, 'sine', 0.035);
  }
}
