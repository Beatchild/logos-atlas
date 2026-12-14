"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  createAcousticsEngine,
  type AcousticRoom,
  type ChantMode,
  type VoiceKey,
} from "@/domain/acousticsEngine";
import { useAtlas } from "@/state/AtlasContext";

export function AcousticsStudio() {
  const { lang, theme } = useAtlas();
  const engineRef = useRef<ReturnType<typeof createAcousticsEngine> | null>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);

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

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="mb-1 font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
        {lang === "ka" ? "ერთი ლოცვა · 3 აკუსტიკური ტრადიცია" : "ONE PRAYER · 3 ACOUSTIC TRADITIONS"}
      </div>
      <h2 className="font-display text-[26px] font-semibold text-[var(--text-primary)]">
        {lang === "ka"
          ? "ლიტურგიული აკუსტიკისა და ქართული პოლიფონიის სტუდია"
          : "Liturgical Acoustics & Georgian Polyphony Studio"}
      </h2>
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
    </section>
  );
}
