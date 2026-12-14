"use client";

import React, { useEffect, useState } from "react";
import { polarToXY } from "@/domain/circosLayout";
import { trackEvent } from "@/lib/analytics";
import { useAtlas } from "@/state/AtlasContext";

const COVER_ARCS = [
  {
    a: 24,
    b: 246,
    ka: "დაბადება 1:1 — იოანე 1:1 — იოანე პეტრიწი",
    en: "Genesis 1:1 — John 1:1 — Ioane Petritsi",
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
    ka: "პლატონი — კაპადოკიელი მამები — გელათი",
    en: "Plato — Cappadocian Fathers — Gelati",
  },
];

const ENGRAVED_CHORDS: Array<[number, number]> = [
  [12, 168], [24, 246], [38, 194], [52, 278], [62, 318],
  [78, 212], [96, 294], [118, 222], [134, 336], [152, 260],
  [184, 308], [206, 344], [28, 138], [88, 182], [144, 236],
  [44, 310], [108, 268], [164, 326],
];

const CX = 280;
const CY = 280;
const R = 216;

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
  const { lang, toggleLang, guideOpen, setGuideOpen, setSimpleMode, clearShortestPath } = useAtlas();
  const [arcIdx, setArcIdx] = useState(0);

  useEffect(() => {
    if (!guideOpen) return;
    const id = setInterval(() => {
      setArcIdx((prev) => (prev + 1) % COVER_ARCS.length);
    }, 4200);
    return () => clearInterval(id);
  }, [guideOpen]);

  useEffect(() => {
    if (!guideOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        setSimpleMode(true);
        clearShortestPath();
        setGuideOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guideOpen, setSimpleMode, clearShortestPath, setGuideOpen]);

  if (!guideOpen) return null;

  const activeArc = COVER_ARCS[arcIdx];
  const pStart = polarToXY(CX, CY, R, activeArc.a);
  const pEnd = polarToXY(CX, CY, R, activeArc.b);

  const handleEnterAtlas = (method: "primary_cta" | "plate_click" | "esc" = "primary_cta") => {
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

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#09090B] text-[#FAFAFA]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-title"
    >
      {/* Real Museum Fresco Background (Raphael, School of Athens, 1509–1511) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/plates/school-of-athens.jpg"
          alt=""
          className="h-full w-full scale-[1.03] object-cover object-[center_26%] opacity-[0.28] contrast-[1.08] saturate-[0.72]"
        />
      </div>

      {/* Centered Concentric Gold Astrolabe Background Focal Plate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 560 560"
          className="anim-cover-plate -mt-28 h-[min(74vh,640px)] w-[min(74vh,640px)] opacity-75"
        >
          <circle cx={CX} cy={CY} r={R + 24} pathLength={1} fill="none" stroke="#E5A95C" strokeOpacity="0.14" strokeWidth="0.7" className="anim-ring-draw" />
          <circle cx={CX} cy={CY} r={R + 10} pathLength={1} fill="none" stroke="#E5A95C" strokeOpacity="0.22" strokeWidth="0.85" className="anim-ring-draw" style={{ animationDelay: "90ms" }} />
          <circle cx={CX} cy={CY} r={R} pathLength={1} fill="none" stroke="#FAFAFA" strokeOpacity="0.18" strokeWidth="0.9" className="anim-ring-draw" style={{ animationDelay: "160ms" }} />
          <circle cx={CX} cy={CY} r={116} fill="none" stroke="#E5A95C" strokeOpacity="0.18" strokeWidth="0.8" strokeDasharray="2 6" className="anim-astrolabe-drift" />

          <g fill="none" stroke="#FAFAFA" strokeOpacity="0.09" strokeWidth="0.9">
            {ENGRAVED_CHORDS.map(([a, b], i) => (
              <path key={i} d={chordPath(a, b)} />
            ))}
          </g>

          <g key={arcIdx}>
            <path
              d={chordPath(activeArc.a, activeArc.b)}
              pathLength={1}
              fill="none"
              stroke="#E5A95C"
              strokeWidth="2.1"
              className="anim-chord-ink"
            />
            <circle cx={pStart.x} cy={pStart.y} r="4" fill="#F0B96B" />
            <circle cx={pEnd.x} cy={pEnd.y} r="4" fill="#F0B96B" />
          </g>

          <circle cx={CX} cy={CY} r="3.5" fill="#FAFAFA" fillOpacity="0.85" />
        </svg>
      </div>

      {/* Cinema Radial + Bottom Vignette for Effortless Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 34%, rgba(9,9,11,0.16) 0%, rgba(9,9,11,0.72) 70%, rgba(9,9,11,0.95) 100%), linear-gradient(to bottom, rgba(9,9,11,0.38) 0%, rgba(9,9,11,0.14) 36%, rgba(9,9,11,0.88) 70%, rgba(9,9,11,0.98) 100%)",
        }}
      />

      {/* Quiet Perimeter Top Bar */}
      <header className="relative z-10 flex w-full items-center justify-between px-6 pt-5 md:px-10 md:pt-7">
        <div className="inline-flex items-center gap-2 font-mono-num text-[11px] tracking-[0.08em] text-[#A1A1AA]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E5A95C]" />
          <span>{lang === "ka" ? "1400 ძვ.წ. — 2026" : "1400 BC — 2026"}</span>
        </div>

        <div className="inline-flex items-center rounded-xl border border-white/10 bg-[#111113]/90 p-0.5 font-mono-num text-[11px]">
          <button
            type="button"
            onClick={() => lang !== "ka" && toggleLang()}
            className={`cursor-pointer rounded-lg px-2.5 py-1 transition ${
              lang === "ka" ? "bg-[#FAFAFA] font-semibold text-[#09090B]" : "text-[#A1A1AA] hover:text-white"
            }`}
          >
            KA
          </button>
          <button
            type="button"
            onClick={() => lang !== "en" && toggleLang()}
            className={`cursor-pointer rounded-lg px-2.5 py-1 transition ${
              lang === "en" ? "bg-[#FAFAFA] font-semibold text-[#09090B]" : "text-[#A1A1AA] hover:text-white"
            }`}
          >
            EN
          </button>
        </div>
      </header>

      {/* Centered Cinema Editorial Portal Block */}
      <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center px-6 pb-10 text-center md:pb-14">
        <div className="anim-cover-1 font-mono-num text-[11px] tracking-[0.16em] text-[#F0B96B] uppercase">
          {lang === "ka"
            ? "3,500 წლის აზროვნების ინტერაქტიული ატლასი"
            : "INTERACTIVE ATLAS OF 3,500 YEARS"}
        </div>

        <h1
          id="cover-title"
          className="anim-cover-1 mt-3 text-[36px] leading-[1.08] font-medium tracking-[-0.035em] text-[#FAFAFA] sm:text-[46px] md:text-[52px]"
        >
          {lang === "ka" ? "ლოგოსის ატლასი" : "Logos Atlas"}
        </h1>

        <p className="anim-cover-2 mt-4 max-w-[54ch] text-[15px] leading-[1.68] text-[#D4D4D8]">
          {lang === "ka"
            ? "ძველი და ახალი აღთქმა, ანტიკური ფილოსოფია, წმინდა მამები და ქართული სკოლა ერთ ცოცხალ რუკაზე — დააკლიკე ნებისმიერ თემას და მარტივი ენით წაიკითხე მისი ახსნა."
            : "Scripture, Greek philosophy, the Church Fathers, and the Georgian academies on one living map — click any theme to read its essence clearly."}
        </p>

        <p className="anim-cover-2 font-serif-ed mt-4 max-w-[46ch] text-[13.5px] italic text-[#A1A1AA]">
          {lang === "ka"
            ? `„${activeArc.ka}“`
            : `“${activeArc.en}”`}
        </p>

        {/* Solid White Primary Pill + Quiet Translucent Secondary Pill */}
        <div className="anim-cover-3 mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleEnterSimple}
            className="inline-flex h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-[#FAFAFA] px-6 text-[13.5px] font-medium text-[#09090B] transition hover:bg-white active:scale-[0.975]"
          >
            <span>{lang === "ka" ? "დაიწყე აქ · 12 თეზისი" : "Start Here · 12 Theses"}</span>
            <span>→</span>
          </button>

          <button
            type="button"
            onClick={() => handleEnterAtlas("primary_cta")}
            className="inline-flex h-[46px] cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 text-[13.5px] font-medium text-[#FAFAFA] transition hover:border-white/30 hover:bg-white/[0.08] active:scale-[0.975]"
          >
            <span>{lang === "ka" ? "გახსენი წრიული ატლასი" : "Open Circular Atlas"}</span>
          </button>
        </div>

        <p className="mt-5 text-[11px] text-[#71717A]">
          {lang === "ka"
            ? "დააჭირე Enter-ს დასაწყებად · ESC წრიულ ატლასზე გადასასვლელად"
            : "Press Enter to begin · ESC for Circular Atlas"}
        </p>
      </div>
    </div>
  );
}
