"use client";

import React, { useMemo, useState } from "react";
import {
  WOMEN_OF_FAITH_30,
  type WomanSphere,
} from "@/data/knowledge/women-of-faith-30";
import { downloadVersePosterPng } from "@/domain/versePosterExport";
import { useAtlas } from "@/state/AtlasContext";

const SPHERE_TABS: Array<{ id: "all" | WomanSphere; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (30)", en: "All (30)" },
  { id: "scripture", ka: "წმინდა წერილი (10)", en: "Scripture (10)" },
  { id: "church", ka: "მსოფლიო ეკლესია (10)", en: "Global Church (10)" },
  { id: "georgia", ka: "საქართველო (10)", en: "Georgia (10)" },
];

export function WomenOfFaithAndCultureView() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [sphere, setSphere] = useState<"all" | WomanSphere>("all");
  const [query, setQuery] = useState<string>("");
  const [activeId, setActiveId] = useState<string>(WOMEN_OF_FAITH_30[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WOMEN_OF_FAITH_30.filter((item) => {
      if (sphere !== "all" && item.sphere !== sphere) return false;
      if (!q) return true;
      return (
        item.nameKa.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.roleKa.toLowerCase().includes(q) ||
        item.legacyKa.toLowerCase().includes(q) ||
        item.quoteKa.toLowerCase().includes(q)
      );
    });
  }, [sphere, query]);

  const active =
    visible.find((x) => x.id === activeId) ?? visible[0] ?? WOMEN_OF_FAITH_30[0];

  function handleCopy() {
    const text = `${lang === "ka" ? active.quoteKa : active.quoteEn} — ${
      lang === "ka" ? active.nameKa : active.nameEn
    }`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section
      id="encyclopedia-women-30"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "30 დიდი ქალი მოღვაწე · ძვ.წ. XIX ს. — XX ს."
              : "30 Women of Scripture, Church & Georgia · 1900 BC – 20th c."}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "წმინდა წერილის, ეკლესიისა და საქართველოს დიდი ქალები"
              : "Great Women of Scripture, the Church & Georgia"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "წინასწარმეტყველები, მოციქულთასწორები, ჰიმნოგრაფები, ფილოსოფოსები, დედოფლები და თავისუფლების პიონერები."
              : "Prophetesses, equal-to-the-apostles, hymnographers, philosophers, monarchs, and pioneers of conscience and education."}
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "ka" ? "ძიება 30 პორტრეტში..." : "Search 30 portraits..."}
          className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-60"
        />
      </div>

      {/* Sphere Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {SPHERE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            data-active={sphere === t.id ? "true" : "false"}
            onClick={() => setSphere(t.id)}
            className="btn-ed-chip"
          >
            {lang === "ka" ? t.ka : t.en}
          </button>
        ))}
      </div>

      {/* 2-Column Editorial Layout */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Index */}
        <div className="max-h-[480px] divide-y divide-[var(--border-hairline)] overflow-y-auto border-y border-[var(--border-hairline)] lg:col-span-5">
          {visible.map((item) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`flex w-full cursor-pointer items-start justify-between gap-3 px-3 py-3 text-left transition ${
                  selected
                    ? "bg-[var(--bg-surface)]"
                    : "hover:bg-[var(--bg-surface)]/60"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num text-[10.5px] text-[var(--accent)]">
                      {item.era}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {item.sphere === "scripture"
                        ? lang === "ka"
                          ? "წმინდა წერილი"
                          : "Scripture"
                        : item.sphere === "church"
                          ? lang === "ka"
                            ? "ეკლესია"
                            : "Church"
                          : lang === "ka"
                            ? "საქართველო"
                            : "Georgia"}
                    </span>
                  </div>
                  <div
                    className={`mt-0.5 text-[14px] leading-snug ${
                      selected
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)]"
                    }`}
                  >
                    {lang === "ka" ? item.nameKa : item.nameEn}
                  </div>
                  <div className="mt-0.5 truncate text-[12px] text-[var(--text-muted)]">
                    {lang === "ka" ? item.roleKa : item.roleEn}
                  </div>
                </div>
                {selected && (
                  <span className="mt-1 shrink-0 text-[12px] text-[var(--accent)]">→</span>
                )}
              </button>
            );
          })}
          {visible.length === 0 && (
            <p className="py-8 text-center text-sm text-[var(--text-muted)]">
              {lang === "ka" ? "შესაბამისი პორტრეტი ვერ მოიძებნა." : "No matching portrait found."}
            </p>
          )}
        </div>

        {/* Right Portrait Detail */}
        <article className="flex flex-col justify-between gap-6 border-t border-[var(--border-hairline)] pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-[11.5px] text-[var(--text-muted)]">
              <span className="font-mono-num font-medium text-[var(--accent)]">
                {active.era}
              </span>
              <span>·</span>
              <span>{lang === "ka" ? active.roleKa : active.roleEn}</span>
            </div>

            <h3 className="font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-[28px]">
              {lang === "ka" ? active.nameKa : active.nameEn}
            </h3>

            <blockquote className="border-l-2 border-[var(--accent)] pl-4 font-serif text-[18px] leading-[1.65] text-[var(--text-primary)]">
              {lang === "ka" ? active.quoteKa : active.quoteEn}
            </blockquote>

            <div className="border-t border-[var(--border-hairline)] pt-4">
              <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                {lang === "ka" ? "ისტორიული მემკვიდრეობა" : "Historical Legacy"}
              </div>
              <p className="mt-1.5 text-[14.5px] leading-[1.75] text-[var(--text-secondary)]">
                {lang === "ka" ? active.legacyKa : active.legacyEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={handleCopy}
              className="btn-ed-secondary"
            >
              {copied
                ? lang === "ka"
                  ? "დაკოპირდა ✓"
                  : "Copied ✓"
                : lang === "ka"
                  ? "ციტატის კოპირება"
                  : "Copy Quote"}
            </button>

            <button
              type="button"
              onClick={() =>
                downloadVersePosterPng({
                  bookTitle: `${lang === "ka" ? active.nameKa : active.nameEn} · ${active.era}`,
                  chapter: 1,
                  verse: 1,
                  text: lang === "ka" ? active.quoteKa : active.quoteEn,
                  lang,
                })
              }
              className="btn-ed-secondary"
            >
              {lang === "ka" ? "PNG პოსტერი" : "PNG Poster"}
            </button>

            <button
              type="button"
              onClick={() => {
                setSimpleMode(false);
                setLens("atlas");
                selectNode(active.nodeId);
              }}
              className="btn-ed-primary"
            >
              {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
