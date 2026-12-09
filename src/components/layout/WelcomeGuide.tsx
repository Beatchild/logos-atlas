"use client";

import React, { useEffect, useState } from "react";
import { polarToXY } from "@/domain/circosLayout";
import { trackEvent } from "@/lib/analytics";
import { useAtlas } from "@/state/AtlasContext";

const COVER_ARCS = [
  {
    a: 24,
    b: 246,
    ka: "დაბადება 1:1 — იოანე 1:1 — იოანე პეტრიწი (გელათი)",
    en: "Genesis 1:1 — John 1:1 — Ioane Petritsi (Gelati)",
  },
  {
    a: 62,
    b: 318,
    ka: "იობის წიგნი — ბლეზ პასკალი — ფ. დოსტოევსკი",
    en: "Book of Job — Blaise Pascal — F. Dostoevsky",
  },
  {
    a: 118,
    b: 222,
    ka: "პლატონი — კაპადოკიელი მამები — არსენ იყალთოელი",
    en: "Plato — Cappadocian Fathers — Arsen of Ikalto",
  },
];

// Deterministic fine-engraving chord geometry for the 2-ink cover plate
const ENGRAVED_CHORDS: Array<[number, number]> = [
  [12, 168], [24, 246], [38, 194], [52, 278], [62, 318],
  [78, 212], [96, 294], [118, 222], [134, 336], [152, 260],
  [184, 308], [206, 344], [28, 138], [88, 182], [144, 236],
  [44, 310], [108, 268], [164, 326],
];

const CX = 280;
const CY = 280;
const R = 212;

function chordPath(degA: number, degB: number): string {
  const p1 = polarToXY(CX, CY, R, degA);
  const p2 = polarToXY(CX, CY, R, degB);
  const mx = (p1.x + p2.x) * 0.5;
  const my = (p1.y + p2.y) * 0.5;
  const ctrlX = CX + (mx - CX) * 0.18;
  const ctrlY = CY + (my - CY) * 0.18;
  return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
}

export function WelcomeGuide() {
  const { lang, toggleLang, guideOpen, setGuideOpen, startTour, clearShortestPath } = useAtlas();
  const [arcIdx, setArcIdx] = useState(0);

  useEffect(() => {
    if (!guideOpen) return;
    const id = setInterval(() => {
      setArcIdx((prev) => (prev + 1) % COVER_ARCS.length);
    }, 4200);
    return () => clearInterval(id);
  }, [guideOpen]);

  if (!guideOpen) return null;

  const activeArc = COVER_ARCS[arcIdx];
  const pStart = polarToXY(CX, CY, R, activeArc.a);
  const pEnd = polarToXY(CX, CY, R, activeArc.b);

  const handleEnter = (method: "primary_cta" | "plate_click" | "esc" = "primary_cta") => {
    trackEvent("cover_enter", { method });
    clearShortestPath();
    setGuideOpen(false);
  };

  const handleStartTour = () => {
    trackEvent("cover_enter", { method: "tour" });
    startTour();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-canvas)] text-[var(--text-primary)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-title"
    >
      {/* Quiet Exhibition Cover Top Margin (Zero navbar clutter) */}
      <header className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-7 pt-7 md:px-14 md:pt-9">
        <span className="font-display text-[17px] font-semibold tracking-[0.04em] text-[var(--text-primary)]">
          Logos Atlas
        </span>
        <button
          type="button"
          onClick={toggleLang}
          className="cursor-pointer text-[13px] text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
        >
          {lang === "ka" ? "English" : "ქართული"}
        </button>
      </header>

      {/* Main Asymmetric Art-Book Cover Spread (40%+ open paper breathing room) */}
      <div className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-10 px-7 py-10 md:px-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        {/* Left: Pure Typography + ONE Singular Action */}
        <div className="max-w-[600px]">
          <h1
            id="cover-title"
            className="font-display text-[44px] leading-[1.08] font-medium text-[var(--text-primary)] sm:text-[58px] lg:text-[68px]"
          >
            {lang === "ka" ? (
              <>
                სამი ათას ხუთასი
                <br />
                წლის ცოცხალი ატლასი
              </>
            ) : (
              <>
                A Living Atlas of
                <br />
                3,500 Years
              </>
            )}
          </h1>

          <p className="mt-7 max-w-[46ch] text-[16.5px] leading-[1.7] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "ძველი და ახალი აღთქმა, ანტიკური ფილოსოფია, წმინდა მამები და ქართული სკოლა — ერთ უწყვეტ წრიულ რუკაზე."
              : "Scripture, Greek philosophy, the Church Fathers, and the Georgian academies — mapped on one unbroken circle."}
          </p>

          {/* ONE Primary Button + ONE Quiet Text Link */}
          <div className="mt-10 flex flex-wrap items-center gap-7">
            <button
              type="button"
              onClick={() => handleEnter("primary_cta")}
              className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-[4px] bg-[var(--chrome-active-bg)] px-8 text-[14px] font-medium text-[var(--chrome-active-ink)] hover:opacity-88"
            >
              {lang === "ka" ? "შედი ატლასში" : "Enter the Atlas"}
            </button>

            <button
              type="button"
              onClick={handleStartTour}
              className="cursor-pointer border-b border-[var(--border-hover)] pb-0.5 text-[14px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {lang === "ka" ? "ან გაიარე 1-წუთიანი ტური" : "or take the 1-minute tour"}
            </button>
          </div>
        </div>

        {/* Right: Pure 2-Ink Copperplate Astrolabe Plate (Charcoal + Single Cinnabar Arc) */}
        <div
          onClick={() => handleEnter("plate_click")}
          className="group mx-auto flex w-full max-w-[540px] cursor-pointer flex-col items-center"
        >
          <svg
            viewBox="0 0 560 560"
            className="h-auto w-full select-none"
            role="img"
            aria-label={lang === "ka" ? "ატლასის წრიული გრავიურა" : "Circular atlas engraving"}
          >
            {/* Outer & Inner Engraved Copperplate Rings */}
            <circle cx={CX} cy={CY} r={R + 22} fill="none" stroke="var(--text-primary)" strokeOpacity="0.14" strokeWidth="0.75" />
            <circle cx={CX} cy={CY} r={R + 12} fill="none" stroke="var(--text-primary)" strokeOpacity="0.22" strokeWidth="0.9" />
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--text-primary)" strokeOpacity="0.34" strokeWidth="1" />
            <circle cx={CX} cy={CY} r={104} fill="none" stroke="var(--text-primary)" strokeOpacity="0.12" strokeWidth="0.75" strokeDasharray="2 5" />

            {/* 77-Book Subtle Perimeter Ticks */}
            <g stroke="var(--text-primary)" strokeOpacity="0.28">
              {Array.from({ length: 77 }).map((_, i) => {
                const deg = (i / 77) * 360;
                const major = i % 11 === 0;
                const p1 = polarToXY(CX, CY, R + 12, deg);
                const p2 = polarToXY(CX, CY, major ? R + 22 : R + 17, deg);
                return (
                  <line
                    key={i}
                    x1={p1.x.toFixed(1)}
                    y1={p1.y.toFixed(1)}
                    x2={p2.x.toFixed(1)}
                    y2={p2.y.toFixed(1)}
                    strokeWidth={major ? "1.1" : "0.6"}
                  />
                );
              })}
            </g>

            {/* Delicate Monochrome Charcoal Chords */}
            <g fill="none" stroke="var(--text-primary)" strokeOpacity="0.18" strokeWidth="1">
              {ENGRAVED_CHORDS.map(([a, b], i) => (
                <path key={i} d={chordPath(a, b)} />
              ))}
            </g>

            {/* Singular Living Georgian Cinnabar Arc */}
            <path
              d={chordPath(activeArc.a, activeArc.b)}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.4"
              className="transition-all duration-500"
            />
            <circle cx={pStart.x} cy={pStart.y} r="4.5" fill="var(--accent)" />
            <circle cx={pEnd.x} cy={pEnd.y} r="4.5" fill="var(--accent)" />

            {/* Quiet Engraved Center Mark */}
            <text
              x={CX}
              y={CY + 5}
              textAnchor="middle"
              fill="var(--text-primary)"
              fillOpacity="0.45"
              fontFamily="var(--font-display)"
              fontSize="16"
              letterSpacing="2"
            >
              1400 BC — 2026
            </text>
          </svg>

          {/* Single Quiet Caption Beneath the Engraving */}
          <p className="mt-1 text-center text-[13px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)]">
            {activeArc[lang]}
          </p>
        </div>
      </div>

      {/* Minimal Bottom Hairline Colophon (Provenance + Quiet ESC) */}
      <footer className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-2 px-7 pb-6 text-[12px] text-[var(--text-muted)] md:px-14">
        <span>
          {lang === "ka"
            ? "338,733 ბიბლიური პარალელი · 82 მოაზროვნე · OpenBible CC-BY 4.0 · TITUS · Sinai Palimpsests"
            : "338,733 biblical cross-references · 82 thinkers · OpenBible CC-BY 4.0 · TITUS · Sinai Palimpsests"}
        </span>
        <button
          type="button"
          onClick={() => handleEnter("esc")}
          className="cursor-pointer hover:text-[var(--text-primary)]"
        >
          ESC
        </button>
      </footer>
    </div>
  );
}
