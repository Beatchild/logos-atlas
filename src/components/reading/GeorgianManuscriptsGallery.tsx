"use client";

import React, { useMemo, useState } from "react";
import { GEORGIAN_GOSPEL_MANUSCRIPTS } from "@/data/knowledge/georgian-gospel-manuscripts";
import { useAtlas } from "@/state/AtlasContext";

const MANUSCRIPT_PLATES: Record<string, string> = {
  "khanmeti-gospels": "/plates/georgian-palimpsest.jpg",
  "adish-gospels": "/plates/gelati-gospels.jpg",
  "gelati-gospels": "/plates/gelati-gospels.jpg",
  "vani-gospels": "/plates/rustaveli-fresco.jpg",
};

export function GeorgianManuscriptsGallery() {
  const { lang, setLens, selectNode } = useAtlas();
  const [scriptFilter, setScriptFilter] = useState<"all" | "asomtavruli" | "nuskhuri">("all");
  const [selectedId, setSelectedId] = useState<string>(GEORGIAN_GOSPEL_MANUSCRIPTS[1].id);

  const visible = useMemo(() => {
    if (scriptFilter === "all") return GEORGIAN_GOSPEL_MANUSCRIPTS;
    return GEORGIAN_GOSPEL_MANUSCRIPTS.filter((m) => m.script === scriptFilter);
  }, [scriptFilter]);

  const active =
    visible.find((m) => m.id === selectedId) ?? visible[0] ?? GEORGIAN_GOSPEL_MANUSCRIPTS[0];

  return (
    <section
      id="reading-georgian-manuscripts"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? "ქართული ბიბლიის ხელნაწერი გენეალოგია · V–XIII სს. · 8 ძეგლი"
              : "GEORGIAN BIBLICAL MANUSCRIPTS · 5TH–13TH C. · 8 LANDMARK CODICES"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
            {lang === "ka"
              ? "8 საუკუნოვანი ქართული ოთხთავი და ოშკის ბიბლია"
              : "8 Historic Georgian Illuminated Gospels & Oshki Bible"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            {lang === "ka"
              ? "როგორ იწერებოდა და გადარჩა წმინდა წერილი ქართულად — ხანმეტი პალიმფსესტიდან და ადიშის ოთხთავიდან თამარ მეფის ვანის ოთხთავამდე."
              : "How Scripture was copied and preserved in Georgian—from 5th-century Khanmeti palimpsests to Queen Tamar's Vani Gospels."}
          </p>
        </div>

        {/* Script filter */}
        <div className="flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#09090B] p-1">
          {(
            [
              { id: "all", ka: "ყველა (8)", en: "All (8)" },
              { id: "asomtavruli", ka: "ასომთავრული", en: "Asomtavruli" },
              { id: "nuskhuri", ka: "ნუსხური", en: "Nuskhuri" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScriptFilter(tab.id)}
              className={`rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                scriptFilter === tab.id
                  ? "bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {lang === "ka" ? tab.ka : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Grid + Active Codex Dossier */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Codex list */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {visible.map((ms) => {
            const isActive = ms.id === active.id;
            return (
              <button
                key={ms.id}
                type="button"
                onClick={() => setSelectedId(ms.id)}
                className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                  isActive
                    ? "border-[#E5A95C]/60 bg-[#E5A95C]/[0.08]"
                    : "border-white/[0.08] bg-[#09090B] hover:border-white/20 hover:bg-[#18181B]"
                }`}
              >
                <div>
                  <div className="text-sm font-medium text-white">
                    {lang === "ka" ? ms.titleKa : ms.titleEn}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-zinc-400">
                    {lang === "ka" ? ms.scriptLabelKa : ms.scriptLabelEn}
                  </div>
                </div>
                <span className="shrink-0 rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#E5A95C]">
                  {lang === "ka" ? ms.year : ms.century}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Active Manuscript Dossier */}
        <div className="flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#09090B] lg:col-span-7">
          <div>
            {MANUSCRIPT_PLATES[active.id] && (
              <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.06]">
                <img
                  src={MANUSCRIPT_PLATES[active.id]}
                  alt={lang === "ka" ? active.titleKa : active.titleEn}
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
              </div>
            )}
            <div className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A95C]">
                  {lang === "ka" ? active.year : active.century} ·{" "}
                  {lang === "ka" ? active.scriptLabelKa : active.scriptLabelEn}
                </span>
                <h3 className="mt-1 font-serif text-2xl text-white">
                  {lang === "ka" ? active.titleKa : active.titleEn}
                </h3>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-white/[0.06] bg-[#111113] p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {lang === "ka" ? "წარმომავლობა / სკრიპტორიუმი" : "ORIGIN / SCRIPTORIUM"}
                </div>
                <div className="mt-1 text-xs text-zinc-200">
                  {lang === "ka" ? active.originKa : active.originEn}
                </div>
              </div>
              <div className="rounded-md border border-white/[0.06] bg-[#111113] p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {lang === "ka" ? "სად ინახება დღეს" : "CURRENT REPOSITORY"}
                </div>
                <div className="mt-1 text-xs text-zinc-200">
                  {lang === "ka" ? active.repositoryKa : active.repositoryEn}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5A95C]">
                {lang === "ka" ? "მთავარი მნიშვნელობა" : "HISTORICAL BREAKTHROUGH"}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-100">
                {lang === "ka" ? active.breakthroughKa : active.breakthroughEn}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                {lang === "ka" ? active.detailKa : active.detailEn}
              </p>
            </div>
            </div>
          </div>

          <div className="flex items-center justify-end border-t border-white/[0.06] px-5 py-4">
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(active.relatedNodeId);
              }}
              className="rounded-md border border-[#E5A95C]/50 bg-[#E5A95C]/10 px-3.5 py-1.5 font-mono text-xs text-[#E5A95C] transition-colors hover:bg-[#E5A95C]/20"
            >
              {lang === "ka" ? "ეპოქის ატლასზე გახსნა →" : "Open Era in Atlas →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
