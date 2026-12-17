// Hybrid Web Audio API + Custom MP3/Audio URL player.
// Supports 5 curated mood synthesizers matching regional & luxury themes, plus custom MP3 upload/URL.

export type AudioPresetId =
  | "ivory-piano"
  | "pentatonic-gamelan"
  | "arabesque-serambi"
  | "island-sunrise"
  | "midnight-cello";

export interface AudioPresetOption {
  id: AudioPresetId;
  label: string;
  subtitle: string;
}

export const AUDIO_PRESETS: AudioPresetOption[] = [
  {
    id: "ivory-piano",
    label: "Nocturne in Ivory",
    subtitle: "Piano & harpa klasik lembut (Old Money / Botanical)",
  },
  {
    id: "pentatonic-gamelan",
    label: "Svara Pelog Nusantara",
    subtitle: "Gamelan lembut & suling pelog (Jawa / Sunda / Bali)",
  },
  {
    id: "arabesque-serambi",
    label: "Serambi Harmoni",
    subtitle: "Petikan akustik hangat bernuansa Serambi & Melayu (Aceh / Minang)",
  },
  {
    id: "island-sunrise",
    label: "Senja Timur Nusantara",
    subtitle: "Kalimba & pad hangat pesisir timur (Bugis / Papua)",
  },
  {
    id: "midnight-cello",
    label: "Velvet Nocturne Strings",
    subtitle: "Strings malam yang dalam & romantis (Black-Tie Gala)",
  },
];

const PRESET_SCALES: Record<
  AudioPresetId,
  { chords: number[][]; oscType: OscillatorType; filterHz: number; intervalMs: number; stepDelay: number }
> = {
  "ivory-piano": {
    chords: [
      [261.63, 329.63, 392.0, 493.88, 587.33],
      [246.94, 293.66, 392.0, 493.88, 587.33],
      [220.0, 261.63, 329.63, 392.0, 493.88],
      [174.61, 261.63, 329.63, 440.0, 523.25],
    ],
    oscType: "sine",
    filterHz: 950,
    intervalMs: 3400,
    stepDelay: 0.28,
  },
  "pentatonic-gamelan": {
    // Pelog-inspired soothing intervals (C#, D, E, G#, A)
    chords: [
      [293.66, 329.63, 440.0, 554.37, 659.25],
      [277.18, 329.63, 415.3, 554.37, 659.25],
      [220.0, 293.66, 329.63, 440.0, 587.33],
      [207.65, 277.18, 329.63, 415.3, 554.37],
    ],
    oscType: "triangle",
    filterHz: 780,
    intervalMs: 3800,
    stepDelay: 0.36,
  },
  "arabesque-serambi": {
    // Warm Hijaz/Phrygian-touched acoustic pluck
    chords: [
      [220.0, 277.18, 329.63, 440.0, 523.25],
      [196.0, 246.94, 293.66, 392.0, 493.88],
      [174.61, 220.0, 277.18, 349.23, 440.0],
      [164.81, 207.65, 246.94, 329.63, 415.3],
    ],
    oscType: "triangle",
    filterHz: 880,
    intervalMs: 3500,
    stepDelay: 0.26,
  },
  "island-sunrise": {
    // Bright warm coastal pentatonic (F, G, A, C, D)
    chords: [
      [174.61, 261.63, 349.23, 440.0, 523.25],
      [196.0, 293.66, 392.0, 440.0, 587.33],
      [220.0, 261.63, 349.23, 440.0, 523.25],
      [146.83, 220.0, 293.66, 349.23, 440.0],
    ],
    oscType: "sine",
    filterHz: 1100,
    intervalMs: 3200,
    stepDelay: 0.24,
  },
  "midnight-cello": {
    // Deep, lush evening minor-major 9th strings
    chords: [
      [146.83, 220.0, 261.63, 329.63, 440.0],
      [130.81, 196.0, 246.94, 329.63, 392.0],
      [116.54, 174.61, 220.0, 293.66, 349.23],
      [110.0, 164.81, 207.65, 261.63, 329.63],
    ],
    oscType: "sine",
    filterHz: 680,
    intervalMs: 4000,
    stepDelay: 0.34,
  },
};

class AmbientWeddingAudio {
  private ctx: AudioContext | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private customUrl: string | undefined = undefined;
  private preset: AudioPresetId = "ivory-piano";
  private isPlaying = false;
  private timer: number | null = null;
  private step = 0;

  configure(preset: AudioPresetId, customUrl?: string) {
    const changed = this.preset !== preset || this.customUrl !== customUrl;
    this.preset = preset;
    this.customUrl = customUrl?.trim() || undefined;
    if (changed && this.isPlaying) {
      this.stop();
      this.start();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private playNote(
    freq: number,
    delaySec: number,
    durationSec: number,
    volume: number,
    oscType: OscillatorType,
    filterHz: number
  ) {
    const ctx = this.ctx;
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = oscType;
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(filterHz, now);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + durationSec + 0.05);
    subOsc.stop(now + durationSec + 0.05);
  }

  private scheduleArpeggio() {
    if (!this.isPlaying || !this.ctx) return;
    const cfg = PRESET_SCALES[this.preset] || PRESET_SCALES["ivory-piano"];
    const chord = cfg.chords[this.step % cfg.chords.length];
    this.step += 1;

    chord.forEach((freq, idx) => {
      this.playNote(
        freq,
        idx * cfg.stepDelay,
        3.4,
        0.032,
        cfg.oscType,
        cfg.filterHz
      );
    });

    if (this.step % 2 === 0) {
      this.playNote(
        chord[chord.length - 1] * 2,
        1.55,
        2.4,
        0.011,
        "sine",
        cfg.filterHz + 200
      );
    }
  }

  start(): boolean {
    if (typeof window === "undefined") return false;
    if (this.isPlaying) return true;

    // If a custom MP3 / audio URL is provided, play via HTMLAudioElement
    if (this.customUrl) {
      try {
        this.audioEl = new Audio(this.customUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.65;
        this.audioEl.play().catch(() => {
          // fallback if blocked or invalid audio file
        });
        this.isPlaying = true;
        return true;
      } catch {
        // fall back to ambient synth
      }
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;

    const cfg = PRESET_SCALES[this.preset] || PRESET_SCALES["ivory-piano"];
    this.isPlaying = true;
    this.scheduleArpeggio();
    this.timer = window.setInterval(() => {
      this.scheduleArpeggio();
    }, cfg.intervalMs);
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
  }

  toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  getState(): boolean {
    return this.isPlaying;
  }
}

export const weddingAudio = new AmbientWeddingAudio();
