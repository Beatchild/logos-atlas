"use client";

import React, { useState } from "react";
import { GEORGIAN_SACRED_CLASSICS } from "@/data/knowledge/georgian-hagiography-reader";
import { useAtlas } from "@/state/AtlasContext";

const CLASSIC_PLATES: Record<string, string> = {
  shushanik: "/plates/st-nino-icon.jpg",
  "abo-tbileli": "/plates/svetitskhoveli.jpg",
  "grigol-khandzteli": "/plates/alaverdi-monastery.jpg",
  "ioane-zosime": "/plates/sinai-monastery.jpg",
  "galobani-sinanulisani": "/plates/gelati-monastery.jpg",
  vepkhistqaosani: "/plates/rustaveli-fresco.jpg",
  "evstati-mtskheteli": "/plates/bolnisi-sioni.jpg",
  "serapion-zarzmeli": "/plates/alaverdi-monastery.jpg",
  "sulkhan-saba": "/plates/sulkhan-saba.jpg",
  "davit-guramishvili": "/plates/gelati-gospels.jpg",
  "ilia-gandegili": "/plates/ilia-chavchavadze.jpg",
  "vazha-stumar-maspindzeli": "/plates/kintsvisi-archangel.jpg",
};

export function GeorgianClassicsReader() {
  const { lang, setLens, selectNode } = useAtlas();
  const [activeId, setActiveId] = useState<string>(GEORGIAN_SACRED_CLASSICS[0].id);

  const activeWork =
    GEORGIAN_SACRED_CLASSICS.find((w) => w.id === activeId) ?? GEORGIAN_SACRED_CLASSICS[0];

  return (
    <section
      id="reading-georgian-classics"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="border-b border-white/[0.08] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
          {lang === "ka"
            ? "ქართული სასულიერო ლიტერატურა · V–XIX სს. · 12 საეტაპო ძეგლი"
            : "GEORGIAN SACRED CLASSICS · 5TH–19TH C. · 12 LANDMARK TEXTS"}
        </p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
          {lang === "ka"
            ? "ქართული ჰაგიოგრაფიისა და პოეზიის მკითხველი"
            : "Georgian Hagiography & Sacred Classics Reader"}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
          {lang === "ka"
            ? "ძველი ქართული დედანი, თანამედროვე განმარტება და ბიბლიური ექო — შუშანიკის წამებიდან ვეფხისტყაოსნამდე."
            : "Classical Old Georgian originals alongside modern commentary and biblical echoes—from Shushanik to Rustaveli."}
        </p>
      </div>

      {/* 6-Work Selector Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {GEORGIAN_SACRED_CLASSICS.map((work) => {
          const isActive = work.id === activeWork.id;
          return (
            <button
              key={work.id}
              type="button"
              onClick={() => setActiveId(work.id)}
              className={`rounded-md border px-3 py-1.5 text-xs transition-colors ${
                isActive
                  ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/20 hover:text-white"
              }`}
            >
              <span className="font-medium">
                {lang === "ka" ? work.titleKa.split(" · ")[0] : work.titleEn.split(" · ")[0]}
              </span>
              <span className="ml-1.5 font-mono text-[10px] opacity-70">{work.year}</span>
            </button>
          );
        })}
      </div>

      {/* Active Classic Reading Plate */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Original Old Georgian Text */}
        <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#09090B] lg:col-span-7">
          {CLASSIC_PLATES[activeWork.id] && (
            <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.06]">
              <img
                src={CLASSIC_PLATES[activeWork.id]}
                alt={lang === "ka" ? activeWork.titleKa : activeWork.titleEn}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />
              <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between gap-2">
                <span className="rounded border border-[#E5A95C]/40 bg-[#09090B]/85 px-2 py-0.5 font-mono text-[10px] text-[#E5A95C]">
                  {activeWork.year} · {lang === "ka" ? activeWork.placeKa : activeWork.placeEn}
                </span>
                <span className="rounded border border-white/[0.12] bg-[#09090B]/85 px-2 py-0.5 font-mono text-[10px] text-zinc-200">
                  {activeWork.bibleEchoRef}
                </span>
              </div>
            </div>
          )}
          <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
            <div>
              <h3 className="font-serif text-xl text-white">
                {lang === "ka" ? activeWork.titleKa : activeWork.titleEn}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                {lang === "ka" ? activeWork.authorKa : activeWork.authorEn} · {activeWork.year}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              {lang === "ka" ? "ძველი ქართული დედანი" : "CLASSICAL OLD GEORGIAN ORIGINAL"}
            </p>
            <blockquote className="mt-2 border-l-2 border-[#E5A95C]/60 pl-4 font-serif text-base leading-relaxed text-zinc-100 md:text-lg">
              {activeWork.originalOldKa}
            </blockquote>
          </div>

          <div className="mt-4 rounded-md border border-white/[0.06] bg-[#111113] p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
              {lang === "ka" ? "თანამედროვე შინაარსი (მარტივად)" : "ENGLISH TRANSLATION & CONTEXT"}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
              {lang === "ka" ? activeWork.modernKa : activeWork.english}
            </p>
          </div>
          </div>
        </div>

        {/* Right: Theological & Cultural Significance + Atlas Jump */}
        <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#09090B] p-5 lg:col-span-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E5A95C]">
              {lang === "ka" ? "რატომ არის გარდამტეხი?" : "WHY THIS TEXT MATTERS"}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
              {lang === "ka" ? activeWork.insightKa : activeWork.insightEn}
            </p>

            <div className="mt-4 rounded-md border border-white/[0.06] bg-[#111113] p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                {lang === "ka" ? "ინგლისური პარალელი" : "GEORGIAN SUMMARY"}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {lang === "ka" ? activeWork.english : activeWork.modernKa}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4">
            <span className="font-mono text-[11px] text-zinc-500">
              {lang === "ka" ? "ბიბლიური ექო:" : "Biblical echo:"}{" "}
              <strong className="text-[#E5A95C]">{activeWork.bibleEchoRef}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(activeWork.relatedNodeId);
              }}
              className="rounded-md border border-[#E5A95C]/50 bg-[#E5A95C]/10 px-3 py-1.5 font-mono text-xs text-[#E5A95C] transition-colors hover:bg-[#E5A95C]/20"
            >
              {lang === "ka" ? "ატლასზე გახსნა →" : "Open in Atlas →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
