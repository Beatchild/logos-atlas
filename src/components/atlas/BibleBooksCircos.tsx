"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import rawMatrix from "@/data/openbible-book-matrix.json";
import { describeArc, polarToXY } from "@/domain/circosLayout";
import { useStageZoomPan } from "@/hooks/useStageZoomPan";
import { useAtlas } from "@/state/AtlasContext";
import type {
  BibleBookMatrix,
  BookDivision,
  BookMatrixLink,
  BookMatrixNode,
} from "../../../scripts/build-bible-book-matrix";

const MATRIX = rawMatrix as BibleBookMatrix;

const VB_W = 1120;
const VB_H = 760;
const CX = 560;
const CY = 380;
const R_NODE = 242;
const R_ARC = 258;
const R_LABEL = 276;

const DIVISION_ORDER: BookDivision[] = ["torah", "wisdom", "prophets", "gospels", "epistles"];

const DIVISION_LABELS: Record<BookDivision, { ka: string; en: string }> = {
  torah: { ka: "თორა და ისტორია", en: "Torah & History" },
  wisdom: { ka: "სიბრძნე და ფსალმუნები", en: "Wisdom & Psalms" },
  prophets: { ka: "წინასწარმეტყველნი", en: "Prophets" },
  gospels: { ka: "სახარებები და საქმე", en: "Gospels & Acts" },
  epistles: { ka: "ეპისტოლეები და გამოცხადება", en: "Epistles & Revelation" },
};

interface BibleBooksCircosProps {
  svgRef: React.RefObject<SVGSVGElement | null>;
}

function quadPoint(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number
): { x: number; y: number } {
  const mt = 1 - t;
  return {
    x: mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
    y: mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
  };
}

export function BibleBooksCircos({ svgRef }: BibleBooksCircosProps) {
  const { lang, theme, eraColors, setLens } = useAtlas();
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [hoveredBook, setHoveredBook] = useState<string | null>(null);
  const [crossTestamentOnly, setCrossTestamentOnly] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const { view, isDefault, zoomIn, zoomOut, resetView, handlers } = useStageZoomPan();

  const divColors: Record<BookDivision, string> = useMemo(
    () => ({
      torah: eraColors.ot,
      wisdom: eraColors.antiquity,
      prophets: eraColors.modern,
      gospels: eraColors.nt,
      epistles: eraColors.patristic,
    }),
    [eraColors]
  );

  // Position all 66 books clockwise with subtle division gaps
  const { bookPositions, divSpans, bookByCode } = useMemo(() => {
    const gapDeg = 5.5;
    const usable = 360 - gapDeg * DIVISION_ORDER.length;
    const step = usable / MATRIX.books.length;

    const positions: Record<string, { x: number; y: number; angle: number; book: BookMatrixNode }> = {};
    const spans: Partial<Record<BookDivision, { start: number; end: number }>> = {};
    const byCode: Record<string, BookMatrixNode> = {};

    let cursor = 3;
    for (const div of DIVISION_ORDER) {
      const group = MATRIX.books.filter((b) => b.division === div);
      const start = cursor;
      group.forEach((book, idx) => {
        const angle = cursor + idx * step + step * 0.5;
        const pt = polarToXY(CX, CY, R_NODE, angle);
        positions[book.code] = { x: pt.x, y: pt.y, angle, book };
        byCode[book.code] = book;
      });
      const end = cursor + group.length * step;
      spans[div] = { start: start + 0.8, end: Math.max(start + 1.5, end - 0.8) };
      cursor = end + gapDeg;
    }

    return { bookPositions: positions, divSpans: spans, bookByCode: byCode };
  }, []);

  const focusBook = hoveredBook ?? selectedBook;

  const filteredLinks = useMemo(
    () =>
      crossTestamentOnly
        ? MATRIX.links.filter((l) => l.isCrossTestament)
        : MATRIX.links,
    [crossTestamentOnly]
  );

  const connectedToFocus = useMemo(() => {
    const set = new Set<string>();
    if (!focusBook) return set;
    set.add(focusBook);
    for (const l of filteredLinks) {
      if (l.source === focusBook) set.add(l.target);
      if (l.target === focusBook) set.add(l.source);
    }
    return set;
  }, [focusBook, filteredLinks]);

  const maxCount = useMemo(
    () => Math.max(1, ...filteredLinks.map((l) => l.count)),
    [filteredLinks]
  );

  const chordData = useMemo(() => {
    return filteredLinks
      .map((link) => {
        const p1 = bookPositions[link.source];
        const p2 = bookPositions[link.target];
        if (!p1 || !p2) return null;

        let dAng = Math.abs(p1.angle - p2.angle);
        if (dAng > 180) dAng = 360 - dAng;
        const pull = 0.08 + (1 - dAng / 180) * 0.22;
        const midX = (p1.x + p2.x) * 0.5;
        const midY = (p1.y + p2.y) * 0.5;
        const ctrlX = CX + (midX - CX) * pull;
        const ctrlY = CY + (midY - CY) * pull;
        const d = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;

        const ratio = Math.sqrt(link.count / maxCount);
        const touchesFocus =
          Boolean(focusBook) && (link.source === focusBook || link.target === focusBook);

        let opacity = 0.12 + ratio * 0.32;
        let width = 0.7 + ratio * 2.1;

        if (focusBook) {
          if (touchesFocus) {
            opacity = 0.45 + ratio * 0.5;
            width = 1.2 + ratio * 2.8;
          } else {
            opacity = 0.03;
            width = 0.6;
          }
        }

        const stroke = link.isCrossTestament
          ? eraColors.ot
          : divColors[p1.book.division];

        return {
          link,
          p1,
          p2,
          ctrlX,
          ctrlY,
          d,
          opacity,
          width,
          stroke,
          touchesFocus,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [filteredLinks, bookPositions, maxCount, focusBook, eraColors.ot, divColors]);

  // 60 FPS subtle light particles along top / focused inter-book chords
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pool = focusBook
      ? chordData.filter((c) => c.touchesFocus).slice(0, 22)
      : chordData.filter((c) => c.link.isCrossTestament).slice(0, 18);

    const particles = pool.map((chord, idx) => ({
      chord,
      t: (idx * 0.17) % 1,
      speed: focusBook ? 0.0042 : 0.0024,
    }));

    let rafId = 0;
    const frame = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const scale = Math.min(w / VB_W, h / VB_H);
      const offX = (w - VB_W * scale) * 0.5;
      const offY = (h - VB_H * scale) * 0.5;

      for (const p of particles) {
        p.t = (p.t + p.speed) % 1;
        const pt = quadPoint(
          p.chord.p1.x,
          p.chord.p1.y,
          p.chord.ctrlX,
          p.chord.ctrlY,
          p.chord.p2.x,
          p.chord.p2.y,
          p.t
        );
        const sx = offX + pt.x * scale;
        const sy = offY + pt.y * scale;
        ctx.beginPath();
        ctx.arc(sx, sy, focusBook ? 2.1 : 1.6, 0, Math.PI * 2);
        ctx.fillStyle = p.chord.stroke;
        ctx.globalAlpha = Math.sin(p.t * Math.PI) * (focusBook ? 0.85 : 0.48);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [chordData, focusBook, theme]);

  const activeBookObj = focusBook ? bookByCode[focusBook] : null;
  const selectedBookObj = selectedBook ? bookByCode[selectedBook] : null;

  const selectedBookTopLinks = useMemo<BookMatrixLink[]>(() => {
    if (!selectedBook) return [];
    return filteredLinks
      .filter((l) => l.source === selectedBook || l.target === selectedBook)
      .slice(0, 6);
  }, [selectedBook, filteredLinks]);

  return (
    <div
      ref={containerRef}
      {...handlers}
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none"
    >
      {/* Top-Left Cross-Testament Filter */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-3 left-4 z-20 flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <button
          type="button"
          onClick={() => setCrossTestamentOnly(false)}
          className={[
            "rounded-full px-3 py-1 text-[11.5px] font-medium transition",
            !crossTestamentOnly
              ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
          ].join(" ")}
        >
          {lang === "ka" ? "ყველა კავშირი (66 წიგნი)" : "All 66 Books"}
        </button>
        <button
          type="button"
          onClick={() => setCrossTestamentOnly(true)}
          className={[
            "rounded-full px-3 py-1 text-[11.5px] font-medium transition",
            crossTestamentOnly
              ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
          ].join(" ")}
        >
          {lang === "ka" ? "მხოლოდ ძვ. ↔ ახ. აღთქმა" : "OT ↔ NT Bridge Only"}
        </button>
      </div>

      {/* Top-Right Zoom & Reset Control */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-3 right-4 z-20 flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <button
          type="button"
          onClick={zoomOut}
          aria-label="Zoom out"
          className="flex h-6 w-6 items-center justify-center rounded-full text-[13px] text-[var(--text-secondary)] hover:bg-[var(--chrome-pill-hover)] hover:text-[var(--text-primary)]"
        >
          −
        </button>
        <span className="font-mono-num min-w-[38px] text-center text-[10.5px] text-[var(--text-muted)]">
          {Math.round(view.scale * 100)}%
        </span>
        <button
          type="button"
          onClick={zoomIn}
          aria-label="Zoom in"
          className="flex h-6 w-6 items-center justify-center rounded-full text-[13px] text-[var(--text-secondary)] hover:bg-[var(--chrome-pill-hover)] hover:text-[var(--text-primary)]"
        >
          +
        </button>
        {!isDefault && (
          <button
            type="button"
            onClick={resetView}
            className="ml-0.5 rounded-full border border-[var(--border-hairline)] px-2 py-0.5 font-mono-num text-[10px] text-[var(--accent-bright)] hover:border-[var(--accent-border)]"
          >
            {lang === "ka" ? "განულება" : "Reset"}
          </button>
        )}
      </div>

      {/* Main 66-Book Circos SVG */}
      <div
        style={{
          transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
          transformOrigin: "center center",
        }}
        className="relative flex h-full w-full items-center justify-center transition-transform duration-75 will-change-transform"
      >
      <svg
        ref={svgRef}
        id="bible66-circos-svg"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full max-h-full max-w-full"
        role="img"
        aria-label={
          lang === "ka"
            ? "ბიბლიის 66 წიგნის 338,733 კავშირის Circos რუკა"
            : "66-Book 338,733 Biblical Cross-References Circos Map"
        }
      >
        {/* Guide rings */}
        <circle cx={CX} cy={CY} r={R_NODE} pathLength={1} fill="none" stroke="var(--ring-guide)" strokeWidth="1" className="anim-ring-draw" />
        <circle cx={CX} cy={CY} r={R_ARC} pathLength={1} fill="none" stroke="var(--ring-guide)" strokeWidth="0.75" className="anim-ring-draw" style={{ animationDelay: "90ms" }} />
        <circle
          cx={CX}
          cy={CY}
          r={114}
          fill="none"
          stroke="var(--ring-guide)"
          strokeWidth="0.75"
          strokeDasharray="2 5"
          className="anim-astrolabe-drift"
        />

        {/* 5 Canonical Division Outer Arcs */}
        <g>
          {DIVISION_ORDER.map((div, idx) => {
            const span = divSpans[div];
            if (!span) return null;
            return (
              <path
                key={div}
                d={describeArc(CX, CY, R_ARC, span.start, span.end)}
                pathLength={1}
                fill="none"
                stroke={divColors[div]}
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.9"
                className="anim-arc-unfurl"
                style={{ animationDelay: `${100 + idx * 85}ms` }}
              />
            );
          })}
        </g>

        {/* Real 338,733 Aggregated Inter-Book Chords */}
        <g>
          {chordData.map((c) => (
            <path
              key={c.link.id}
              d={c.d}
              stroke={c.stroke}
              strokeWidth={c.width}
              opacity={c.opacity}
              className="circos-chord"
              onClick={() => setSelectedBook(c.link.source)}
            />
          ))}
        </g>

        {/* All 66 Book Dots + Crisp Radial Code Labels */}
        <g>
          {MATRIX.books.map((book) => {
            const pos = bookPositions[book.code];
            if (!pos) return null;
            const isSelected = selectedBook === book.code;
            const isHovered = hoveredBook === book.code;
            const isConnected = connectedToFocus.has(book.code);
            const dimmed = Boolean(focusBook && !isConnected);
            const color = divColors[book.division];

            const labelPt = polarToXY(CX, CY, R_LABEL, pos.angle);
            const isLeft = pos.angle > 180;
            const rot = isLeft ? pos.angle - 270 : pos.angle - 90;
            const dotR = Math.min(5.5, 2.2 + Math.sqrt(book.totalLinks / 20000) * 2.8);

            return (
              <g
                key={book.code}
                role="button"
                tabIndex={0}
                aria-label={`${lang === "ka" ? book.ka : book.en} (${book.totalLinks})`}
                className="cursor-pointer"
                opacity={dimmed ? 0.18 : 1}
                onMouseEnter={() => setHoveredBook(book.code)}
                onMouseLeave={() => setHoveredBook((p) => (p === book.code ? null : p))}
                onFocus={() => setHoveredBook(book.code)}
                onBlur={() => setHoveredBook((p) => (p === book.code ? null : p))}
                onClick={() => setSelectedBook((prev) => (prev === book.code ? null : book.code))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedBook((prev) => (prev === book.code ? null : book.code));
                  }
                }}
              >
                <circle cx={pos.x} cy={pos.y} r="9" fill="transparent" />
                {(isSelected || isHovered) && (
                  <>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={dotR + 5}
                      fill="none"
                      stroke={color}
                      strokeWidth="1.1"
                      className="anim-ripple"
                    />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={dotR + 4}
                      fill="none"
                      stroke={color}
                      strokeWidth="1.2"
                    />
                  </>
                )}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isSelected || isHovered ? dotR + 1.5 : dotR}
                  fill={color}
                  stroke="var(--bg-canvas)"
                  strokeWidth="1"
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor={isLeft ? "end" : "start"}
                  dominantBaseline="middle"
                  transform={`rotate(${rot.toFixed(1)} ${labelPt.x.toFixed(1)} ${labelPt.y.toFixed(1)})`}
                  fontSize={isSelected || isHovered ? "11" : "9.5"}
                  fontWeight={isSelected || isHovered ? "700" : "500"}
                  fontFamily="var(--font-mono)"
                  fill={
                    isSelected || isHovered ? "var(--text-primary)" : "var(--text-secondary)"
                  }
                >
                  {book.code}
                </text>
              </g>
            );
          })}
        </g>

        {/* Center Medallion */}
        <g pointerEvents="none">
          {activeBookObj ? (
            <>
              <text
                x={CX}
                y={CY - 24}
                textAnchor="middle"
                fill={divColors[activeBookObj.division]}
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="1.5"
              >
                {`${activeBookObj.code} · ${DIVISION_LABELS[activeBookObj.division][lang].toUpperCase()}`}
              </text>
              <text
                x={CX}
                y={CY + 4}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="22"
                fontWeight="600"
                fontFamily="var(--font-display)"
              >
                {activeBookObj[lang]}
              </text>
              <text
                x={CX}
                y={CY + 26}
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                {`${activeBookObj.totalLinks.toLocaleString()} ${lang === "ka" ? "კავშირი" : "links"} · ${activeBookObj.versesWithRefs} ${lang === "ka" ? "მუხლი" : "verses"}`}
              </text>
            </>
          ) : (
            <>
              <text
                x={CX}
                y={CY - 20}
                textAnchor="middle"
                fill="var(--accent-bright)"
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="1.8"
              >
                OPENBIBLE.INFO · CC-BY 4.0
              </text>
              <text
                x={CX}
                y={CY + 8}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="25"
                fontWeight="600"
                fontFamily="var(--font-display)"
              >
                {MATRIX.totalCrossReferences.toLocaleString()}
              </text>
              <text
                x={CX}
                y={CY + 28}
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="11"
                fontFamily="var(--font-sans)"
              >
                {lang === "ka"
                  ? "რეალური კავშირი 66 წიგნს შორის · დააჭირე წიგნს"
                  : "Real Cross-References Across 66 Books · Click any book"}
              </text>
            </>
          )}
        </g>
      </svg>

      {/* 60 FPS Flowing Particle Overlay */}
      <canvas
        ref={particleCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      </div>

      {/* Selected Book Real Cross-Reference Card */}
      {selectedBookObj && (
        <div className="absolute right-4 bottom-24 z-30 w-[310px] rounded-xl border border-[var(--border-hover)] bg-[var(--bg-glass)] p-4 backdrop-blur-md">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div
                className="font-mono-num text-[10px] tracking-[0.08em] uppercase"
                style={{ color: divColors[selectedBookObj.division] }}
              >
                {selectedBookObj.code} · {DIVISION_LABELS[selectedBookObj.division][lang]}
              </div>
              <h3 className="font-display text-[21px] font-semibold text-[var(--text-primary)]">
                {selectedBookObj[lang]}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedBook(null)}
              aria-label={lang === "ka" ? "დახურვა" : "Close"}
              className="flex h-6 w-6 items-center justify-center rounded border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              ×
            </button>
          </div>

          <div className="mt-2 flex gap-3 border-b border-[var(--border-hairline)] pb-2.5 font-mono-num text-[11px] text-[var(--text-secondary)]">
            <span>
              {lang === "ka" ? "გამავალი:" : "Out:"}{" "}
              <strong className="text-[var(--text-primary)]">
                {selectedBookObj.outgoing.toLocaleString()}
              </strong>
            </span>
            <span>
              {lang === "ka" ? "შემომავალი:" : "In:"}{" "}
              <strong className="text-[var(--text-primary)]">
                {selectedBookObj.incoming.toLocaleString()}
              </strong>
            </span>
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="font-mono-num text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "უმძლავრესი წიგნთაშორისი კავშირები" : "STRONGEST BOOK CONNECTIONS"}
            </div>
            {selectedBookTopLinks.map((l) => {
              const otherCode = l.source === selectedBookObj.code ? l.target : l.source;
              const other = bookByCode[otherCode];
              if (!other) return null;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setSelectedBook(other.code)}
                  className="flex w-full items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-left transition hover:border-[var(--border-hover)]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[12px] font-medium text-[var(--text-primary)]">
                      {other[lang]} ({other.code})
                    </div>
                    <div className="font-mono-num truncate text-[10px] text-[var(--text-muted)]">
                      {l.topVerse.from} → {l.topVerse.to} (+{l.topVerse.votes})
                    </div>
                  </div>
                  <span className="font-mono-num ml-2 shrink-0 text-[11px] font-semibold text-[var(--accent-bright)]">
                    {l.count.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setLens("reading")}
            className="mt-3 w-full rounded-lg bg-[var(--chrome-active-bg)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--chrome-active-ink)] transition hover:opacity-90"
          >
            {lang === "ka" ? "გახსენი მუხლების ცოცხალი ძიება →" : "Open Live Verse Explorer →"}
          </button>
        </div>
      )}
    </div>
  );
}
