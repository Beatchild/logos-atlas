"use client";

import React, { useMemo, useState } from "react";
import { GEORGIAN_GOSPEL_MANUSCRIPTS } from "@/data/knowledge/georgian-gospel-manuscripts";
import { useAtlas } from "@/state/AtlasContext";

const MANUSCRIPT_PLATES: Record<string, string> = {
  "khanmeti-gospels": "/plates/georgian-palimpsest.jpg",
  "adish-gospels": "/plates/gelati-gospels.jpg",
  "gelati-gospels": "/plates/gelati-gospels.jpg",
  "vani-gospels": "/plates/rustaveli-fresco.jpg",
  "sinai-polycephalon-864": "/plates/georgian-palimpsest.jpg",
  "jruchi-2-gospels": "/plates/gelati-gospels.jpg",
  "knight-panther-ms-1646": "/plates/rustaveli-fresco.jpg",
};

export function GeorgianManuscriptsGallery() {
  const { lang, setLens, selectNode } = useAtlas();
  const [scriptFilter, setScriptFilter] = useState<
    "all" | "asomtavruli" | "nuskhuri" | "mkhedruli" | "greek"
  >("all");
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(GEORGIAN_GOSPEL_MANUSCRIPTS[1].id);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GEORGIAN_GOSPEL_MANUSCRIPTS.filter((m) => {
      if (scriptFilter !== "all" && m.script !== scriptFilter) return false;
      if (!q) return true;
      return (
        m.titleKa.toLowerCase().includes(q) ||
        m.titleEn.toLowerCase().includes(q) ||
        m.originKa.toLowerCase().includes(q) ||
        m.breakthroughKa.toLowerCase().includes(q)
      );
    });
  }, [scriptFilter, query]);

  const active =
    visible.find((m) => m.id === selectedId) ?? visible[0] ?? GEORGIAN_GOSPEL_MANUSCRIPTS[0];

  return (
    <section
      id="reading-georgian-manuscripts"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "16 მოხატული ხელნაწერი · IV–XVII სს."
              : "16 Illuminated Manuscripts · 4th–17th c."}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "16 ქართული და ბიზანტიური მოხატული ხელნაწერი"
              : "16 Historic Georgian & Byzantine Illuminated Codices"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "ხანმეტი პალიმფსესტიდან, სინის მრავალთავიდან და ადიშის ოთხთავიდან — გელათის, მოქვისა და თამარ მეფის ვანის ოთხთავამდე."
              : "From 5th-century Khanmeti palimpsests and the 864 Sinai Polycephalon to the Gelati, Mokvi, and Queen Tamar's Vani Gospels."}
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "ka" ? "ძიება 16 ხელნაწერში..." : "Search 16 codices..."}
          className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-56"
        />
      </div>

      {/* Script Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            { id: "all", ka: "ყველა (16)", en: "All (16)" },
            { id: "asomtavruli", ka: "ასომთავრული", en: "Asomtavruli" },
            { id: "nuskhuri", ka: "ნუსხური", en: "Nuskhuri" },
            { id: "mkhedruli", ka: "მხედრული", en: "Mkhedruli" },
            { id: "greek", ka: "ბერძნული (სინა/ბიზანტია)", en: "Greek Codices" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            data-active={scriptFilter === tab.id ? "true" : "false"}
            onClick={() => setScriptFilter(tab.id)}
            className="btn-ed-chip"
          >
            {lang === "ka" ? tab.ka : tab.en}
          </button>
        ))}
      </div>

      {/* Timeline List + Active Codex Dossier */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Scrollable Codex List */}
        <div className="max-h-[460px] divide-y divide-[var(--border-hairline)] overflow-y-auto border-y border-[var(--border-hairline)] lg:col-span-5">
          {visible.map((ms) => {
            const isActive = ms.id === active.id;
            return (
              <button
                key={ms.id}
                type="button"
                onClick={() => setSelectedId(ms.id)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-3 text-left transition ${
                  isActive
                    ? "bg-[var(--bg-surface)]"
                    : "hover:bg-[var(--bg-surface)]/60"
                }`}
              >
                <div className="min-w-0">
                  <div
                    className={`text-[14px] leading-snug ${
                      isActive
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)]"
                    }`}
                  >
                    {lang === "ka" ? ms.titleKa : ms.titleEn}
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                    {lang === "ka" ? ms.scriptLabelKa : ms.scriptLabelEn}
                  </div>
                </div>
                <span className="font-mono-num shrink-0 text-[11px] text-[var(--accent)]">
                  {lang === "ka" ? ms.year : ms.century}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Active Manuscript Dossier */}
        <article className="flex flex-col justify-between gap-5 border-t border-[var(--border-hairline)] pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="space-y-4">
            {MANUSCRIPT_PLATES[active.id] && (
              <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)]">
                <img
                  src={MANUSCRIPT_PLATES[active.id]}
                  alt={lang === "ka" ? active.titleKa : active.titleEn}
                  className="h-44 w-full object-cover object-center"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[var(--text-muted)]">
              <span className="font-mono-num font-semibold text-[var(--accent)]">
                {lang === "ka" ? active.year : active.century}
              </span>
              <span>·</span>
              <span>{lang === "ka" ? active.scriptLabelKa : active.scriptLabelEn}</span>
            </div>

            <h3 className="font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              {lang === "ka" ? active.titleKa : active.titleEn}
            </h3>

            <p className="text-[14.5px] leading-[1.75] text-[var(--text-primary)]">
              {lang === "ka" ? active.breakthroughKa : active.breakthroughEn}
            </p>

            <p className="text-[14px] leading-[1.75] text-[var(--text-secondary)]">
              {lang === "ka" ? active.detailKa : active.detailEn}
            </p>

            <div className="grid grid-cols-1 gap-3 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {lang === "ka" ? "შექმნის ადგილი" : "Origin"}
                </div>
                <div className="mt-1 text-[13px] text-[var(--text-primary)]">
                  {lang === "ka" ? active.originKa : active.originEn}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {lang === "ka" ? "დაცულია" : "Repository"}
                </div>
                <div className="mt-1 text-[13px] text-[var(--text-primary)]">
                  {lang === "ka" ? active.repositoryKa : active.repositoryEn}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(active.relatedNodeId);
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
