"use client";

import React, { useEffect, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  LITURGICAL_YEAR_COMPASS,
  TEN_BIBLICAL_DIALOGUES,
} from "@/data/knowledge/dialogues-and-year-compass";

/** 1. Animated Liturgical Year Compass SVG — for ChristianTraditionSection -> feasts */
export function LiturgicalYearCompassSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [selectedIdx, setSelectedIdx] = useState<number>(3); // Default April / Pascha for SSR
  const [todayMonth, setTodayMonth] = useState<number | null>(null);

  useEffect(() => {
    const m = new Date().getMonth();
    setTodayMonth(m);
    setSelectedIdx(m);
  }, []);

  const current = LITURGICAL_YEAR_COMPASS[selectedIdx] ?? LITURGICAL_YEAR_COMPASS[0];
  const loc = current[lang];

  // Hand angle in degrees (month 0 = 12 o'clock / -90 deg)
  const handAngle = selectedIdx * 30;

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-3.5">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "წლის ცოცხალი წრეწირი · 12 თვე და დღესასწაული"
            : "Living Circle of the Year · 12 Monthly Anchors"}
        </div>
        <h3 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka" ? "ლიტურგიკული წლის კომპასი" : "The Liturgical Year Compass"}
        </h3>
      </div>

      <div className="grid items-center gap-6 md:grid-cols-[0.9fr_1.1fr]">
        {/* Circular Architectural SVG Compass */}
        <div className="mx-auto w-full max-w-[300px]">
          <svg
            viewBox="0 0 280 280"
            className="h-auto w-full"
            role="img"
            aria-label={lang === "ka" ? "ლიტურგიკული წლის კომპასი" : "Liturgical Year Compass"}
          >
            {/* Outer & inner hairline rings */}
            <circle cx="140" cy="140" r="112" fill="var(--bg-canvas)" stroke="var(--border-hairline)" strokeWidth="1.5" />
            <circle cx="140" cy="140" r="76" fill="none" stroke="var(--border-hairline)" strokeDasharray="2 4" />

            {/* Rotating brass compass needle */}
            <g
              style={{
                transformOrigin: "140px 140px",
                transform: `rotate(${handAngle}deg)`,
                transition: "transform 340ms var(--ease)",
              }}
            >
              <line x1="140" y1="140" x2="140" y2="42" stroke="var(--accent)" strokeWidth="1.8" />
              <circle cx="140" cy="140" r="4.5" fill="var(--accent)" />
            </g>

            {/* 12 Monthly Nodes */}
            {LITURGICAL_YEAR_COMPASS.map((node, idx) => {
              const rad = ((idx * 30 - 90) * Math.PI) / 180;
              const cx = 140 + Math.cos(rad) * 100;
              const cy = 140 + Math.sin(rad) * 100;
              const lx = 140 + Math.cos(rad) * 124;
              const ly = 140 + Math.sin(rad) * 124;
              const isSelected = idx === selectedIdx;
              const isToday = todayMonth === idx;

              return (
                <g
                  key={node.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedIdx(idx)}
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="12"
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                      strokeWidth="1"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 6.5 : isToday ? 5.5 : 4.5}
                    fill={node.colorHex}
                    stroke={isSelected ? "var(--accent-bright)" : "var(--border-hover)"}
                    strokeWidth={isSelected ? "1.8" : "1"}
                  />
                  <text
                    x={lx}
                    y={ly + 3}
                    textAnchor="middle"
                    fill={isSelected ? "var(--accent-bright)" : "var(--text-muted)"}
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    fontWeight={isSelected ? "600" : "400"}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </text>
                </g>
              );
            })}

            {/* Center label */}
            <text
              x="140"
              y="164"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
              fontFamily="var(--font-mono)"
            >
              365 · {lang === "ka" ? "წელი" : "DAYS"}
            </text>
          </svg>
        </div>

        {/* Selected Month Detail Card */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1">
            {LITURGICAL_YEAR_COMPASS.map((node, idx) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`tactile-press cursor-pointer rounded-[4px] border px-2 py-1 font-mono-num text-[10.5px] ${
                  idx === selectedIdx
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
                {todayMonth === idx ? " •" : ""}
              </button>
            ))}
          </div>

          <article
            key={current.id}
            className="editorial-enter rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-num text-[10.5px]">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full border border-[var(--border-hover)]"
                  style={{ backgroundColor: current.colorHex }}
                />
                <span className="font-semibold text-[var(--accent-bright)]">{current.dateLabel}</span>
                <span className="text-[var(--text-muted)]">· {loc.season}</span>
                {todayMonth === selectedIdx && (
                  <span className="rounded-[4px] border border-[var(--accent)] px-1.5 py-0.5 text-[9.5px] font-semibold text-[var(--accent-bright)]">
                    {lang === "ka" ? "მიმდინარე თვე" : "THIS MONTH"}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(current.relatedNodeId);
                }}
                className="tactile-press cursor-pointer font-mono-num text-[10.5px] text-[var(--accent-bright)] hover:underline"
              >
                {lang === "ka" ? "ატლასში →" : "Atlas →"}
              </button>
            </div>

            <h4 className="font-display mt-2 text-[20px] font-semibold text-[var(--text-primary)]">
              {loc.name}
            </h4>
            <p className="mt-2 border-l-2 border-[var(--accent)] pl-3 text-[13.5px] leading-[1.66] text-[var(--text-primary)]">
              {loc.meaning}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 2. Ten Great Dialogues of Scripture — Interactive Turn-by-Turn Reader — for ReadingPrismView */
export function TenBiblicalDialoguesSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [selectedId, setSelectedId] = useState<string>(TEN_BIBLICAL_DIALOGUES[0].id);
  const current =
    TEN_BIBLICAL_DIALOGUES.find((d) => d.id === selectedId) ?? TEN_BIBLICAL_DIALOGUES[0];
  const loc = current[lang];

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ცოცხალი საუბრები · ბიბლიის 10 დიდი დიალოგი"
            : "Living Encounters · 10 Great Dialogues of Scripture"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "10 დიალოგი, რომლებმაც ადამიანის აზროვნება შეცვალა"
            : "10 Biblical Conversations That Reshaped Human Thought"}
        </h2>
      </div>

      {/* 10 Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {TEN_BIBLICAL_DIALOGUES.map((d) => {
          const active = d.id === current.id;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedId(d.id)}
              className={`tactile-press cursor-pointer rounded-[6px] border px-2.5 py-1.5 text-[11.5px] ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="font-mono-num mr-1 text-[10px] text-[var(--accent-bright)]">
                {d.number}
              </span>
              {d[lang].title.split(" — ")[0]}
            </button>
          );
        })}
      </div>

      {/* Turn-by-Turn Dialogue Stage */}
      <article
        key={current.id}
        className="editorial-enter rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <div>
            <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
              {current.number} / 10 · {current.ref}
            </div>
            <h3 className="font-display mt-1 text-[20px] font-semibold text-[var(--text-primary)]">
              {loc.title}
            </h3>
            <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">{loc.setting}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setLens("atlas");
              selectNode(current.relatedNodeId);
            }}
            className="tactile-press cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
          >
            {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
          </button>
        </div>

        {/* Dramatic Script Turns */}
        <div className="mt-4 space-y-3">
          {current.turns.map((turn, idx) => (
            <div
              key={`${current.id}-turn-${idx}`}
              className={`rounded-[6px] border p-4 ${
                idx === 0
                  ? "border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                  : "border-[var(--accent)]/40 bg-[var(--bg-elevated)]/70"
              }`}
            >
              <div className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                {lang === "ka" ? turn.speakerKa : turn.speakerEn}
              </div>
              <p className="font-serif-ed mt-1.5 text-[15px] leading-[1.68] text-[var(--text-primary)]">
                {lang === "ka" ? turn.lineKa : turn.lineEn}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 border-l-2 border-[var(--accent)] pl-3.5 text-[13.5px] leading-[1.65] text-[var(--text-primary)]">
          <strong className="font-medium text-[var(--text-primary)]">
            {lang === "ka" ? "მთავარი აზრი: " : "Key Takeaway: "}
          </strong>
          {loc.takeaway}
        </p>
      </article>
    </section>
  );
}
