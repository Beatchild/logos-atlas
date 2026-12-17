"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  createAcousticsEngine,
  type AcousticRoom,
  type ChantMode,
  type VoiceKey,
} from "@/domain/acousticsEngine";
import { useAtlas } from "@/state/AtlasContext";
import { MusicNotationEvolution } from "@/components/simple/OpticsNotationConnectionLab";
import { GeorgianPolyphonyStudio } from "./GeorgianPolyphonyStudio";

interface RealRecording {
  id: string;
  src: string;
  era: string;
  ka: { title: string; subtitle: string; credit: string };
  en: { title: string; subtitle: string; credit: string };
}

const ARCHIVAL_RECORDINGS: RealRecording[] = [
  {
    id: "gregorian",
    src: "/audio/gregorian-chant.ogg",
    era: "IX–XI სს.",
    ka: {
      title: "გრიგორიანული Kyrie XI",
      subtitle: "ერთხმიანი მონასტრული გალობა — „უფალო, შეგვიწყალენ“",
      credit: "Wikimedia Commons · Public Domain",
    },
    en: {
      title: "Gregorian Chant — Kyrie XI",
      subtitle: "Unaccompanied monastic monophony — 'Lord, have mercy'",
      credit: "Wikimedia Commons · Public Domain",
    },
  },
  {
    id: "schola",
    src: "/audio/choral-kyrie.ogg",
    era: "შუა საუკუნეები",
    ka: {
      title: "Schola Gregoriana — Kyrie Eleison",
      subtitle: "მგალობელთა გუნდის რეზონანსი ტაძრის ქვის თაღებში",
      credit: "Schola Gregoriana · CC / Public Domain",
    },
    en: {
      title: "Schola Gregoriana — Kyrie Eleison",
      subtitle: "Choral chant echoing through stone cathedral vaults",
      credit: "Schola Gregoriana · CC / Public Domain",
    },
  },
  {
    id: "palestrina",
    src: "/audio/palestrina-polyphony.ogg",
    era: "XVI ს. · რენესანსი",
    ka: {
      title: "პალესტრინა — Kyrie (მრავალხმიანობა)",
      subtitle: "როგორ იქცა იგივე ლოცვა („უფალო, შეგვიწყალენ“) რენესანსის პოლიფონიად",
      credit: "The Tudor Consort · CC-BY",
    },
    en: {
      title: "Palestrina — Kyrie (Renaissance Polyphony)",
      subtitle: "The exact same prayer woven into luminous multi-voice counterpoint",
      credit: "The Tudor Consort · CC-BY",
    },
  },
  {
    id: "bach",
    src: "/audio/bach-chorale.ogg",
    era: "XVIII ს. · ბაროკო",
    ka: {
      title: "იოჰან სებასტიან ბახი — ტაძრის ორგანი (BWV 565)",
      subtitle: "მათემატიკური არქიტექტურა და საკრალური ხმა ბაროკოს ეპოქაში",
      credit: "Wikimedia Commons · Public Domain",
    },
    en: {
      title: "J. S. Bach — Cathedral Organ (BWV 565)",
      subtitle: "Baroque musical architecture and mathematical counterpoint",
      credit: "Wikimedia Commons · Public Domain",
    },
  },
];

export function AcousticsStudio() {
  const { lang, theme } = useAtlas();
  const engineRef = useRef<ReturnType<typeof createAcousticsEngine> | null>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);

  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<ChantMode>("georgian");
  const [room, setRoom] = useState<AcousticRoom>("svetitskhoveli");
  const [mutes, setMutes] = useState<Record<VoiceKey, boolean>>({
    top: false,
    middle: false,
    bass: false,
  });

  useEffect(() => {
    const eng = createAcousticsEngine();
    engineRef.current = eng;
    return () => {
      eng.dispose();
      engineRef.current = null;
    };
  }, []);

  // Animated 3-voice harmonic oscilloscope
  useEffect(() => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 480;
      const h = canvas.clientHeight || 110;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const voices: Array<{ key: VoiceKey; color: string; freq: number; amp: number }> = [
        { key: "top", color: theme === "dark" ? "#E8BE67" : "#B8831E", freq: 0.042, amp: 20 },
        { key: "middle", color: theme === "dark" ? "#6BAEF0" : "#2460A0", freq: 0.028, amp: 16 },
        { key: "bass", color: theme === "dark" ? "#52CFC2" : "#1C7F75", freq: 0.014, amp: 22 },
      ];

      for (const v of voices) {
        const active = playing && !mutes[v.key];
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const envelope = Math.sin((x / w) * Math.PI);
          const amp = active ? v.amp * envelope : 2.5 * envelope;
          const y = h * 0.5 + Math.sin(x * v.freq + phase * (active ? 1 : 0.2)) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = v.color;
        ctx.lineWidth = active ? 2 : 1;
        ctx.globalAlpha = mutes[v.key] ? 0.16 : active ? 0.92 : 0.35;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      phase += playing ? 0.075 : 0.01;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [playing, mutes, theme]);

  const handleTogglePlay = () => {
    const eng = engineRef.current;
    if (!eng) return;
    if (playing) {
      eng.stop();
      setPlaying(false);
    } else {
      eng.start(mode);
      setPlaying(true);
    }
  };

  const handleModeChange = (nextMode: ChantMode) => {
    setMode(nextMode);
    const eng = engineRef.current;
    if (eng && playing) {
      eng.start(nextMode);
    }
  };

  const handleToggleVoice = (key: VoiceKey) => {
    const nextMuted = !mutes[key];
    setMutes((prev) => ({ ...prev, [key]: nextMuted }));
    engineRef.current?.setVoiceMuted(key, nextMuted);
  };

  const handleTrackPlay = (id: string) => {
    if (playing && engineRef.current) {
      engineRef.current.stop();
      setPlaying(false);
    }
    for (const [key, el] of Object.entries(audioRefs.current)) {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    }
    setActiveTrackId(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      {/* Real Archival Sacred Recordings — Compare "Kyrie Eleison" & Sacred Sound Across Centuries */}
      <div className="mb-7 border-b border-[var(--border-hairline)] pb-6">
        <div className="mb-1 font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "ნამდვილი საარქივო ჩანაწერები · „უფალო, შეგვიწყალენ“ საუკუნეებში"
            : "REAL ARCHIVAL RECORDINGS · 'KYRIE ELEISON' ACROSS CENTURIES"}
        </div>
        <h2 className="font-display text-[26px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "ერთი ლოცვა — 4 ეპოქის ცოცხალი ჟღერადობა"
            : "One Prayer — Four Centuries of Living Sacred Sound"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "მოუსმინე რეალურ საარქივო ჩანაწერებს და შეადარე, როგორ იცვლებოდა საკრალური მუსიკა ერთხმიანი გალობიდან პოლიფონიამდე და ბახის ორგანამდე."
            : "Listen to authentic public-domain recordings and compare how sacred sound evolved from monastic monophony to Renaissance polyphony and Bach's organ."}
        </p>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {ARCHIVAL_RECORDINGS.map((rec) => {
            const active = activeTrackId === rec.id;
            return (
              <div
                key={rec.id}
                className={`rounded-[6px] border p-4 transition ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--bg-elevated)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="text-[var(--accent-bright)]">{rec.era}</span>
                  <span className="text-[var(--text-muted)]">{rec[lang].credit}</span>
                </div>
                <h3 className="font-display mt-1 text-[17px] font-semibold text-[var(--text-primary)]">
                  {rec[lang].title}
                </h3>
                <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                  {rec[lang].subtitle}
                </p>
                <audio
                  ref={(el) => {
                    audioRefs.current[rec.id] = el;
                  }}
                  controls
                  preload="metadata"
                  src={rec.src}
                  onPlay={() => handleTrackPlay(rec.id)}
                  onPause={() => setActiveTrackId((cur) => (cur === rec.id ? null : cur))}
                  className="mt-3 h-9 w-full"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="mb-1 font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
        {lang === "ka" ? "ინტერაქტიული 3-ხმიანი სინთეზატორი · ქვის აკუსტიკა" : "INTERACTIVE 3-VOICE MIXER · STONE ACOUSTICS"}
      </div>
      <h3 className="font-display text-[22px] font-semibold text-[var(--text-primary)]">
        {lang === "ka"
          ? "ქართული პოლიფონიის 3-ხმიანი დამშლელი და გუმბათის რეზონანსი"
          : "Georgian 3-Voice Polyphony Isolator & Dome Resonance"}
      </h3>
      <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
        {lang === "ka"
          ? "მოუსმინე და ცალ-ცალკე გამორთე პირველი, მეორე და ბანი ხმები — შეადარე ქართული სამხმიანობა ბიზანტიურ იზონსა და ლათინურ გრიგორიანულ წყობას."
          : "Synthesized in real time via Web Audio API with stone-dome resonance. Isolate Top, Middle, and Bass voices across Georgian polyphony, Byzantine Ison, and Gregorian chant."}
      </p>

      {/* Tradition Selector + Play Button */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {(
          [
            ["georgian", lang === "ka" ? "ქართული პოლიფონია" : "Georgian 3-Voice"],
            ["byzantine", lang === "ka" ? "ბიზანტიური იზონი" : "Byzantine Ison"],
            ["gregorian", lang === "ka" ? "გრიგორიანული ქორალი" : "Gregorian Organum"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => handleModeChange(m)}
            className={[
              "rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition",
              mode === m
                ? "border-[var(--chrome-active-bg)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
            ].join(" ")}
          >
            {label}
          </button>
        ))}

        <button
          type="button"
          onClick={handleTogglePlay}
          className="ml-auto inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-1.5 text-[12.5px] font-semibold text-[var(--accent-bright)] transition hover:opacity-90"
        >
          <span>{playing ? "❚❚" : "▶"}</span>
          <span>
            {playing
              ? lang === "ka"
                ? "გაჩერება"
                : "Stop Sound"
              : lang === "ka"
                ? "ჩართე აკუსტიკა"
                : "Play Acoustics"}
          </span>
        </button>
      </div>

      {/* Stone-Space Acoustic Reverb Selector (#46) */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="font-mono-num mr-1 text-[10.5px] text-[var(--text-muted)] uppercase">
          {lang === "ka" ? "ქვის აკუსტიკა:" : "Stone Space:"}
        </span>
        {(
          [
            ["svetitskhoveli", lang === "ka" ? "სვეტიცხოვლის გუმბათი" : "Svetitskhoveli Dome"],
            ["hagia-sophia", lang === "ka" ? "აია-სოფია" : "Hagia Sophia"],
            ["catacomb", lang === "ka" ? "დავითგარეჯის ქვაბული" : "Cave / Catacomb"],
          ] as const
        ).map(([rKey, rLabel]) => (
          <button
            key={rKey}
            type="button"
            onClick={() => {
              setRoom(rKey);
              engineRef.current?.setRoom(rKey);
            }}
            className={[
              "rounded-full border px-2.5 py-1 font-mono-num text-[11px] transition",
              room === rKey
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]",
            ].join(" ")}
          >
            {rLabel}
          </button>
        ))}
      </div>

      {/* Live 3-Voice Waveform Canvas */}
      <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2">
        <canvas ref={waveCanvasRef} className="h-[110px] w-full" />
      </div>

      {/* Independent 3-Voice Polyphony Mixer */}
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {(
          [
            ["top", lang === "ka" ? "I ხმა · კრიმანჭული / თქმული" : "Top Voice · Melody", "var(--era-ot)"],
            ["middle", lang === "ka" ? "II ხმა · მოძახილი" : "Middle Voice · Modzakhili", "var(--era-patristic)"],
            ["bass", lang === "ka" ? "III ხმა · ბანი / იზონი" : "Bass Voice · Bani / Ison", "var(--era-antiquity)"],
          ] as const
        ).map(([key, label, color]) => {
          const muted = mutes[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleToggleVoice(key)}
              className={[
                "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-[12px] transition",
                muted
                  ? "border-[var(--border-hairline)] bg-[var(--bg-canvas)] opacity-45"
                  : "border-[var(--border-hover)] bg-[var(--bg-elevated)] text-[var(--text-primary)]",
              ].join(" ")}
            >
              <span className="flex items-center gap-2 font-medium">
                <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                {label}
              </span>
              <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                {muted ? (lang === "ka" ? "ჩუმი" : "MUTED") : lang === "ka" ? "აქტიური" : "ON"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Georgian 3-School Liturgical Chant Architecture */}
      <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "ქართული საეკლესიო გალობის 3 ისტორიული სკოლა (UNESCO)" : "3 HISTORIC SCHOOLS OF GEORGIAN LITURGICAL CHANT (UNESCO)"}
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {[
            {
              ka: { name: "სვეტიცხოვლის (ქართლ-კახური) სკოლა", desc: "მშვიდი, საზეიმო და დარბაისლური სამხმიანობა — პირველი, მოძახილი და ბანი ერთიან დროით სუნთქვაში." },
              en: { name: "Svetitskhoveli (Kartli-Kakheti) School", desc: "Solemn, luminous three-voice chant balancing melody, middle voice (modzakhili), and resonant bass (bani)." },
            },
            {
              ka: { name: "გელათის აკადემიური სკოლა", desc: "XII საუკუნის გელათის ტრადიცია — მდიდარი ჰარმონიული გადასვლებითა და ნევმირებული ხელნაწერებით." },
              en: { name: "Gelati Academy School", desc: "12th-century monastic tradition preserved in neumatic manuscripts with rich harmonic movement." },
            },
            {
              ka: { name: "შემოქმედის (გურიის) სკოლა", desc: "უნიკალური კონტრაპუნქტული ოსტატობა — სამივე ხმა თანაბარი სულიერი და მუსიკალური თავისუფლებით მოძრაობს." },
              en: { name: "Shemokmedi (Guria) School", desc: "Extraordinary contrapuntal mastery where all three voices move with equal melodic freedom." },
            },
          ].map((sc, idx) => (
            <div key={idx} className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
              <div className="font-display text-[16px] font-semibold text-[var(--text-primary)]">{sc[lang].name}</div>
              <p className="mt-1 text-[12px] leading-[1.6] text-[var(--text-secondary)]">{sc[lang].desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <GeorgianPolyphonyStudio />
      </div>

      <MusicNotationEvolution />
    </section>
  );
}
