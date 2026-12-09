export type ChantMode = "georgian" | "byzantine" | "gregorian";
export type VoiceKey = "top" | "middle" | "bass";

export interface AcousticsEngineOptions {
  audioContextCtor?: typeof AudioContext;
}

interface ActiveVoice {
  key: VoiceKey;
  osc: OscillatorNode;
  gain: GainNode;
  baseGain: number;
}

/**
 * Pure Web Audio API harmonic synthesizer for liturgical acoustics:
 * - Georgian 3-voice polyphony (Top / Middle / Bass with independent voice isolation)
 * - Byzantine Ison (sacred pedal drone + modal melody)
 * - Gregorian organum fifths
 * Includes stone-dome acoustic feedback delay and guaranteed oscillator/context cleanup.
 */
export function createAcousticsEngine(opts: AcousticsEngineOptions = {}) {
  const Ctor =
    "audioContextCtor" in opts
      ? opts.audioContextCtor
      : typeof window !== "undefined"
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        : undefined;

  let ctx: AudioContext | null = null;
  let playing = false;
  let mode: ChantMode = "georgian";
  let voices: ActiveVoice[] = [];
  let phraseTimer: ReturnType<typeof setInterval> | null = null;
  let stepIdx = 0;

  const mutes: Record<VoiceKey, boolean> = {
    top: false,
    middle: false,
    bass: false,
  };

  // Authentic modal harmonic progressions (Hz)
  const PROGRESSIONS: Record<ChantMode, Record<VoiceKey, number[]>> = {
    // Georgian 3-voice liturgical cadence (sharp 4th/5th/second resolutions typical of Gelati/Svetitskhoveli)
    georgian: {
      top: [392.0, 440.0, 392.0, 349.23, 392.0, 440.0, 392.0, 329.63],
      middle: [293.66, 329.63, 293.66, 261.63, 293.66, 329.63, 293.66, 261.63],
      bass: [196.0, 196.0, 220.0, 174.61, 196.0, 174.61, 164.81, 196.0],
    },
    // Byzantine Plagal Fourth / First Mode with steady Ison drone
    byzantine: {
      top: [329.63, 349.23, 392.0, 349.23, 329.63, 293.66, 329.63, 293.66],
      middle: [261.63, 293.66, 293.66, 261.63, 261.63, 246.94, 261.63, 261.63],
      bass: [146.83, 146.83, 146.83, 146.83, 146.83, 146.83, 146.83, 146.83],
    },
    // Latin Gregorian Dorian organum (pure octaves & fifths)
    gregorian: {
      top: [293.66, 329.63, 349.23, 329.63, 293.66, 261.63, 293.66, 293.66],
      middle: [220.0, 220.0, 261.63, 220.0, 220.0, 196.0, 220.0, 220.0],
      bass: [146.83, 164.81, 174.61, 164.81, 146.83, 130.81, 146.83, 146.83],
    },
  };

  const stopVoices = () => {
    if (phraseTimer) {
      clearInterval(phraseTimer);
      phraseTimer = null;
    }
    for (const v of voices) {
      try {
        v.osc.stop();
        v.osc.disconnect();
        v.gain.disconnect();
      } catch {
        // Ignore already-stopped oscillator errors
      }
    }
    voices = [];
    playing = false;
  };

  const applyFrequencies = (idx: number) => {
    if (!ctx) return;
    const prog = PROGRESSIONS[mode];
    const now = ctx.currentTime;
    for (const v of voices) {
      const seq = prog[v.key];
      const freq = seq[idx % seq.length];
      v.osc.frequency.setValueAtTime(freq, now);
    }
  };

  const start = (nextMode: ChantMode = mode) => {
    mode = nextMode;
    stopVoices();
    if (!Ctor) return;

    if (!ctx) {
      ctx = new Ctor();
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.24, ctx.currentTime);

    // Subtle stone-dome acoustic resonance (low-passed feedback delay)
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1150;

    const delay = ctx.createDelay();
    delay.delayTime.value = 0.22;
    const fb = ctx.createGain();
    fb.gain.value = 0.26;

    master.connect(filter);
    filter.connect(ctx.destination);
    filter.connect(delay);
    delay.connect(fb);
    fb.connect(filter);

    const voiceSpecs: Array<{ key: VoiceKey; type: OscillatorType; baseGain: number }> = [
      { key: "top", type: "triangle", baseGain: 0.34 },
      { key: "middle", type: "sine", baseGain: 0.32 },
      { key: "bass", type: "triangle", baseGain: 0.38 },
    ];

    stepIdx = 0;
    voices = voiceSpecs.map((spec) => {
      const osc = ctx!.createOscillator();
      const gain = ctx!.createGain();
      osc.type = spec.type;
      const initialFreq = PROGRESSIONS[mode][spec.key][0];
      osc.frequency.setValueAtTime(initialFreq, ctx!.currentTime);
      gain.gain.setValueAtTime(mutes[spec.key] ? 0.0001 : spec.baseGain, ctx!.currentTime);
      osc.connect(gain);
      gain.connect(master);
      osc.start();
      return { key: spec.key, osc, gain, baseGain: spec.baseGain };
    });

    playing = true;
    phraseTimer = setInterval(() => {
      stepIdx = (stepIdx + 1) % 8;
      applyFrequencies(stepIdx);
    }, 1150);
  };

  const setVoiceMuted = (key: VoiceKey, muted: boolean) => {
    mutes[key] = muted;
    if (!ctx) return;
    const target = voices.find((v) => v.key === key);
    if (target) {
      target.gain.gain.setTargetAtTime(
        muted ? 0.0001 : target.baseGain,
        ctx.currentTime,
        0.04
      );
    }
  };

  const dispose = () => {
    stopVoices();
    if (ctx) {
      try {
        void ctx.close();
      } catch {
        // ignore close errors
      }
      ctx = null;
    }
  };

  return {
    start,
    stop: stopVoices,
    dispose,
    setVoiceMuted,
    isPlaying: () => playing,
    getActiveMode: () => mode,
    getVoiceMutes: () => ({ ...mutes }),
    getStepIndex: () => stepIdx,
  };
}
