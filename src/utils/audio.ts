import { CUSTOM_MUSIC_URL } from '../data/wonderlandContent';

/**
 * Gentle, optional Web Audio winter music-box & chime effects.
 * Never autoplays; only initializes/plays on explicit user interaction.
 */

class WinterAudioManager {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private loopTimer: number | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private stepIndex = 0;

  // Soft pentatonic winter music-box melody (Hz)
  private readonly melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.0, 698.46,
    523.25, 659.25, 987.77, 783.99,
    659.25, 587.33, 523.25, 0,
    493.88, 659.25, 783.99, 659.25,
    440.0, 523.25, 659.25, 523.25,
    392.0, 493.88, 587.33, 659.25,
    523.25, 0, 523.25, 0,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, duration = 0.7, volume = 0.045, type: OscillatorType = 'sine', delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx || freq <= 0) return;
    const now = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Gentle bell envelope
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  public startMusic(): void {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (CUSTOM_MUSIC_URL) {
      if (!this.audioEl) {
        this.audioEl = new Audio(CUSTOM_MUSIC_URL);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.45;
      }
      void this.audioEl.play().catch(() => {
        this.isPlaying = false;
      });
      return;
    }

    this.ensureContext();
    this.stepIndex = 0;

    const tick = () => {
      if (!this.isPlaying) return;
      const note = this.melody[this.stepIndex % this.melody.length];
      if (note > 0) {
        this.playTone(note, 1.3, 0.026, 'sine', 0);
        this.playTone(note * 2, 0.85, 0.007, 'triangle', 0.01);
        if (this.stepIndex % 4 === 0) {
          // Warm bass pad note
          this.playTone(note / 2, 2.2, 0.018, 'sine', 0);
        }
      }
      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(tick, 680);
    };

    tick();
  }

  public stopMusic(): void {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public playOrnamentChime(): void {
    if (!this.isPlaying) return;
    this.playTone(783.99, 0.45, 0.035, 'sine', 0);
    this.playTone(1046.5, 0.55, 0.025, 'triangle', 0.06);
  }

  public playStarSparkle(): void {
    if (!this.isPlaying) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, i) => {
      this.playTone(n, 1.1, 0.032, 'sine', i * 0.09);
    });
  }

  public playGiftOpen(): void {
    if (!this.isPlaying) return;
    this.playTone(587.33, 0.5, 0.03, 'sine', 0);
    this.playTone(880.0, 0.75, 0.03, 'triangle', 0.07);
    this.playTone(1174.66, 0.9, 0.022, 'sine', 0.14);
  }

  public playGlobeChime(): void {
    if (!this.isPlaying) return;
    const notes = [1046.5, 987.77, 1318.51, 1567.98];
    notes.forEach((n, i) => {
      this.playTone(n, 0.85, 0.02, 'sine', i * 0.11);
    });
  }
}

export const winterAudio = new WinterAudioManager();
