"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BIBLE_BOOKS, extractBookCode } from "@/domain/bibleBooks";
import { useAtlas } from "@/state/AtlasContext";
import { AnimatedCounter } from "@/components/ui/EditorialMotion";

interface CrossRefEntry {
  to: string;
  votes: number;
}

interface TargetBookAgg {
  targetCode: string;
  targetIdx: number;
  count: number;
  topPairs: Array<{ from: string; to: string; votes: number }>;
}

const FEATURED_BOOKS = ["GEN", "EXO", "PSA", "ISA", "MAT", "JHN", "ROM", "HEB", "REV"];

const BOOK_INDEX_MAP: Record<string, number> = Object.fromEntries(
  BIBLE_BOOKS.map((b, i) => [b.code, i])
);

const BOOK_BY_CODE = Object.fromEntries(BIBLE_BOOKS.map((b) => [b.code, b]));

/**
 * Live Full-Bible Cross-Reference Arc Visualizer (Chris Harrison-inspired).
 * Streams real /openbible/<BOOK>.json shards (338,733 cross-references across 66 books)
 * and draws live semicircular arcs across the Old & New Testament baseline.
 */
export function BibleCrossRefArcVisualizer() {
  const { lang } = useAtlas();
  const [selectedBook, setSelectedBook] = useState<string>("ISA");
  const [shardData, setShardData] = useState<Record<string, CrossRefEntry[]> | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [hoveredTarget, setHoveredTarget] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setHoveredTarget(null);

    fetch(`/openbible/${selectedBook}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: Record<string, CrossRefEntry[]> | null) => {
        if (!cancelled) {
          setShardData(json);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setShardData(null);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedBook]);

  const aggregated = useMemo(() => {
    const map = new Map<string, TargetBookAgg>();
    let totalRefs = 0;
    let crossTestamentRefs = 0;
    const srcMeta = BOOK_BY_CODE[selectedBook];

    if (shardData) {
      for (const [fromVerse, entries] of Object.entries(shardData)) {
        for (const entry of entries) {
          const toCode = extractBookCode(entry.to);
          if (!toCode || toCode === selectedBook) continue;
          const tIdx = BOOK_INDEX_MAP[toCode];
          if (tIdx === undefined) continue;

          totalRefs += 1;
          const targetMeta = BOOK_BY_CODE[toCode];
          if (srcMeta && targetMeta && srcMeta.testament !== targetMeta.testament) {
            crossTestamentRefs += 1;
          }

          let agg = map.get(toCode);
          if (!agg) {
            agg = { targetCode: toCode, targetIdx: tIdx, count: 0, topPairs: [] };
            map.set(toCode, agg);
          }
          agg.count += 1;
          if (agg.topPairs.length < 4) {
            agg.topPairs.push({ from: fromVerse, to: entry.to, votes: entry.votes });
          } else if (entry.votes > agg.topPairs[agg.topPairs.length - 1].votes) {
            agg.topPairs[agg.topPairs.length - 1] = {
              from: fromVerse,
              to: entry.to,
              votes: entry.votes,
            };
            agg.topPairs.sort((a, b) => b.votes - a.votes);
          }
        }
      }
    }

    const targets = Array.from(map.values()).sort((a, b) => b.count - a.count);
    const maxCount = targets[0]?.count ?? 1;
    return { targets, totalRefs, crossTestamentRefs, maxCount };
  }, [shardData, selectedBook]);

  const srcIdx = BOOK_INDEX_MAP[selectedBook] ?? 0;
  const srcMeta = BOOK_BY_CODE[selectedBook] ?? BIBLE_BOOKS[0];
  const activeTargetCode = hoveredTarget ?? aggregated.targets[0]?.targetCode ?? null;
  const activeTargetAgg = aggregated.targets.find((t) => t.targetCode === activeTargetCode) ?? null;
  const activeTargetMeta = activeTargetCode ? BOOK_BY_CODE[activeTargetCode] : null;

  // Layout geometry for 66 books across x = 30..930
  const xForBook = (idx: number) => 30 + (idx / 65) * 900;
  const baselineY = 278;
  const srcX = xForBook(srcIdx);

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? "338,733 რეალური OpenBible კავშირი · ცოცხალი რკალი"
              : "338,733 Live OpenBible Cross-References · Full-Bible Arc"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka"
              ? "წმინდა წერილის სიმფონია: ბიბლიური პარალელების რკალი"
              : "Symphony of Scripture: Live Cross-Reference Arc Visualizer"}
          </h2>
          <p className="mt-1 max-w-[68ch] text-[13px] leading-[1.6] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "აირჩიე ბიბლიის ნებისმიერი წიგნი და ცოცხლად ნახე, როგორ ეხმიანება ის დანარჩენ 65 წიგნს — თითოეული ოქროსფერი რკალი რეალურ ბიბლიურ კავშირს აჩვენებს."
              : "Select any of the 66 books to render its live cross-reference arcs across the Old and New Testaments directly from our edge OpenBible dataset."}
          </p>
        </div>

        {/* Full 66-book dropdown selector */}
        <label className="shrink-0">
          <span className="font-mono-num block text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka" ? "ყველა 66 წიგნი" : "All 66 Books"}
          </span>
          <select
            value={selectedBook}
            onChange={(e) => setSelectedBook(e.target.value)}
            className="mt-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[12.5px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
          >
            {BIBLE_BOOKS.map((b) => (
              <option key={b.code} value={b.code}>
                {b.testament === "OT" ? "OT" : "NT"} · {b[lang]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Quick Featured Book Pills */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {FEATURED_BOOKS.map((code) => {
          const b = BOOK_BY_CODE[code];
          if (!b) return null;
          const active = code === selectedBook;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setSelectedBook(code)}
              className={`tactile-press cursor-pointer rounded-[5px] border px-2.5 py-1 text-[11.5px] ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              {b[lang]}
            </button>
          );
        })}
      </div>

      {/* Live Metrics Row */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
          <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka" ? "სულ პარალელი" : "Total Links"}
          </div>
          <div className="font-mono-num mt-0.5 text-[18px] font-semibold tabular-nums text-[var(--accent-bright)]">
            {loading ? "…" : <AnimatedCounter value={aggregated.totalRefs} />}
          </div>
        </div>
        <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
          <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka" ? "ძვ. ↔ ახ. აღთქმა" : "OT ↔ NT Bridges"}
          </div>
          <div className="font-mono-num mt-0.5 text-[18px] font-semibold tabular-nums text-[var(--text-primary)]">
            {loading ? "…" : <AnimatedCounter value={aggregated.crossTestamentRefs} />}
          </div>
        </div>
        <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
          <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka" ? "დაკავშირებული წიგნი" : "Connected Books"}
          </div>
          <div className="font-mono-num mt-0.5 text-[18px] font-semibold tabular-nums text-[var(--text-primary)]">
            {loading ? "…" : `${aggregated.targets.length} / 65`}
          </div>
        </div>
      </div>

      {/* Semicircle Arc SVG Canvas */}
      <div className="mt-4 overflow-x-auto rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
        <svg
          viewBox="0 0 960 318"
          className="h-auto w-full min-w-[680px]"
          role="img"
          aria-label={lang === "ka" ? "ბიბლიური პარალელების რკალი" : "Bible Cross-Reference Arcs"}
        >
          {/* Old vs New Testament Divider (between book 38 Malachi and 39 Matthew) */}
          <line
            x1={(xForBook(38) + xForBook(39)) / 2}
            y1="26"
            x2={(xForBook(38) + xForBook(39)) / 2}
            y2={baselineY + 14}
            stroke="var(--border-hairline)"
            strokeDasharray="3 4"
          />
          <text x="30" y="20" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
            {lang === "ka" ? "ძველი აღთქმა (39 წიგნი)" : "OLD TESTAMENT (39 BOOKS)"}
          </text>
          <text x="930" y="20" textAnchor="end" fill="var(--accent-bright)" fontSize="10" fontFamily="var(--font-mono)">
            {lang === "ka" ? "ახალი აღთქმა (27 წიგნი)" : "NEW TESTAMENT (27 BOOKS)"}
          </text>

          {/* Semicircular Cross-Reference Arcs */}
          {!loading &&
            aggregated.targets.map((t) => {
              const tx = xForBook(t.targetIdx);
              const dist = Math.abs(tx - srcX);
              const rx = dist / 2;
              const ry = Math.min(244, Math.max(18, dist * 0.44));
              const x1 = Math.min(srcX, tx);
              const x2 = Math.max(srcX, tx);
              const strength = t.count / aggregated.maxCount;
              const isHighlighted = activeTargetCode === t.targetCode;
              const isCrossTestament =
                BOOK_BY_CODE[t.targetCode]?.testament !== srcMeta.testament;

              return (
                <path
                  key={`${selectedBook}-${t.targetCode}`}
                  d={`M ${x1} ${baselineY} A ${rx} ${ry} 0 0 1 ${x2} ${baselineY}`}
                  fill="none"
                  stroke={
                    isHighlighted
                      ? "var(--accent-bright)"
                      : isCrossTestament
                        ? "var(--accent)"
                        : "var(--era-patristic)"
                  }
                  strokeWidth={isHighlighted ? 2.6 : 0.7 + strength * 1.9}
                  strokeOpacity={
                    isHighlighted ? 0.96 : hoveredTarget ? 0.16 : 0.22 + strength * 0.58
                  }
                  className="cursor-pointer"
                  style={{ transition: "stroke-opacity 160ms ease, stroke-width 160ms ease" }}
                  onMouseEnter={() => setHoveredTarget(t.targetCode)}
                  onClick={() => setHoveredTarget(t.targetCode)}
                >
                  <title>{`${srcMeta[lang]} ↔ ${BOOK_BY_CODE[t.targetCode]?.[lang]} (${t.count})`}</title>
                </path>
              );
            })}

          {/* 66 Book Baseline Bars */}
          {BIBLE_BOOKS.map((book, idx) => {
            const x = xForBook(idx);
            const isSource = book.code === selectedBook;
            const isTarget = book.code === activeTargetCode;
            return (
              <g
                key={book.code}
                className="cursor-pointer"
                onClick={() => setSelectedBook(book.code)}
                onMouseEnter={() => {
                  if (book.code !== selectedBook) setHoveredTarget(book.code);
                }}
              >
                <rect
                  x={x - 4.5}
                  y={baselineY}
                  width={9}
                  height={isSource ? 14 : isTarget ? 12 : 8}
                  rx={1.5}
                  fill={
                    isSource
                      ? "var(--accent-bright)"
                      : isTarget
                        ? "var(--text-primary)"
                        : book.testament === "OT"
                          ? "var(--era-ot)"
                          : "var(--era-nt)"
                  }
                  opacity={isSource || isTarget ? 1 : 0.45}
                />
                {(isSource || isTarget || idx === 0 || idx === 18 || idx === 39 || idx === 65) && (
                  <text
                    x={x}
                    y={baselineY + 28}
                    textAnchor="middle"
                    fill={isSource ? "var(--accent-bright)" : "var(--text-muted)"}
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    fontWeight={isSource ? "700" : "400"}
                  >
                    {book.code}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Book-Pair Inspector */}
      {activeTargetAgg && activeTargetMeta && (
        <div
          key={`${selectedBook}-${activeTargetAgg.targetCode}`}
          className="editorial-enter mt-3.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[13px] font-semibold text-[var(--text-primary)]">
              {srcMeta[lang]} <span className="text-[var(--accent-bright)]">↔</span>{" "}
              {activeTargetMeta[lang]}
            </div>
            <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">
              {activeTargetAgg.count}{" "}
              {lang === "ka" ? "პარალელური მუხლი" : "parallel verses"}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {activeTargetAgg.topPairs.map((pair, i) => (
              <span
                key={`${pair.from}-${pair.to}-${i}`}
                className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-num text-[10.5px] text-[var(--text-secondary)]"
              >
                {pair.from} → {pair.to}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
