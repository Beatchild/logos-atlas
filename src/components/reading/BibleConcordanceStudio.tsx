"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  CONCORDANCE_CURATED_TERMS,
  runConcordanceSearch,
  splitHighlightSegments,
  type ConcordanceCorpusRow,
  type ConcordanceScope,
} from "@/domain/bibleConcordance";

let cachedOtRows: ConcordanceCorpusRow[] | null = null;
let cachedDcRows: ConcordanceCorpusRow[] | null = null;
let cachedNtRows: ConcordanceCorpusRow[] | null = null;

export function BibleConcordanceStudio() {
  const { lang } = useAtlas();
  const [query, setQuery] = useState<string>("");
  const [scope, setScope] = useState<ConcordanceScope>("ALL");
  const [bookFilter, setBookFilter] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [otRows, setOtRows] = useState<ConcordanceCorpusRow[] | null>(cachedOtRows);
  const [dcRows, setDcRows] = useState<ConcordanceCorpusRow[] | null>(cachedDcRows);
  const [ntRows, setNtRows] = useState<ConcordanceCorpusRow[] | null>(cachedNtRows);
  const [visibleLimit, setVisibleLimit] = useState<number>(30);

  const ensureCorpusLoaded = useCallback(async () => {
    if (cachedOtRows && cachedDcRows && cachedNtRows) {
      setOtRows(cachedOtRows);
      setDcRows(cachedDcRows);
      setNtRows(cachedNtRows);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [ntRes, otRes, dcRes] = await Promise.all([
        cachedNtRows ? Promise.resolve(null) : fetch("/bible/ka/_search-nt.json"),
        cachedOtRows ? Promise.resolve(null) : fetch("/bible/ka/_search-ot.json"),
        cachedDcRows ? Promise.resolve(null) : fetch("/bible/ka/_search-dc.json"),
      ]);
      if (ntRes) {
        if (!ntRes.ok) throw new Error(`NT corpus HTTP ${ntRes.status}`);
        cachedNtRows = (await ntRes.json()) as ConcordanceCorpusRow[];
      }
      if (otRes) {
        if (!otRes.ok) throw new Error(`OT corpus HTTP ${otRes.status}`);
        cachedOtRows = (await otRes.json()) as ConcordanceCorpusRow[];
      }
      if (dcRes) {
        if (!dcRes.ok) throw new Error(`DC corpus HTTP ${dcRes.status}`);
        cachedDcRows = (await dcRes.json()) as ConcordanceCorpusRow[];
      }
      setNtRows(cachedNtRows);
      setOtRows(cachedOtRows);
      setDcRows(cachedDcRows);
    } catch (e) {
      setError(
        lang === "ka"
          ? "კონკორდანსის ბაზის ჩატვირთვა ვერ მოხერხდა."
          : `Failed to load concordance index (${e instanceof Error ? e.message : "error"}).`
      );
    } finally {
      setLoading(false);
    }
  }, [lang]);

  useEffect(() => {
    if (query.trim().length >= 2 && (!otRows || !dcRows || !ntRows) && !loading) {
      void ensureCorpusLoaded();
    }
  }, [query, otRows, dcRows, ntRows, loading, ensureCorpusLoaded]);

  const result = useMemo(() => {
    if (!otRows || !dcRows || !ntRows || query.trim().length < 2) return null;
    return runConcordanceSearch(otRows, ntRows, query, {
      scope,
      bookCodeFilter: bookFilter,
      maxHits: 150,
      dcRows,
    });
  }, [otRows, dcRows, ntRows, query, scope, bookFilter]);

  const top12Books = useMemo(() => result?.topBooks.slice(0, 12) ?? [], [result]);
  const maxBookCount = top12Books[0]?.count ?? 1;

  const handleSelectTerm = (term: string) => {
    setBookFilter(null);
    setVisibleLimit(30);
    setQuery(term);
    if (!otRows || !dcRows || !ntRows) void ensureCorpusLoaded();
  };

  const handleJumpToVerse = (bookCode: string, chapter: number, verse: number) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("logos-bible-jump", {
          detail: { bookCode, chapter, verse },
        })
      );
      const readerEl = document.getElementById("reading-full-bible");
      if (readerEl) {
        readerEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const otPct =
    result && result.totalMatches > 0
      ? Math.round((result.otMatches / result.totalMatches) * 100)
      : 0;
  const dcPct =
    result && result.totalMatches > 0
      ? Math.round((result.dcMatches / result.totalMatches) * 100)
      : 0;
  const ntPct =
    result && result.totalMatches > 0 ? Math.max(0, 100 - otPct - dcPct) : 0;

  return (
    <section
      id="reading-concordance"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? "სრულტექსტოვანი კონკორდანსი · 35,821 მუხლი · 77 წიგნი · 1,344 თავი"
              : "FULL-TEXT CONCORDANCE · 35,821 VERSES · 77 BOOKS · 1,344 CHAPTERS"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "ბიბლიური სიტყვების კონკორდანსი და სიხშირის ატლასი"
              : "Biblical Word Concordance & Frequency Atlas"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "მოძებნე ნებისმიერი ქართული სიტყვა ან ფუძე 77-ვე წიგნში (ძველი, დეუტეროკანონი და ახალი აღთქმა), ნახე წიგნების მიხედვით განაწილების დიაგრამა და 1 კლიკით გადადი ზუსტ მუხლზე."
              : "Search any Georgian word or root across all 35,821 verses (77 Orthodox canon books), inspect per-book frequency bars, and jump straight to the verse in the full Bible reader."}
          </p>
        </div>

        {/* Scope pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "ALL", ka: "მთელი 77 წიგნი", en: "All 77 Books" },
              { id: "OT", ka: "ძველი აღთქმა", en: "Old Testament" },
              { id: "DC", ka: "დეუტერო.", en: "Deuterocanon" },
              { id: "NT", ka: "ახალი აღთქმა", en: "New Testament" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setScope(item.id);
                setBookFilter(null);
              }}
              className={`btn-ed-chip ${
                scope === item.id
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : ""
              }`}
            >
              {lang === "ka" ? item.ka : item.en}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar & Curated Chips */}
      <div className="mt-4 space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setBookFilter(null);
              setVisibleLimit(30);
            }}
            placeholder={
              lang === "ka"
                ? "ჩაწერე სიტყვა ან ფუძე (მაგ. სიყვარულ, ნათელ, სიბრძნ, მშვიდობ)..."
                : "Type a Georgian word or root (e.g. სიყვარულ, ნათელ, სიბრძნ)..."
            }
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setBookFilter(null);
              }}
              className="btn-ed-secondary shrink-0 px-4"
            >
              {lang === "ka" ? "გასუფთავება" : "Clear"}
            </button>
          )}
        </div>

        {/* Curated Theological Roots */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka" ? "საკვანძო ცნებები:" : "Key Terms:"}
          </span>
          {CONCORDANCE_CURATED_TERMS.map((term) => {
            const active = query.trim().toLowerCase() === term.ka.toLowerCase();
            return (
              <button
                key={term.ka}
                type="button"
                onClick={() => handleSelectTerm(term.ka)}
                className={`btn-ed-chip text-[11.5px] ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : ""
                }`}
              >
                {term.ka}
                {lang === "en" ? ` (${term.labelEn})` : ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading / Error */}
      {loading && (
        <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-5 text-center text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "იტვირთება 77 წიგნის (35,821 მუხლის) კონკორდანსი..."
            : "Loading 77-book (35,821-verse) Georgian Bible concordance..."}
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[13px] text-red-400">
          {error}
        </div>
      )}

      {/* Results + Frequency Chart */}
      {result && !loading && (
        <div className="mt-5 space-y-5">
          {/* Metrics Row */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "სულ მუხლი" : "Total Matches"}
              </div>
              <div className="mt-1 font-mono text-[22px] font-semibold tabular-nums text-[var(--accent)]">
                {result.totalMatches.toLocaleString()}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "წიგნები" : "Books Matched"}
              </div>
              <div className="mt-1 font-mono text-[22px] font-semibold tabular-nums text-[var(--text-primary)]">
                {result.booksMatched} / 77
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "ძველი აღთქმა" : "Old Testament"}
              </div>
              <div className="mt-1 font-mono text-[20px] font-semibold tabular-nums text-[var(--text-primary)]">
                {result.otMatches.toLocaleString()}{" "}
                <span className="text-[11px] font-normal text-[var(--text-muted)]">({otPct}%)</span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "დეუტეროკანონი" : "Deuterocanon"}
              </div>
              <div className="mt-1 font-mono text-[20px] font-semibold tabular-nums text-[var(--text-primary)]">
                {result.dcMatches.toLocaleString()}{" "}
                <span className="text-[11px] font-normal text-[var(--text-muted)]">({dcPct}%)</span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "ახალი აღთქმა" : "New Testament"}
              </div>
              <div className="mt-1 font-mono text-[20px] font-semibold tabular-nums text-[var(--text-primary)]">
                {result.ntMatches.toLocaleString()}{" "}
                <span className="text-[11px] font-normal text-[var(--text-muted)]">({ntPct}%)</span>
              </div>
            </div>
          </div>

          {/* Per-Book Frequency Bar Chart */}
          {top12Books.length > 0 && (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {lang === "ka"
                    ? "სიხშირის განაწილება წიგნების მიხედვით (დააკლიკე ფილტრისთვის)"
                    : "FREQUENCY BY BOOK — CLICK ANY BAR TO FILTER"}
                </div>
                {bookFilter && (
                  <button
                    type="button"
                    onClick={() => setBookFilter(null)}
                    className="btn-ed-ghost text-[11px] text-[var(--accent)]"
                  >
                    {lang === "ka" ? "წიგნის ფილტრის მოხსნა ×" : "Clear book filter ×"}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {top12Books.map((bin) => {
                  const pct = Math.max(6, Math.round((bin.count / maxBookCount) * 100));
                  const isSelected = bookFilter === bin.bookCode;
                  return (
                    <button
                      key={bin.bookCode}
                      type="button"
                      onClick={() =>
                        setBookFilter((prev) => (prev === bin.bookCode ? null : bin.bookCode))
                      }
                      className={`group flex items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors ${
                        isSelected
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-border)]"
                      }`}
                    >
                      <div className="w-28 shrink-0 truncate text-[12px] font-medium text-[var(--text-primary)]">
                        {lang === "ka" ? bin.bookKa : bin.bookEn}
                      </div>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor:
                              bin.testament === "NT"
                                ? "var(--accent)"
                                : bin.testament === "DC"
                                  ? "var(--accent)"
                                  : "var(--text-secondary)",
                            opacity: bin.testament === "DC" ? 0.55 : 1,
                          }}
                        />
                      </div>
                      <span className="w-10 shrink-0 text-right font-mono text-[11.5px] tabular-nums text-[var(--text-secondary)]">
                        {bin.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Verse Results List */}
          {result.hits.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-6 text-center text-[13px] text-[var(--text-secondary)]">
              {lang === "ka"
                ? `„${result.query}“ არ მოიძებნა — სცადე სიტყვის ფუძე (მაგ. „სიყვარულ“, „ნათელ“, „სიბრძნ“).`
                : `No verses matched "${result.query}". Try a shorter Georgian root.`}
            </div>
          ) : (
            <div className="space-y-2">
              {result.hits.slice(0, visibleLimit).map((hit, idx) => (
                <div
                  key={`${hit.bookCode}-${hit.chapter}-${hit.verse}-${idx}`}
                  className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 sm:flex-row sm:items-start"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                        {lang === "ka" ? hit.bookKa : hit.bookEn} {hit.chapter}:{hit.verse}
                      </span>
                      <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[9.5px] uppercase text-[var(--text-muted)]">
                        {hit.testament === "OT"
                          ? lang === "ka"
                            ? "ძვ. აღთქმა"
                            : "OT"
                          : hit.testament === "DC"
                            ? lang === "ka"
                              ? "დეუტერო."
                              : "DC"
                            : lang === "ka"
                              ? "ახ. აღთქმა"
                              : "NT"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                      {splitHighlightSegments(hit.text, result.query).map((seg, i) =>
                        seg.match ? (
                          <mark
                            key={i}
                            className="rounded bg-[var(--accent-soft)] px-0.5 font-medium text-[var(--accent)]"
                          >
                            {seg.text}
                          </mark>
                        ) : (
                          <React.Fragment key={i}>{seg.text}</React.Fragment>
                        )
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleJumpToVerse(hit.bookCode, hit.chapter, hit.verse)}
                    className="btn-ed-secondary shrink-0 self-start text-[11.5px]"
                  >
                    {lang === "ka" ? "გახსნა ბიბლიაში →" : "Open in Bible →"}
                  </button>
                </div>
              ))}

              {result.hits.length > visibleLimit && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((v) => v + 30)}
                    className="btn-ed-secondary"
                  >
                    {lang === "ka"
                      ? `კიდევ ჩვენება (${visibleLimit} / ${result.hits.length})`
                      : `Show more (${visibleLimit} / ${result.hits.length})`}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
