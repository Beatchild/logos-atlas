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
    <section
      id="encyclopedia-100"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? "ენციკლოპედიური ლექსიკონი · 100 ფუძე-ცნება · 6 სფერო"
              : "GRAND ENCYCLOPEDIA · 100 CORE CONCEPTS · 6 DISCIPLINES"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
            {lang === "ka"
              ? "თეოლოგიის, ფილოსოფიისა და ქართული კულტურის 100 ცნება"
              : "100 Key Concepts of Theology, Philosophy & Georgian Culture"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            {lang === "ka"
              ? "მოძებნე ნებისმიერი ტერმინი ბერძნული, ებრაული, ლათინური ან ძველი ქართული ორიგინალით და გადადი პირდაპირ ატლასის შესაბამის კვანძზე."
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
          className="w-full rounded-md border border-white/[0.12] bg-[#09090B] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-[#E5A95C] sm:w-64"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {CATEGORY_META.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setCategory(cat.id);
              setPage(1);
            }}
            className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
              category === cat.id
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/20 hover:text-white"
            }`}
          >
            {lang === "ka" ? cat.ka : cat.en}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      {pageItems.length === 0 ? (
        <p className="py-10 text-center text-sm text-zinc-400">
          {lang === "ka" ? "ამ საძიებო სიტყვით ცნება ვერ მოიძებნა." : "No concepts match your query."}
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#09090B] p-4 transition-colors hover:border-white/[0.18]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-base font-medium text-white">
                    {lang === "ka" ? item.ka : item.en}
                  </h3>
                  <span className="shrink-0 rounded bg-[#E5A95C]/10 px-2 py-0.5 font-mono text-[10px] text-[#E5A95C]">
                    {item.original}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  {lang === "ka" ? item.defKa : item.defEn}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
                <span className="font-mono text-[10px] text-zinc-500">
                  {lang === "ka" ? item.en : item.ka}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(item.nodeId);
                  }}
                  className="font-mono text-[10px] text-[#E5A95C] hover:underline"
                >
                  {lang === "ka" ? "ატლასზე →" : "Atlas →"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-md border border-white/[0.1] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-zinc-300 hover:text-white disabled:opacity-30"
          >
            ← {lang === "ka" ? "წინა" : "Prev"}
          </button>
          <span className="font-mono text-xs tabular-nums text-zinc-400">
            {safePage} / {totalPages} · {filtered.length} {lang === "ka" ? "ცნება" : "terms"}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-md border border-white/[0.1] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-zinc-300 hover:text-white disabled:opacity-30"
          >
            {lang === "ka" ? "შემდეგი" : "Next"} →
          </button>
        </div>
      )}
    </section>
  );
}
