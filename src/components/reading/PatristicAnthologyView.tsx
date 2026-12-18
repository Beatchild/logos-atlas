"use client";

import React, { useMemo, useState } from "react";
import {
  PATRISTIC_ANTHOLOGY_60,
  type PatristicTheme,
} from "@/data/knowledge/patristic-anthology-60";
import { downloadVersePosterPng } from "@/domain/versePosterExport";
import { useAtlas } from "@/state/AtlasContext";

const THEME_TABS: Array<{ id: "all" | PatristicTheme; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (60)", en: "All (60)" },
  { id: "prayer", ka: "ლოცვა (10)", en: "Prayer (10)" },
  { id: "freedom", ka: "თავისუფლება (10)", en: "Freedom (10)" },
  { id: "mercy", ka: "მოწყალება (10)", en: "Mercy (10)" },
  { id: "silence", ka: "სიჩუმე (10)", en: "Silence (10)" },
  { id: "art", ka: "ხელოვნება (10)", en: "Beauty & Art (10)" },
  { id: "science", ka: "მეცნიერება (10)", en: "Cosmos & Science (10)" },
];

export function PatristicAnthologyView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [theme, setTheme] = useState<"all" | PatristicTheme>("all");
  const [query, setQuery] = useState<string>("");
  const [activeId, setActiveId] = useState<string>(PATRISTIC_ANTHOLOGY_60[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PATRISTIC_ANTHOLOGY_60.filter((item) => {
      if (theme !== "all" && item.theme !== theme) return false;
      if (!q) return true;
      return (
        item.authorKa.toLowerCase().includes(q) ||
        item.authorEn.toLowerCase().includes(q) ||
        item.workKa.toLowerCase().includes(q) ||
        item.quoteKa.toLowerCase().includes(q) ||
        item.meaningKa.toLowerCase().includes(q)
      );
    });
  }, [theme, query]);

  const active =
    visible.find((x) => x.id === activeId) ?? visible[0] ?? PATRISTIC_ANTHOLOGY_60[0];

  function handleCopy() {
    const text = `${lang === "ka" ? active.quoteKa : active.quoteEn} — ${
      lang === "ka" ? active.authorKa : active.authorEn
    } (${lang === "ka" ? active.workKa : active.workEn})`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section
      id="reading-patristic-anthology"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "პატრისტიკის ანთოლოგია · 60 პირველწყარო · II–XV საუკუნეები"
              : "Patristic Anthology · 60 Primary Sources · 2nd–15th Centuries"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "წმინდა მამებისა და ქართველი მოაზროვნეების 60 პირველწყარო"
              : "60 Primary Texts of the Church Fathers & Georgian Masters"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "წაიკითხე წმინდა მამების ორიგინალური სიტყვები ლოცვაზე, თავისუფლებაზე, მოწყალებაზე, სიჩუმეზე, ხელოვნებასა და მეცნიერებაზე."
              : "Explore sixty authentic patristic passages on prayer, human dignity, mercy, stillness, sacred beauty, and scientific wonder."}
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "ka" ? "ძიება 60 წყაროში..." : "Search 60 sources..."}
          className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-60"
        />
      </div>

      {/* Theme Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {THEME_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            data-active={theme === t.id ? "true" : "false"}
            onClick={() => setTheme(t.id)}
            className="btn-ed-chip"
          >
            {lang === "ka" ? t.ka : t.en}
          </button>
        ))}
      </div>

      {/* Split Index + Editorial Reading Spread */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="max-h-[480px] divide-y divide-[var(--border-hairline)] overflow-y-auto pr-2 lg:col-span-5">
          {visible.map((item) => {
            const isActive = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`block w-full py-3 text-left transition-colors ${
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[14px] ${isActive ? "font-semibold" : "font-medium"}`}>
                    {lang === "ka" ? item.authorKa : item.authorEn}
                  </span>
                  <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                    {item.century}
                  </span>
                </div>
                <div className="mt-0.5 truncate text-[12px] text-[var(--text-muted)]">
                  {lang === "ka" ? item.workKa : item.workEn}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                {lang === "ka" ? active.authorKa : active.authorEn} · {active.century}
              </span>
              <span className="text-[11.5px] text-[var(--text-muted)]">
                {lang === "ka" ? active.workKa : active.workEn}
              </span>
            </div>

            <blockquote className="mt-5 font-serif text-[20px] leading-[1.7] text-[var(--text-primary)] md:text-[23px]">
              {lang === "ka" ? active.quoteKa : active.quoteEn}
            </blockquote>

            <p className="mt-5 border-l-2 border-[var(--accent-border)] pl-4 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {lang === "ka" ? active.meaningKa : active.meaningEn}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
            <button type="button" onClick={handleCopy} className="btn-ed-chip">
              {copied
                ? lang === "ka"
                  ? "დაკოპირდა"
                  : "Copied"
                : lang === "ka"
                ? "ციტატის კოპირება"
                : "Copy quote"}
            </button>
            <button
              type="button"
              onClick={() =>
                downloadVersePosterPng({
                  bookTitle: `${lang === "ka" ? active.authorKa : active.authorEn} · ${active.century}`,
                  chapter: 1,
                  verse: 1,
                  text: lang === "ka" ? active.quoteKa : active.quoteEn,
                  lang,
                })
              }
              className="btn-ed-ghost"
            >
              {lang === "ka" ? "შენახვა (PNG)" : "Save image"}
            </button>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(active.nodeId);
              }}
              className="btn-ed-ghost"
            >
              {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
