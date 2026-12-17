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
    <article className="flex flex-col justify-between gap-4 py-1">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--accent)]">
            {lang === "ka" ? "დღის მუხლი" : "Daily Passage"}
          </span>
          <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
            {citation}
          </span>
        </div>

        <blockquote className="mt-3 font-serif text-[18px] leading-[1.6] text-[var(--text-primary)] md:text-[20px]">
          {lang === "ka" ? item.plainKa : item.plainEn}
        </blockquote>
        <p className="mt-2.5 text-[13px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka" ? item.depthKa : item.depthEn}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            setSimpleMode(false);
            setLens("reading");
          }}
          className="btn-ed-chip"
        >
          {lang === "ka" ? "გახსენი ბიბლიაში" : "Read in Bible"}
        </button>
        <button
          type="button"
          onClick={() => setIdx((prev) => (prev + 1) % entries.length)}
          className="btn-ed-ghost"
        >
          {lang === "ka" ? "სხვა მუხლი" : "Another verse"}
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
          className="btn-ed-ghost"
        >
          {lang === "ka" ? "შენახვა (PNG)" : "Save image"}
        </button>
      </div>
    </article>
  );
}
