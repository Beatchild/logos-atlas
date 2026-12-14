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
  const { lang, toggleLang, guideOpen, setGuideOpen, setSimpleMode, startTour, clearShortestPath } = useAtlas();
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
    setSimpleMode(false);
    clearShortestPath();
    setGuideOpen(false);
  };

  const handleEnterSimple = () => {
    trackEvent("cover_enter", { method: "primary_cta" });
    setSimpleMode(true);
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
        {/* Left: Extreme Typographic Scale + Archival Hairline Stamp */}
        <div className="max-w-[620px]">
          {/* Awwwards-Style Hairline Archival Metadata Stamp */}
          <div className="anim-cover-1 mb-6 inline-flex flex-wrap items-center gap-2 font-mono-num text-[11px] text-[var(--text-secondary)]">
            <span>{lang === "ka" ? "ცოცხალი ატლასი" : "Living Atlas"}</span>
            <span className="rounded-[3px] border border-[var(--border-hover)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--text-primary)]">
              1400 BC — 2026
            </span>
            <span>{lang === "ka" ? "12 თეზისი · 90 კვანძი" : "12 Theses · 90 Nodes"}</span>
          </div>

          <h1
            id="cover-title"
            className="anim-cover-1 font-display text-[48px] leading-[1.04] font-medium tracking-[-0.025em] text-[var(--text-primary)] sm:text-[62px] lg:text-[74px]"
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

          <p className="anim-cover-2 mt-6 max-w-[46ch] text-[16px] leading-[1.7] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "ძველი და ახალი აღთქმა, ანტიკური ფილოსოფია, წმინდა მამები და ქართული სკოლა — ერთ უწყვეტ წრიულ რუკაზე."
              : "Scripture, Greek philosophy, the Church Fathers, and the Georgian academies — mapped on one unbroken circle."}
          </p>

          {/* 3-Step Visual Beginner Guide (Instant clarity in 5 seconds) */}
          <ol className="anim-cover-2 mt-7 space-y-2.5 border-l border-[var(--border-hover)] pl-4 text-[13.5px] text-[var(--text-secondary)]">
            <li className="flex items-baseline gap-2.5">
              <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">01</span>
              <span>
                <strong className="font-semibold text-[var(--text-primary)]">
                  {lang === "ka" ? "დააჭირე სახელს" : "Click any name"}
                </strong>{" "}
                — {lang === "ka" ? "გაიხსნება მოკლე ახსნა, წყარო და ფუნდამენტური იდეები." : "opens a concise summary, source, and core ideas."}
              </span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">02</span>
              <span>
                <strong className="font-semibold text-[var(--text-primary)]">
                  {lang === "ka" ? "დააჭირე რკალს" : "Click any arc"}
                </strong>{" "}
                — {lang === "ka" ? "ნახავ, როგორ უპასუხა ერთმა ეპოქამ მეორეს." : "reveals how one era answered another."}
              </span>
            </li>
            <li className="flex items-baseline gap-2.5">
              <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">03</span>
              <span>
                <strong className="font-semibold text-[var(--text-primary)]">
                  {lang === "ka" ? "გაშალე დრო" : "Unfold history"}
                </strong>{" "}
                — {lang === "ka" ? "ატლასი თანდათან გაჩვენებს 3,500 წელს, ან დაიწყე მარტივი რეჟიმით." : "watch 3,500 years unfold live, or begin in Simple Mode."}
              </span>
            </li>
          </ol>

          {/* Clear Dual Entry: Simple / Kids Mode vs Full Researcher Atlas */}
          <div className="anim-cover-3 mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleEnterSimple}
              className="btn-primary h-[46px] px-6 text-[14px]"
            >
              {lang === "ka" ? "დაიწყე მარტივად · დამწყებთათვის" : "Start Simply · Beginner Mode"}
            </button>

            <button
              type="button"
              onClick={() => handleEnter("primary_cta")}
              className="btn-outline h-[46px] border-[var(--border-strong)] px-6 text-[14px]"
            >
              {lang === "ka" ? "სრული ატლასი" : "Full Atlas"}
            </button>

            <button
              type="button"
              onClick={handleStartTour}
              className="ml-1 cursor-pointer border-b border-[var(--border-hover)] pb-0.5 text-[13px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {lang === "ka" ? "ან 1-წუთიანი ტური" : "or 1-minute tour"}
            </button>
          </div>
        </div>

        {/* Right: Pure 2-Ink Copperplate Astrolabe Plate (Charcoal + Living Cinnabar Ink-Draw) */}
        <div className="anim-cover-plate mx-auto flex w-full max-w-[540px] flex-col items-center">
          <svg
            viewBox="0 0 560 560"
            onClick={() => handleEnter("plate_click")}
            className="h-auto w-full cursor-pointer select-none"
            role="img"
            aria-label={lang === "ka" ? "ატლასის წრიული გრავიურა" : "Circular atlas engraving"}
          >
            {/* Outer & Inner Engraved Copperplate Rings */}
            <circle cx={CX} cy={CY} r={R + 22} pathLength={1} fill="none" stroke="var(--text-primary)" strokeOpacity="0.14" strokeWidth="0.75" className="anim-ring-draw" />
            <circle cx={CX} cy={CY} r={R + 12} pathLength={1} fill="none" stroke="var(--text-primary)" strokeOpacity="0.22" strokeWidth="0.9" className="anim-ring-draw" style={{ animationDelay: "90ms" }} />
            <circle cx={CX} cy={CY} r={R} pathLength={1} fill="none" stroke="var(--text-primary)" strokeOpacity="0.34" strokeWidth="1" className="anim-ring-draw" style={{ animationDelay: "160ms" }} />
            <circle cx={CX} cy={CY} r={104} fill="none" stroke="var(--text-primary)" strokeOpacity="0.14" strokeWidth="0.8" strokeDasharray="2 5" className="anim-astrolabe-drift" />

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

            {/* Singular Living Georgian Cinnabar Arc (Draws like ink on every switch!) */}
            <g key={arcIdx}>
              <path
                d={chordPath(activeArc.a, activeArc.b)}
                pathLength={1}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.4"
                className="anim-chord-ink"
              />
              <circle cx={pStart.x} cy={pStart.y} r="4.5" fill="var(--accent)" />
              <circle cx={pEnd.x} cy={pEnd.y} r="4.5" fill="var(--accent)" />
            </g>

            {/* Quiet Engraved Center Mark */}
            <text
              x={CX}
              y={CY + 5}
              textAnchor="middle"
              fill="var(--text-primary)"
              fillOpacity="0.48"
              fontFamily="var(--font-display)"
              fontSize="16"
              letterSpacing="2"
            >
              1400 BC — 2026
            </text>
          </svg>

          {/* Interactive 3-Trail Selector Beneath the Engraving */}
          <div className="mt-2 flex flex-col items-center gap-2">
            <p
              key={arcIdx}
              className="anim-drawer-reveal text-center text-[13px] font-medium text-[var(--text-primary)]"
            >
              {activeArc[lang]}
            </p>
            <div className="flex items-center gap-2">
              {COVER_ARCS.map((arc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setArcIdx(idx)}
                  aria-label={arc[lang]}
                  className={[
                    "cursor-pointer rounded-[4px] border px-2 py-0.5 font-mono-num text-[10.5px] transition",
                    arcIdx === idx
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent-bright)]"
                      : "border-[var(--border-hairline)] text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Hairline Colophon (Provenance + Quiet ESC) */}
      <footer className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-2 px-7 pb-6 text-[12px] text-[var(--text-muted)] md:px-14">
        <span>
          {lang === "ka"
            ? "338,733 ბიბლიური პარალელი · 90 მოაზროვნე · OpenBible CC-BY 4.0 · TITUS · Sinai Palimpsests"
            : "338,733 biblical cross-references · 90 thinkers · OpenBible CC-BY 4.0 · TITUS · Sinai Palimpsests"}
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
