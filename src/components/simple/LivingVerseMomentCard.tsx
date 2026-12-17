"use client";

import React, { useMemo, useState } from "react";
import { ALL_VERSE_COMMENTARIES } from "@/data/knowledge/bible-verse-commentaries";
import { BIBLE_BOOKS } from "@/domain/bibleBooks";
import { downloadVersePosterPng } from "@/domain/versePosterExport";
import { useAtlas } from "@/state/AtlasContext";

const BOOK_BY_CODE = new Map(BIBLE_BOOKS.map((b) => [b.code, b]));

export function LivingVerseMomentCard() {
  const { lang, setSimpleMode, setLens } = useAtlas();
  const entries = useMemo(() => Object.values(ALL_VERSE_COMMENTARIES), []);
  const daySeed = Math.floor(Date.now() / 86_400_000);
  const [idx, setIdx] = useState<number>(daySeed % Math.max(1, entries.length));

  const item = entries[idx % entries.length];
  if (!item) return null;

  const [code, chapStr, verseStr] = item.ref.split(".");
  const book = BOOK_BY_CODE.get(code);
  const citation = `${book ? (lang === "ka" ? book.ka : book.en) : code} ${chapStr}:${verseStr}`;

  return (
    <div className="rounded-xl border border-[#E5A95C]/25 bg-[#111113] p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#E5A95C]">
          {lang === "ka"
            ? `დღის მუხლი და განმარტება · ${citation}`
            : `VERSE & COMMENTARY OF THE MOMENT · ${citation}`}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIdx((prev) => (prev + 1) % entries.length)}
            className="cursor-pointer rounded border border-white/[0.12] bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition-colors hover:border-[#E5A95C]/50 hover:text-[#E5A95C]"
          >
            {lang === "ka" ? "სხვა მუხლი ↻" : "Next Verse ↻"}
          </button>
          <button
            type="button"
            onClick={() =>
              downloadVersePosterPng({
                bookTitle: book ? (lang === "ka" ? book.ka : book.en) : code,
                chapter: Number(chapStr) || 1,
                verse: Number(verseStr) || 1,
                text: lang === "ka" ? item.plainKa : item.plainEn,
                lang,
              })
            }
            className="cursor-pointer rounded border border-white/[0.1] bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:border-[#E5A95C]/50 hover:text-[#E5A95C]"
          >
            PNG ↓
          </button>
          <button
            type="button"
            onClick={() => {
              setSimpleMode(false);
              setLens("reading");
            }}
            className="cursor-pointer rounded border border-[#E5A95C]/50 bg-[#E5A95C]/10 px-2.5 py-1 font-mono text-[11px] text-[#E5A95C] hover:bg-[#E5A95C]/20"
          >
            {lang === "ka" ? "ბიბლიაში →" : "Open Bible →"}
          </button>
        </div>
      </div>

      <p className="mt-2.5 font-serif text-base leading-relaxed text-white md:text-lg">
        {lang === "ka" ? item.plainKa : item.plainEn}
      </p>
      <p className="mt-1.5 border-l-2 border-[#E5A95C]/50 pl-3 text-xs leading-relaxed text-zinc-400">
        {lang === "ka" ? item.depthKa : item.depthEn}
      </p>
    </div>
  );
}
