"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface PolyphonyChord {
  topHz: number;
  midHz: number;
  bassHz: number;
  label: string;
}

interface GeorgianChantPreset {
  id: string;
  ka: { title: string; school: string; note: string };
  en: { title: string; school: string; note: string };
  chords: PolyphonyChord[];
}

export const GEORGIAN_CHANT_PRESETS: GeorgianChantPreset[] = [
  {
    id: "shen-khar-venakhi",
    ka: {
      title: "„შენ ხარ ვენახი“ — ჰარმონიული მოტივი",
      school: "გელათის სკოლა · XII ს.",
      note: "კლასიკური ქართული 1–4–5 და 1–5–8 თანხმოვანება — სამი დამოუკიდებელი ხმის შერწყმა.",
    },
    en: {
      title: "'Shen Khar Venakhi' — Harmonic Cadence",
      school: "Gelati School · 12th c.",
      note: "Classical Georgian 1–4–5 and 1–5–8 consonance—three independent voices converging cleanly.",
    },
    chords: [
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D (1–5–8)" },
      { bassHz: 164.81, midHz: 220.0, topHz: 329.63, label: "E–A–E (1–4–8)" },
      { bassHz: 146.83, midHz: 196.0, topHz: 293.66, label: "D–G–D (1–4–8)" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C (1–5–8)" },
    ],
  },
  {
    id: "tsmidao-ghmerto",
    ka: {
      title: "„წმიდაო ღმერთო“ — სვეტიცხოვლის წყობა",
      school: "სვეტიცხოვლის (ქართლ-კახური) სკოლა",
      note: "მშვიდი, გაშლილი ბანი და მაღალი პირველი ხმის დიალოგი — ტაძრის თაღოვანი რეზონანსისთვის.",
    },
    en: {
      title: "'Tsmidao Ghmerto' — Svetitskhoveli Mode",
      school: "Svetitskhoveli (East Georgian) School",
      note: "Grounded pedal bass supporting an expressive upper melody shaped for stone-dome resonance.",
    },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 293.66, label: "C–G–D" },
      { bassHz: 130.81, midHz: 220.0, topHz: 329.63, label: "C–A–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 329.63, label: "D–A–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D (კადენცია)" },
    ],
  },
  {
    id: "aliluia-shemokmedi",
    ka: {
      title: "„ალილუია“ — შემოქმედის პოლიფონია",
      school: "შემოქმედის (გურიის) სკოლა",
      note: "დასავლეთ საქართველოს მოძრავი, მკვეთრი კონტრაპუნქტი და ენერგიული 5–8 დაბოლოება.",
    },
    en: {
      title: "'Aliluia' — Shemokmedi Polyphony",
      school: "Shemokmedi (West Georgian) School",
      note: "Agile West Georgian counterpoint resolving into luminous open fifths and octaves.",
    },
    chords: [
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 174.61, midHz: 261.63, topHz: 349.23, label: "F–C–F" },
      { bassHz: 146.83, midHz: 246.94, topHz: 329.63, label: "D–B–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
    ],
  },
  {
    id: "qriste-aghsdga",
    ka: {
      title: "„ქრისტე აღსდგა“ — სააღდგომო ტროპარი",
      school: "გელათისა და სვეტიცხოვლის ტრადიცია",
      note: "სადღესასწაულო აღმავალი ჰარმონია, რომელიც სიხარულის ღია კვინტასა და ოქტავაში იხსნება.",
    },
    en: {
      title: "'Qriste Aghsdga' — Paschal Troparion",
      school: "Gelati & Svetitskhoveli Tradition",
      note: "Radiant ascending Paschal harmony resolving into triumphant open fifths and octaves.",
    },
    chords: [
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 174.61, midHz: 261.63, topHz: 349.23, label: "F–C–F" },
      { bassHz: 196.0, midHz: 293.66, topHz: 392.0, label: "G–D–G (ზეიმი)" },
    ],
  },
  {
    id: "mravalzhamier-gelati",
    ka: {
      title: "„მრავალჟამიერ“ — საეკლესიო კურთხევა",
      school: "ქართლ-კახური საეკლესიო სკოლა",
      note: "მრავალსაუკუნოვანი კურთხევის საგალობელი, სადაც ბანი უძრავ ფუნდამენტს ქმნის ზედა ორი ხმისთვის.",
    },
    en: {
      title: "'Mravalzhamier' — Liturgical Blessing",
      school: "East Georgian Ecclesiastical School",
      note: "Centuries-old liturgical blessing where a steady pedal bass anchors two soaring upper voices.",
    },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 130.81, midHz: 220.0, topHz: 293.66, label: "C–A–D" },
      { bassHz: 146.83, midHz: 220.0, topHz: 329.63, label: "D–A–E" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C (კურთხევა)" },
    ],
  },
  {
    id: "ghirs-ars-martvili",
    ka: {
      title: "„ღირს არს ჭეშმარიტად“ — მარტვილის კილო",
      school: "მარტვილის (დასავლეთ საქართველოს) სკოლა",
      note: "სამი ხმის რბილი გადახლართვა და მჭვრეტელობითი სიმშვიდე ღვთისმშობლის სადიდებელში.",
    },
    en: {
      title: "'Ghirs Ars' — Martvili Chant Mode",
      school: "Martvili (West Georgian) School",
      note: "Gentle braiding of three contemplative voices in the ancient hymn to the Theotokos.",
    },
    chords: [
      { bassHz: 146.83, midHz: 196.0, topHz: 293.66, label: "D–G–D" },
      { bassHz: 164.81, midHz: 220.0, topHz: 329.63, label: "E–A–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
    ],
  },
];

/**
 * Interactive Web Audio 3-Voice Georgian Polyphony Studio with Live Oscilloscope.
 * Synthesizes warm choral voices (I: Tqma, II: Modzakhili, III: Bani) with real-time
 * mute/unmute controls and live AnalyserNode waveform rendering.
 */
export function GeorgianPolyphonyStudio() {
  const { lang } = useAtlas();
  const [presetId, setPresetId] = useState<string>(GEORGIAN_CHANT_PRESETS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [voices, setVoices] = useState({ top: true, mid: true, bass: true });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const oscRef = useRef<{
    top: OscillatorNode;
    mid: OscillatorNode;
    bass: OscillatorNode;
  } | null>(null);
  const gainRef = useRef<{
    top: GainNode;
    mid: GainNode;
    bass: GainNode;
    master: GainNode;
  } | null>(null);

  const preset =
    GEORGIAN_CHANT_PRESETS.find((p) => p.id === presetId) ?? GEORGIAN_CHANT_PRESETS[0];
  const currentChord = preset.chords[stepIdx % preset.chords.length];

  const stopAudio = () => {
    setIsPlaying(false);
    if (gainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      gainRef.current.master.gain.setTargetAtTime(0.0001, now, 0.04);
    }
    window.setTimeout(() => {
      try {
        oscRef.current?.top.stop();
        oscRef.current?.mid.stop();
        oscRef.current?.bass.stop();
        audioCtxRef.current?.close();
      } catch {
        // already stopped
      }
      oscRef.current = null;
      gainRef.current = null;
      analyserRef.current = null;
      audioCtxRef.current = null;
    }, 120);
  };

  const startAudio = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1150;
    filter.Q.value = 0.8;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.setTargetAtTime(0.22, ctx.currentTime, 0.08);

    const makeVoice = (hz: number, type: OscillatorType, enabled: boolean, level: number) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(hz, ctx.currentTime);
      const g = ctx.createGain();
      g.gain.setValueAtTime(enabled ? level : 0.0001, ctx.currentTime);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return { osc, g };
    };

    const top = makeVoice(currentChord.topHz, "triangle", voices.top, 0.34);
    const mid = makeVoice(currentChord.midHz, "triangle", voices.mid, 0.32);
    const bass = makeVoice(currentChord.bassHz, "sine", voices.bass, 0.45);

    filter.connect(master);
    master.connect(analyser);
    analyser.connect(ctx.destination);

    audioCtxRef.current = ctx;
    analyserRef.current = analyser;
    oscRef.current = { top: top.osc, mid: mid.osc, bass: bass.osc };
    gainRef.current = { top: top.g, mid: mid.g, bass: bass.g, master };
    setIsPlaying(true);
  };

  // Update chord frequencies smoothly when step or preset changes
  useEffect(() => {
    if (!isPlaying || !oscRef.current || !audioCtxRef.current) return;
    const now = audioCtxRef.current.currentTime;
    oscRef.current.top.frequency.setTargetAtTime(currentChord.topHz, now, 0.08);
    oscRef.current.mid.frequency.setTargetAtTime(currentChord.midHz, now, 0.08);
    oscRef.current.bass.frequency.setTargetAtTime(currentChord.bassHz, now, 0.08);
  }, [currentChord, isPlaying]);

  // Update voice mute/unmute gains smoothly in real time
  useEffect(() => {
    if (!isPlaying || !gainRef.current || !audioCtxRef.current) return;
    const now = audioCtxRef.current.currentTime;
    gainRef.current.top.gain.setTargetAtTime(voices.top ? 0.34 : 0.0001, now, 0.04);
    gainRef.current.mid.gain.setTargetAtTime(voices.mid ? 0.32 : 0.0001, now, 0.04);
    gainRef.current.bass.gain.setTargetAtTime(voices.bass ? 0.45 : 0.0001, now, 0.04);
  }, [voices, isPlaying]);

  // Advance chord progression gently while playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % preset.chords.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, preset.chords.length]);

  // Live oscilloscope canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    let rafId = 0;
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      // Subtle center reference line
      ctx2d.strokeStyle = "rgba(255,255,255,0.08)";
      ctx2d.lineWidth = 1;
      ctx2d.beginPath();
      ctx2d.moveTo(0, h / 2);
      ctx2d.lineTo(w, h / 2);
      ctx2d.stroke();

      if (isPlaying && analyserRef.current) {
        const bufLen = analyserRef.current.fftSize;
        const data = new Uint8Array(bufLen);
        analyserRef.current.getByteTimeDomainData(data);

        ctx2d.strokeStyle = "#E5A95C";
        ctx2d.lineWidth = 2;
        ctx2d.beginPath();
        const slice = w / bufLen;
        for (let i = 0; i < bufLen; i++) {
          const v = data[i] / 128.0;
          const y = (v * h) / 2;
          if (i === 0) ctx2d.moveTo(0, y);
          else ctx2d.lineTo(i * slice, y);
        }
        ctx2d.stroke();
        rafId = window.requestAnimationFrame(draw);
      } else {
        // Static resting sine hint
        ctx2d.strokeStyle = "rgba(229, 169, 92, 0.35)";
        ctx2d.lineWidth = 1.5;
        ctx2d.beginPath();
        for (let x = 0; x < w; x++) {
          const y = h / 2 + Math.sin((x / w) * Math.PI * 6) * 8;
          if (x === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
      }
    };

    draw();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      try {
        oscRef.current?.top.stop();
        oscRef.current?.mid.stop();
        oscRef.current?.bass.stop();
        audioCtxRef.current?.close();
      } catch {
        // ignore
      }
    };
  }, []);

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? "Web Audio 3-ხმიანი სტუდია · ცოცხალი ოსცილოსკოპი"
              : "Web Audio 3-Voice Studio · Live Oscilloscope"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka"
              ? "ქართული 3-ხმიანი გალობის ცოცხალი სინთეზატორი"
              : "Live 3-Voice Georgian Polyphony Synthesizer"}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            {preset[lang].school} — {preset[lang].note}
          </p>
        </div>

        <button
          type="button"
          onClick={() => (isPlaying ? stopAudio() : startAudio())}
          className="tactile-press shrink-0 self-start cursor-pointer rounded-[6px] border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 text-[12.5px] font-semibold text-[var(--text-primary)] md:self-auto"
        >
          {isPlaying
            ? lang === "ka"
              ? "■ გაჩერება"
              : "■ Stop"
            : lang === "ka"
              ? "▶ მოუსმინე 3 ხმას"
              : "▶ Play 3 Voices"}
        </button>
      </div>

      {/* 3 School Presets */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {GEORGIAN_CHANT_PRESETS.map((p) => {
          const active = p.id === preset.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetId(p.id);
                setStepIdx(0);
              }}
              className={`tactile-press cursor-pointer rounded-[5px] border px-3 py-1.5 text-[11.5px] ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]"
              }`}
            >
              {p[lang].title}
            </button>
          );
        })}
      </div>

      {/* Live Waveform Oscilloscope */}
      <div className="mt-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
        <div className="mb-1.5 flex items-center justify-between font-mono-num text-[10px]">
          <span className="text-[var(--accent-bright)]">
            {isPlaying ? `LIVE · ${currentChord.label}` : currentChord.label}
          </span>
          <span className="text-[var(--text-muted)]">
            {stepIdx + 1} / {preset.chords.length}
          </span>
        </div>
        <canvas
          ref={canvasRef}
          width={680}
          height={86}
          className="h-[86px] w-full rounded-[4px]"
        />
      </div>

      {/* 3 Independent Voice Toggles */}
      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
        {(
          [
            {
              key: "top",
              ka: "I ხმა — თქმა (მელოდია)",
              en: "Voice I — Tqma (Top)",
              hz: currentChord.topHz,
            },
            {
              key: "mid",
              ka: "II ხმა — მოძახილი",
              en: "Voice II — Modzakhili (Mid)",
              hz: currentChord.midHz,
            },
            {
              key: "bass",
              ka: "III ხმა — ბანი (საყრდენი)",
              en: "Voice III — Bani (Bass)",
              hz: currentChord.bassHz,
            },
          ] as const
        ).map((v) => {
          const on = voices[v.key];
          return (
            <button
              key={v.key}
              type="button"
              onClick={() => setVoices((prev) => ({ ...prev, [v.key]: !prev[v.key] }))}
              className={`tactile-press flex cursor-pointer items-center justify-between rounded-[6px] border px-3.5 py-2.5 text-left ${
                on
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
              }`}
            >
              <div>
                <div className="text-[12.5px] font-semibold">{v[lang]}</div>
                <div className="font-mono-num text-[10px] text-[var(--text-muted)]">
                  {Math.round(v.hz)} Hz
                </div>
              </div>
              <span className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                {on ? "ON" : "MUTE"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
