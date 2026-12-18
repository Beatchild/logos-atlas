"use client";

import React, { useMemo, useState } from "react";
import {
  ENCYCLOPEDIA_100,
  type EncyclopediaCategory,
} from "@/data/knowledge/encyclopedia-100";
import { useAtlas } from "@/state/AtlasContext";

const CATEGORY_META: Array<{ id: "all" | EncyclopediaCategory; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (100)", en: "All (100)" },
  { id: "theology", ka: "ღვთისმეტყველება", en: "Theology" },
  { id: "patristics", ka: "პატრისტიკა", en: "Patristics" },
  { id: "philosophy", ka: "ფილოსოფია", en: "Philosophy" },
  { id: "liturgy", ka: "ლიტურგიკა", en: "Liturgy" },
  { id: "georgia", ka: "საქართველო", en: "Georgia" },
  { id: "ethics", ka: "ეთიკა და მეცნიერება", en: "Ethics & Science" },
];

const PAGE_SIZE = 12;

export function Encyclopedia100View() {
  const { lang, setLens, selectNode } = useAtlas();
  const [category, setCategory] = useState<"all" | EncyclopediaCategory>("all");
  const [query, setQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENCYCLOPEDIA_100.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.ka.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.original.toLowerCase().includes(q) ||
        item.defKa.toLowerCase().includes(q) ||
        item.defEn.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section id="encyclopedia-100" className="pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ენციკლოპედიური ლექსიკონი · 100 ფუძე-ცნება · 6 სფერო"
              : "Grand Encyclopedia · 100 Core Concepts · 6 Disciplines"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "თეოლოგიის, ფილოსოფიისა და ქართული კულტურის 100 ცნება"
              : "100 Key Concepts of Theology, Philosophy & Georgian Culture"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "მოძებნე ნებისმიერი ტერმინი ბერძნული, ებრაული, ლათინური ან ძველი ქართული ორიგინალით და გადადი პირდაპირ ატლასზე."
              : "Search 100 foundational terms with Greek, Hebrew, Latin, and Old Georgian originals—each linked directly into the Atlas."}
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          placeholder={lang === "ka" ? "ძიება 100 ცნებაში..." : "Search 100 concepts..."}
          className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-64"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {CATEGORY_META.map((cat) => (
          <button
            key={cat.id}
            type="button"
            data-active={category === cat.id ? "true" : "false"}
            onClick={() => {
              setCategory(cat.id);
              setPage(1);
            }}
            className="btn-ed-chip"
          >
            {lang === "ka" ? cat.ka : cat.en}
          </button>
        ))}
      </div>

      {/* Clean Hairline Editorial Grid */}
      {pageItems.length === 0 ? (
        <p className="py-10 text-center text-sm text-[var(--text-muted)]">
          {lang === "ka" ? "ამ საძიებო სიტყვით ცნება ვერ მოიძებნა." : "No concepts match your query."}
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-[16.5px] font-medium text-[var(--text-primary)]">
                    {lang === "ka" ? item.ka : item.en}
                  </h3>
                  <span className="shrink-0 font-mono-num text-[11px] text-[var(--accent)]">
                    {item.original}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? item.defKa : item.defEn}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between pt-2">
                <span className="text-[11px] text-[var(--text-muted)]">
                  {lang === "ka" ? item.en : item.ka}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(item.nodeId);
                  }}
                  className="btn-ed-ghost h-7 px-2 text-xs text-[var(--accent)]"
                >
                  {lang === "ka" ? "ატლასში" : "Atlas"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="btn-ed-ghost disabled:opacity-30"
          >
            {lang === "ka" ? "წინა" : "Previous"}
          </button>
          <span className="font-mono-num text-xs text-[var(--text-muted)]">
            {safePage} / {totalPages} · {filtered.length} {lang === "ka" ? "ცნება" : "terms"}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="btn-ed-chip disabled:opacity-30"
          >
            {lang === "ka" ? "შემდეგი" : "Next"}
          </button>
        </div>
      )}
    </section>
  );
}
