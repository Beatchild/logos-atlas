"use client";

import React, { useMemo, useState } from "react";
import {
  PRAYER_HYMN_TREASURY,
  type PrayerCategory,
} from "@/data/knowledge/prayer-hymn-treasury-24";
import { downloadVersePosterPng } from "@/domain/versePosterExport";
import { useAtlas } from "@/state/AtlasContext";

const PRAYER_TABS: Array<{ id: "all" | PrayerCategory; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (16)", en: "All (16)" },
  { id: "scripture", ka: "წმინდა წერილი", en: "Scripture" },
  { id: "daily", ka: "ყოველდღიური", en: "Daily" },
  { id: "patristic", ka: "წმინდა მამები", en: "Patristic" },
  { id: "georgian", ka: "ქართული გალობა", en: "Georgian Hymns" },
];

export function PrayerHymnTreasuryView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [cat, setCat] = useState<"all" | PrayerCategory>("all");
  const [activeId, setActiveId] = useState<string>(PRAYER_HYMN_TREASURY[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  const visible = useMemo(() => {
    if (cat === "all") return PRAYER_HYMN_TREASURY;
    return PRAYER_HYMN_TREASURY.filter((p) => p.category === cat);
  }, [cat]);

  const active = visible.find((p) => p.id === activeId) ?? visible[0] ?? PRAYER_HYMN_TREASURY[0];

  function handleCopy() {
    const title = lang === "ka" ? active.titleKa : active.titleEn;
    const body = lang === "ka" ? active.textKa : active.textEn;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`${title}\n\n${body}`).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section
      id="reading-prayer-treasury"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? "ლოცვანი და ჰიმნოგრაფიის საგანძური · 16 ძეგლი"
              : "PRAYER & HYMN TREASURY · 16 FOUNDATIONAL TEXTS"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
            {lang === "ka"
              ? "ქრისტიანული ლოცვანისა და საგალობლების კრებული"
              : "Treasury of Christian Prayers & Georgian Hymns"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            {lang === "ka"
              ? "მამაო ჩვენოდან და 50-ე ფსალმუნიდან „შენ ხარ ვენახამდე“, წმ. ეფრემ ასურის ლოცვამდე და ოქროპირის აღდგომის სიტყვამდე."
              : "From the Lord's Prayer and Psalm 50 to 'Shen Khar Venakhi', St. Ephrem's Lenten Prayer, and Chrysostom's Paschal Homily."}
          </p>
        </div>

        <div className="flex flex-wrap gap-1 rounded-md border border-white/[0.08] bg-[#09090B] p-1">
          {PRAYER_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCat(t.id)}
              className={`rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                cat === t.id
                  ? "bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {lang === "ka" ? t.ka : t.en}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left List */}
        <div className="max-h-[440px] space-y-1.5 overflow-y-auto pr-1 lg:col-span-5">
          {visible.map((p) => {
            const isActive = p.id === active.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                className={`block w-full rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                  isActive
                    ? "border-[#E5A95C]/60 bg-[#E5A95C]/[0.08]"
                    : "border-white/[0.08] bg-[#09090B] hover:border-white/20 hover:bg-[#18181B]"
                }`}
              >
                <div className="text-sm font-medium text-white">
                  {lang === "ka" ? p.titleKa : p.titleEn}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-zinc-400">
                  {lang === "ka" ? p.originKa : p.originEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Reading Plate */}
        <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#09090B] p-5 md:p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5A95C]">
                  {lang === "ka" ? active.originKa : active.originEn}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-white">
                  {lang === "ka" ? active.titleKa : active.titleEn}
                </h3>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded border border-white/[0.1] bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:text-white"
                >
                  {copied
                    ? lang === "ka"
                      ? "დაკოპირდა"
                      : "Copied"
                    : lang === "ka"
                    ? "კოპირება"
                    : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadVersePosterPng({
                      bookTitle: lang === "ka" ? active.titleKa : active.titleEn,
                      chapter: 1,
                      verse: 1,
                      text: lang === "ka" ? active.textKa : active.textEn,
                      lang,
                    })
                  }
                  className="rounded border border-[#E5A95C]/40 bg-[#E5A95C]/10 px-2.5 py-1 font-mono text-[11px] text-[#E5A95C] hover:bg-[#E5A95C]/20"
                >
                  PNG ↓
                </button>
              </div>
            </div>

            <blockquote className="mt-4 border-l-2 border-[#E5A95C]/60 pl-4 font-serif text-base leading-loose text-zinc-100 md:text-lg">
              {lang === "ka" ? active.textKa : active.textEn}
            </blockquote>

            <div className="mt-4 rounded-md border border-white/[0.06] bg-[#111113] p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {lang === "ka" ? "ისტორიული და სულიერი კონტექსტი" : "HISTORICAL & SPIRITUAL CONTEXT"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                {lang === "ka" ? active.noteKa : active.noteEn}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-end border-t border-white/[0.06] pt-4">
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(active.nodeId);
              }}
              className="rounded-md border border-[#E5A95C]/50 bg-[#E5A95C]/10 px-3.5 py-1.5 font-mono text-xs text-[#E5A95C] hover:bg-[#E5A95C]/20"
            >
              {lang === "ka" ? "ატლასზე გახსნა →" : "Open in Atlas →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
