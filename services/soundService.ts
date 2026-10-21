/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// Web Audio API harmonic sound synthesizer for Phase Recursion resonance

class SoundService {
  private ctx: AudioContext | null = null;
  private isEnabled: boolean = false;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleSound(enabled?: boolean): boolean {
    if (enabled !== undefined) {
      this.isEnabled = enabled;
    } else {
      this.isEnabled = !this.isEnabled;
    }

    if (this.isEnabled) {
      this.initCtx();
      this.playPhaseChime(528, 0.4); // 528 Hz transformation chime
    }
    return this.isEnabled;
  }

  public getSoundEnabled(): boolean {
    return this.isEnabled;
  }

  public playPhaseChime(freq = 432, duration = 0.5, type: OscillatorType = 'sine') {
    if (!this.isEnabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio not permitted or background
    }
  }

  public playStratumTone(index: number) {
    if (!this.isEnabled) return;
    const baseFreqs = [288, 324, 384, 432, 516, 576];
    const freq = baseFreqs[index % baseFreqs.length];
    this.playPhaseChime(freq, 0.6, 'sine');
  }

  public playFeedbackPulse() {
    if (!this.isEnabled) return;
    this.playPhaseChime(648, 0.3, 'triangle');
  }
}

export const soundService = new SoundService();
