import { weddingData } from '../data/wedding';

/**
 * Wedding Song & Ambient Audio Engine:
 * 1. If `media.song` is configured in `wedding-details.json`, it loops that audio file smoothly.
 * 2. Otherwise, synthesizes a rich, festive Indian Wedding Folk/Shehnai + Santoor + Tabla-inspired
 *    instrumental arrangement in Raag Bhupali / Kalyan so the invitation plays a melodic wedding song
 *    out-of-the-box with zero external dependencies or failed network probes.
 */
class RoyalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private usingCustomTrack = false;
  private isPlaying = false;
  private droneOscs: OscillatorNode[] = [];
  private songTimer: number | null = null;
  private stepIndex = 0;

  // Expressive Indian wedding melody scale (C4 = Sa)
  private readonly scale = [
    261.63, // 0: Sa
    293.66, // 1: Re
    329.63, // 2: Ga
    392.0,  // 3: Pa
    440.0,  // 4: Dha
    523.25, // 5: Sa'
    587.33, // 6: Re'
    659.25, // 7: Ga'
    783.99, // 8: Pa'
  ];

  // Joyful bridal-procession / Mangal Vivah folk melody (16-beat Keherwa/Tintal feel)
  private readonly melodySteps: Array<{
    note: number;
    santoor?: number;
    perc?: 'dha' | 'na' | 'ta';
  }> = [
    { note: 2, santoor: 0, perc: 'dha' },
    { note: 3, santoor: 2 },
    { note: 4, santoor: 3, perc: 'na' },
    { note: 5, santoor: 4 },
    { note: 4, santoor: 3, perc: 'dha' },
    { note: 3, santoor: 2 },
    { note: 2, santoor: 1, perc: 'ta' },
    { note: -1, santoor: 0 },

    { note: 3, santoor: 2, perc: 'dha' },
    { note: 4, santoor: 3 },
    { note: 5, santoor: 5, perc: 'na' },
    { note: 6, santoor: 4 },
    { note: 5, santoor: 3, perc: 'dha' },
    { note: 4, santoor: 2 },
    { note: 3, santoor: 0, perc: 'ta' },
    { note: -1, santoor: 3 },

    { note: 5, santoor: 3, perc: 'dha' },
    { note: 6, santoor: 4 },
    { note: 7, santoor: 5, perc: 'na' },
    { note: 5, santoor: 4 },
    { note: 4, santoor: 3, perc: 'dha' },
    { note: 3, santoor: 2 },
    { note: 2, santoor: 1, perc: 'ta' },
    { note: 1, santoor: 0 },

    { note: 2, santoor: 0, perc: 'dha' },
    { note: 3, santoor: 2 },
    { note: 2, santoor: 1, perc: 'na' },
    { note: 1, santoor: 0 },
    { note: 0, santoor: 3, perc: 'dha' },
    { note: -1, santoor: 5 },
    { note: 0, santoor: 0, perc: 'ta' },
    { note: -1 },
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private ensureCustomAudio(): HTMLAudioElement | null {
    const songPath = weddingData.media.songPath;
    if (!songPath) return null;
    if (!this.customAudio) {
      this.customAudio = new Audio(songPath);
      this.customAudio.loop = true;
      this.customAudio.preload = 'auto';
      this.customAudio.volume = 0.48;
    }
    return this.customAudio;
  }

  public preload(): void {
    const audio = this.ensureCustomAudio();
    if (audio && audio.readyState === 0) {
      try {
        audio.load();
      } catch {
        // ignore preload failures on restricted browsers
      }
    }
  }

  private async tryCustomMp3(): Promise<'playing' | 'blocked' | 'error'> {
    const audio = this.ensureCustomAudio();
    if (!audio) return 'error';
    try {
      audio.volume = 0.48;
      await audio.play();
      this.usingCustomTrack = true;
      return 'playing';
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      // Do not fall back to the synth when the browser simply blocked autoplay on a non-activating event
      if (name === 'NotAllowedError' || name === 'AbortError') {
        return 'blocked';
      }
      return 'error';
    }
  }

  public start(onStateChange?: (playing: boolean) => void): boolean {
    if (this.isPlaying) return true;
    this.isPlaying = true;

    // Prefer configured custom audio track; only fall back to built-in melody on real media errors
    if (weddingData.media.songPath) {
      void this.tryCustomMp3().then((result) => {
        if (!this.isPlaying) return;
        if (result === 'playing') {
          onStateChange?.(true);
        } else if (result === 'blocked') {
          this.isPlaying = false;
          onStateChange?.(false);
        } else {
          const started = this.startSynth();
          onStateChange?.(started);
        }
      });
      return true;
    }

    const started = this.startSynth();
    onStateChange?.(started);
    return started;
  }

  private startSynth(): boolean {
    try {
      this.ensureContext();
      if (!this.ctx || !this.masterGain) return false;

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.0001, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.28, now + 1.1);

      // Warm Tanpura drone: Sa (130.81Hz), Pa (196.00Hz), Sa (261.63Hz)
      const droneFreqs = [130.81, 196.0, 261.63];
      droneFreqs.forEach((freq, i) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        osc.detune.value = i === 1 ? 2.5 : -1.5;

        filter.type = 'lowpass';
        filter.frequency.value = 480;

        gain.gain.value = i === 0 ? 0.14 : 0.08;

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        this.droneOscs.push(osc);
      });

      this.playNextBeat();
      this.songTimer = window.setInterval(() => {
        this.playNextBeat();
      }, 540);

      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  private playNextBeat() {
    if (!this.isPlaying || this.usingCustomTrack || !this.ctx || !this.masterGain) {
      return;
    }

    const step = this.melodySteps[this.stepIndex % this.melodySteps.length];
    this.stepIndex += 1;
    const now = this.ctx.currentTime;

    // 1. Expressive Shehnai / Bansuri melody voice
    if (step.note >= 0) {
      const freq = this.scale[step.note];
      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const vibrato = this.ctx.createOscillator();
      const vibratoGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq * 0.98, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.09);

      harmonic.type = 'sine';
      harmonic.frequency.value = freq * 2;

      vibrato.frequency.value = 5.2;
      vibratoGain.gain.value = 2.8;
      vibrato.connect(vibratoGain);
      vibratoGain.connect(osc.frequency);

      filter.type = 'bandpass';
      filter.frequency.value = freq * 1.6;
      filter.Q.value = 1.2;

      const harmGain = this.ctx.createGain();
      harmGain.gain.value = 0.25;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.15, now + 0.11);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

      osc.connect(filter);
      harmonic.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      harmonic.start(now);
      vibrato.start(now);
      osc.stop(now + 0.76);
      harmonic.stop(now + 0.76);
      vibrato.stop(now + 0.76);
    }

    // 2. Delicate Santoor / Harp shimmer pluck
    if (step.santoor !== undefined) {
      const sFreq = this.scale[step.santoor] * 2;
      const pluck = this.ctx.createOscillator();
      const pGain = this.ctx.createGain();
      pluck.type = 'sine';
      pluck.frequency.value = sFreq;
      pGain.gain.setValueAtTime(0.0001, now);
      pGain.gain.linearRampToValueAtTime(0.055, now + 0.015);
      pGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      pluck.connect(pGain);
      pGain.connect(this.masterGain);
      pluck.start(now);
      pluck.stop(now + 0.48);
    }

    // 3. Soft Tabla / Dholak pulse
    if (step.perc) {
      const pOsc = this.ctx.createOscillator();
      const pEnv = this.ctx.createGain();
      pOsc.type = 'sine';
      if (step.perc === 'dha') {
        pOsc.frequency.setValueAtTime(128, now);
        pOsc.frequency.exponentialRampToValueAtTime(62, now + 0.14);
        pEnv.gain.setValueAtTime(0.08, now);
        pEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      } else {
        pOsc.frequency.setValueAtTime(240, now);
        pOsc.frequency.exponentialRampToValueAtTime(175, now + 0.07);
        pEnv.gain.setValueAtTime(0.035, now);
        pEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      }
      pOsc.connect(pEnv);
      pEnv.connect(this.masterGain);
      pOsc.start(now);
      pOsc.stop(now + 0.2);
    }
  }

  private stopSynthOnly() {
    if (this.songTimer !== null) {
      window.clearInterval(this.songTimer);
      this.songTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }

    const oldOscs = this.droneOscs;
    this.droneOscs = [];
    window.setTimeout(() => {
      oldOscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // ignore
        }
      });
    }, 400);
  }

  public stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.usingCustomTrack = false;
    this.stopSynthOnly();
  }

  public playChime() {
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const t = now + idx * 0.08;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.07, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 1.25);
      });
    } catch {
      // ignore
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const royalAudio = new RoyalAudioEngine();
