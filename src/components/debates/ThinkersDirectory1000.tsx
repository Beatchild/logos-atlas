"use client";

import React, { useMemo, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  ALL_DIRECTORY_THINKERS,
  DIRECTORY_TARGET_COUNT,
} from "@/data/thinkers-archive";
import type { ThinkerField } from "@/data/thinkers-archive/types";
import type { EraId } from "@/domain/types";

const FIELD_LABELS: Record<ThinkerField | "all", { ka: string; en: string }> = {
  all: { ka: "ყველა სფერო", en: "All Fields" },
  georgia: { ka: "საქართველო", en: "Georgia" },
  theology: { ka: "თეოლოგია", en: "Theology" },
  philosophy: { ka: "ფილოსოფია", en: "Philosophy" },
  science: { ka: "მეცნიერება", en: "Science" },
  literature: { ka: "ლიტერატურა", en: "Literature" },
  "art-music": { ka: "ხელოვნება & მუსიკა", en: "Art & Music" },
  statecraft: { ka: "სახელმწიფო & ეთიკა", en: "Statecraft & Ethics" },
};

const ERA_FILTERS: Array<{ id: EraId | "all"; ka: string; en: string }> = [
  { id: "all", ka: "ყველა ეპოქა", en: "All Eras" },
  { id: "ot", ka: "ძვ. აღთქმა", en: "Old Test." },
  { id: "antiquity", ka: "ანტიკურობა", en: "Antiquity" },
  { id: "nt", ka: "ახ. აღთქმა", en: "New Test." },
  { id: "patristic", ka: "მამები & შუა სს.", en: "Patristic & Med." },
  { id: "modern", ka: "ახალი დრო", en: "Modern" },
];

const PAGE_SIZE = 24;

/**
 * Scalable 1,000-Thinker Global & Georgian Prosopography Directory.
 * Instant search, era & discipline filters, pagination, and 1-click Atlas linking.
 */
export function ThinkersDirectory1000() {
  const { lang, selectNode, setLens } = useAtlas();
  const [query, setQuery] = useState("");
  const [era, setEra] = useState<EraId | "all">("all");
  const [field, setField] = useState<ThinkerField | "all">("all");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_DIRECTORY_THINKERS.filter((t) => {
      if (era !== "all" && t.era !== era) return false;
      if (field !== "all" && t.field !== field) return false;
      if (!q) return true;
      return (
        t.ka.name.toLowerCase().includes(q) ||
        t.en.name.toLowerCase().includes(q) ||
        t.ka.role.toLowerCase().includes(q) ||
        t.en.role.toLowerCase().includes(q) ||
        t.year.toLowerCase().includes(q)
      );
    });
  }, [query, era, field]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visible = filtered.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);
  const progressPct = Math.min(
    100,
    Math.round((ALL_DIRECTORY_THINKERS.length / DIRECTORY_TARGET_COUNT) * 100)
  );

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? `დიდი პროსოპოგრაფიული ბაზა · ${ALL_DIRECTORY_THINKERS.length} / ${DIRECTORY_TARGET_COUNT} მოაზროვნე`
              : `Grand Prosopography Archive · ${ALL_DIRECTORY_THINKERS.length} / ${DIRECTORY_TARGET_COUNT} Thinkers`}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka"
              ? "მოაზროვნეთა დიდი კატალოგი (გზა 1,000-მდე)"
              : "Grand Directory of Thinkers (Road to 1,000)"}
          </h2>
          <p className="mt-1 max-w-[68ch] text-[13px] leading-[1.6] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "მოძებნე სახელით, ეპოქით ან სფეროთი — 124 ძირითადი ატლასის კვანძი + გაფართოებული ისტორიული არქივი, თითოეული დაკავშირებული ატლასთან."
              : "Search by name, era, or discipline across 124 core Atlas nodes plus our expanding historical archive—every entry linked into the live graph."}
          </p>
        </div>

        {/* 1,000-thinker expansion progress pill */}
        <div className="w-full max-w-[220px] shrink-0 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5">
          <div className="flex items-center justify-between font-mono-num text-[10px]">
            <span className="text-[var(--text-muted)]">
              {lang === "ka" ? "ბაზის ზრდა" : "Archive Growth"}
            </span>
            <span className="font-semibold text-[var(--accent-bright)]">
              {ALL_DIRECTORY_THINKERS.length} / 1,000
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
            <div
              className="h-full bg-[var(--accent)]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Search + Era & Field Filters */}
      <div className="mt-4 space-y-3">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder={
              lang === "ka"
                ? "ძიება: მაგ. ვაჟა, ტოლკინი, ეკჰარტი, გალაკტიონი, აინშტაინი..."
                : "Search: e.g. Tolkien, Vazha, Eckhart, Einstein, Rublev..."
            }
            className="flex-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[13.5px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
          />

          <select
            value={era}
            onChange={(e) => {
              setEra(e.target.value as EraId | "all");
              setPage(0);
            }}
            className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-[12.5px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
          >
            {ERA_FILTERS.map((ef) => (
              <option key={ef.id} value={ef.id}>
                {ef[lang]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(FIELD_LABELS) as Array<ThinkerField | "all">).map((f) => {
            const active = field === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setField(f);
                  setPage(0);
                }}
                className={`tactile-press cursor-pointer rounded-[5px] border px-2.5 py-1 text-[11.5px] ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {FIELD_LABELS[f][lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-3.5 flex items-center justify-between font-mono-num text-[10.5px] text-[var(--text-muted)]">
        <span>
          {lang === "ka"
            ? `ნაპოვნია: ${filtered.length} მოაზროვნე`
            : `Showing ${filtered.length} thinkers`}
        </span>
        <span>
          {safePage + 1} / {totalPages}
        </span>
      </div>

      {/* Paginated 24-card Grid */}
      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((t) => (
          <article
            key={t.id}
            className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                <span className="font-semibold text-[var(--accent-bright)]">{t.year}</span>
                <span className="text-[var(--text-muted)]">
                  {t.isCore
                    ? lang === "ka"
                      ? "★ ატლასის კვანძი"
                      : "★ Core Node"
                    : FIELD_LABELS[t.field][lang]}
                </span>
              </div>
              <h3 className="font-display mt-1 text-[16px] leading-snug font-semibold text-[var(--text-primary)]">
                {t[lang].name}
              </h3>
              <p className="mt-1 text-[12px] leading-[1.55] text-[var(--text-secondary)]">
                {t[lang].role}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(t.linkedNodeId);
              }}
              className="mt-2.5 self-start cursor-pointer font-mono-num text-[10px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
            >
              {t.isCore
                ? lang === "ka"
                  ? "გახსენი ატლასში →"
                  : "Open in Atlas →"
                : lang === "ka"
                  ? "დაკავშირებული კვანძი →"
                  : "Linked Atlas Node →"}
            </button>
          </article>
        ))}
      </div>

      {/* Clean Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="tactile-press cursor-pointer rounded-[5px] border border-[var(--border-hairline)] px-3 py-1 text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40"
          >
            ← {lang === "ka" ? "წინა" : "Prev"}
          </button>
          <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
            {safePage + 1} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="tactile-press cursor-pointer rounded-[5px] border border-[var(--border-hairline)] px-3 py-1 text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40"
          >
            {lang === "ka" ? "შემდეგი" : "Next"} →
          </button>
        </div>
      )}
    </section>
  );
}
