"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAtlas } from "@/state/AtlasContext";
import {
  PATRISTIC_CATENA_FATHERS,
  type CatenaSense,
} from "@/data/knowledge/patristic-catena";
import {
  filterCatenaPassages,
  formatCatenaRef,
  getCatenaFather,
  getCatenaStats,
} from "@/domain/patristicCatena";

type BibleBookPayload = Record<string, Record<string, string>>;

const bibleBookCache = new Map<string, BibleBookPayload>();

const SENSE_LABELS: Record<CatenaSense, { ka: string; en: string }> = {
  literal: { ka: "ისტორიულ-ლიტერალური", en: "Literal / Historical" },
  typological: { ka: "ტიპოლოგიური", en: "Typological" },
  allegorical: { ka: "ალეგორიული", en: "Allegorical" },
  moral: { ka: "ზნეობრივი", en: "Moral / Ethical" },
  anagogical: { ka: "ანაგოგიური", en: "Anagogical / Mystical" },
};

export function PatristicCatenaStudio() {
  const { lang } = useAtlas();
  const [testament, setTestament] = useState<"ALL" | "OT" | "DC" | "NT">("ALL");
  const [sense, setSense] = useState<CatenaSense | "ALL">("ALL");
  const [fatherId, setFatherId] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>("catena-jhn-1-1");
  const [scriptureVerses, setScriptureVerses] = useState<Array<{ num: number; text: string }>>([]);
  const [loadingScripture, setLoadingScripture] = useState<boolean>(false);

  const stats = useMemo(() => getCatenaStats(), []);

  const filteredPassages = useMemo(
    () => filterCatenaPassages({ fatherId, testament, sense, query }),
    [fatherId, testament, sense, query]
  );

  const activePassage = useMemo(() => {
    if (filteredPassages.length === 0) return null;
    return filteredPassages.find((p) => p.id === selectedId) ?? filteredPassages[0];
  }, [filteredPassages, selectedId]);

  useEffect(() => {
    if (!activePassage) {
      setScriptureVerses([]);
      return;
    }
    let cancelled = false;
    const { bookCode, chapter, verseStart, verseEnd } = activePassage;

    const extract = (payload: BibleBookPayload) => {
      const chMap = payload[String(chapter)] ?? {};
      const out: Array<{ num: number; text: string }> = [];
      for (let v = verseStart; v <= verseEnd; v++) {
        const text = chMap[String(v)];
        if (text) out.push({ num: v, text });
      }
      return out;
    };

    const cached = bibleBookCache.get(bookCode);
    if (cached) {
      setScriptureVerses(extract(cached));
      setLoadingScripture(false);
      return;
    }

    setLoadingScripture(true);
    fetch(`/bible/ka/${bookCode}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: BibleBookPayload | null) => {
        if (cancelled) return;
        if (json && typeof json === "object") {
          bibleBookCache.set(bookCode, json);
          setScriptureVerses(extract(json));
        } else {
          setScriptureVerses([]);
        }
      })
      .catch(() => {
        if (!cancelled) setScriptureVerses([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingScripture(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activePassage]);

  const handleJumpToBible = (bookCode: string, chapter: number, verse: number) => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("logos-bible-jump", {
        detail: { bookCode, chapter, verse },
      })
    );
    const readerEl = document.getElementById("reading-full-bible");
    if (readerEl) {
      readerEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="reading-patristic-catena"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? `პატრისტიკული კატენა · ${stats.totalPassages} საკვანძო მონაკვეთი · ${stats.totalEntries} კომენტარი · ${stats.totalFathers} წმ. მამა`
              : `PATRISTIC CATENA · ${stats.totalPassages} LANDMARK PASSAGES · ${stats.totalEntries} COMMENTARIES · ${stats.totalFathers} CHURCH FATHERS`}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "წმინდა მამათა ოქროს ჯაჭვი (Catena Patrum)"
              : "Golden Chain of the Church Fathers (Catena Patrum)"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "წაიკითხე წმინდა წერილის საკვანძო მუხლები IV–XIV საუკუნეების ეკლესიის მამების (ოქროპირი, ბასილი, გრიგოლ ნოსელი, ათანასე, ეფრემ ასური, მაქსიმე, ავგუსტინე, გიორგი მთაწმინდელი) პარალელური განმარტებებით."
              : "Read landmark passages across the Old Testament, Deuterocanon, and New Testament alongside parallel 4th–14th century patristic exegesis from East, West, and Athonite Georgia."}
          </p>
        </div>

        {/* Testament Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "ALL", ka: "ყველა (18)", en: "All (18)" },
              { id: "OT", ka: "ძვ. აღთქმა", en: "OT" },
              { id: "DC", ka: "დეუტერო.", en: "DC" },
              { id: "NT", ka: "ახ. აღთქმა", en: "NT" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTestament(item.id)}
              className={`btn-ed-chip ${
                testament === item.id
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : ""
              }`}
            >
              {lang === "ka" ? item.ka : item.en}
            </button>
          ))}
        </div>
      </div>

      {/* Search + Sense Filter + Father Filter */}
      <div className="mt-4 space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "ka"
                ? "ძებნა თემით, მამით ან ტრაქტატით (მაგ. თეოზისი, თაბორი, ჰექსაემერონი, სიბრძნე)..."
                : "Search by theme, Father, or treatise (e.g. theosis, Tabor, Hexaemeron, wisdom)..."
            }
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none"
          />
          {(query || fatherId || sense !== "ALL" || testament !== "ALL") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFatherId(null);
                setSense("ALL");
                setTestament("ALL");
              }}
              className="btn-ed-secondary shrink-0 px-4 text-[12px]"
            >
              {lang === "ka" ? "ფილტრების გასუფთავება" : "Reset Filters"}
            </button>
          )}
        </div>

        {/* Exegetical Sense Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka" ? "ეგზეგეზის შრე:" : "Exegetical Sense:"}
          </span>
          <button
            type="button"
            onClick={() => setSense("ALL")}
            className={`btn-ed-chip text-[11px] ${
              sense === "ALL"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka" ? "ყველა" : "All"}
          </button>
          {(Object.keys(SENSE_LABELS) as CatenaSense[]).map((sKey) => (
            <button
              key={sKey}
              type="button"
              onClick={() => setSense(sKey)}
              className={`btn-ed-chip text-[11px] ${
                sense === sKey
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : ""
              }`}
            >
              {lang === "ka" ? SENSE_LABELS[sKey].ka : SENSE_LABELS[sKey].en}
            </button>
          ))}
        </div>

        {/* 12 Church Fathers Strip */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka" ? "წმ. მამა:" : "Father:"}
          </span>
          {PATRISTIC_CATENA_FATHERS.map((f) => {
            const count = stats.fatherCounts.get(f.id) ?? 0;
            const active = fatherId === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFatherId(active ? null : f.id)}
                className={`btn-ed-chip text-[11px] ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : ""
                }`}
              >
                {lang === "ka" ? f.nameKa : f.nameEn}{" "}
                <span className="font-mono text-[10px] opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split-Pane Layout */}
      {filteredPassages.length === 0 ? (
        <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-8 text-center text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ამ ფილტრით კატენის მონაკვეთები არ მოიძებნა — გაასუფთავე ფილტრი."
            : "No Catena passages match the active filters."}
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Passage Rail */}
          <div className="space-y-1.5 lg:col-span-4 lg:max-h-[760px] lg:overflow-y-auto lg:pr-1">
            {filteredPassages.map((p) => {
              const isSelected = activePassage?.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full rounded-xl border px-3.5 py-3 text-left transition-colors ${
                    isSelected
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-border)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold text-[var(--accent)]">
                      {formatCatenaRef(p, lang)}
                    </span>
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[9.5px] tabular-nums text-[var(--text-muted)]">
                      {p.entries.length} {lang === "ka" ? "მამა" : "Fathers"}
                    </span>
                  </div>
                  <div className="mt-1 text-[13px] font-medium leading-snug text-[var(--text-primary)]">
                    {lang === "ka" ? p.titleKa : p.titleEn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Real Georgian Scripture + Golden Chain of Fathers */}
          {activePassage && (
            <div className="space-y-4 lg:col-span-8">
              {/* Scripture Anchor Box */}
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:p-5">
                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                        {formatCatenaRef(activePassage, lang)}
                      </span>
                      <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[9.5px] uppercase text-[var(--text-muted)]">
                        {activePassage.testament === "OT"
                          ? lang === "ka"
                            ? "ძველი აღთქმა"
                            : "Old Testament"
                          : activePassage.testament === "DC"
                            ? lang === "ka"
                              ? "დეუტეროკანონი"
                              : "Deuterocanon"
                            : lang === "ka"
                              ? "ახალი აღთქმა"
                              : "New Testament"}
                      </span>
                    </div>
                    <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)] md:text-[20px]">
                      {lang === "ka" ? activePassage.titleKa : activePassage.titleEn}
                    </h3>
                    <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)]">
                      {lang === "ka" ? activePassage.themeKa : activePassage.themeEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleJumpToBible(
                        activePassage.bookCode,
                        activePassage.chapter,
                        activePassage.verseStart
                      )
                    }
                    className="btn-ed-secondary shrink-0 self-start text-[11.5px]"
                  >
                    {lang === "ka" ? "გახსნა ბიბლიაში →" : "Open in Bible →"}
                  </button>
                </div>

                {/* Live Georgian Scripture Text */}
                <div className="mt-3 max-h-48 overflow-y-auto pr-1">
                  {loadingScripture ? (
                    <div className="font-mono text-[11.5px] text-[var(--text-muted)]">
                      {lang === "ka" ? "იტვირთება ბიბლიური ტექსტი..." : "Loading Georgian Scripture..."}
                    </div>
                  ) : scriptureVerses.length > 0 ? (
                    <div className="space-y-1.5 font-serif text-[14px] leading-relaxed text-[var(--text-primary)]">
                      {scriptureVerses.map((v) => (
                        <p key={v.num}>
                          <span className="mr-1.5 font-mono text-[10.5px] font-semibold text-[var(--accent)]">
                            {v.num}
                          </span>
                          {v.text}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div className="font-mono text-[11.5px] text-[var(--text-muted)]">
                      {lang === "ka" ? "ტექსტის სანახავად დააჭირე „გახსნა ბიბლიაში“." : "Click Open in Bible to inspect verses."}
                    </div>
                  )}
                </div>
              </div>

              {/* Golden Chain Entries */}
              <div className="space-y-3">
                {activePassage.entries.map((entry, idx) => {
                  const father = getCatenaFather(entry.fatherId);
                  return (
                    <article
                      key={entry.id}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10.5px] font-semibold tabular-nums text-[var(--accent)]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                            {father
                              ? lang === "ka"
                                ? father.nameKa
                                : father.nameEn
                              : entry.fatherId}
                          </span>
                          {father && (
                            <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                              {lang === "ka" ? father.centuryKa : father.centuryEn} ({father.years})
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--text-secondary)]">
                            {lang === "ka"
                              ? SENSE_LABELS[entry.sense].ka
                              : SENSE_LABELS[entry.sense].en}
                          </span>
                          {father && (
                            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--text-muted)]">
                              {lang === "ka" ? father.schoolKa : father.schoolEn}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">
                        {lang === "ka" ? `წყარო: ${entry.workKa}` : `Source: ${entry.workEn}`}
                      </div>

                      <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                        {lang === "ka" ? entry.commentaryKa : entry.commentaryEn}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                        <span className="text-[12px] font-medium text-[var(--accent)]">
                          {lang === "ka" ? entry.keyInsightKa : entry.keyInsightEn}
                        </span>
                        {father?.atlasNodeId && (
                          <Link
                            href={`/node/${father.atlasNodeId}`}
                            className="font-mono text-[10.5px] text-[var(--text-secondary)] underline-offset-2 hover:text-[var(--accent)] hover:underline"
                          >
                            {lang === "ka" ? "ატლასის დოსიე →" : "Atlas Dossier →"}
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
