"use client";

import React, { useMemo, useState } from "react";
import { BIBLE_BOOKS } from "@/domain/bibleBooks";
import { INTERTEXT_LINKS, type IntertextRef, type IntertextType } from "@/data/knowledge/intertextuality-ot-nt";
import {
  computeIntertextStats,
  filterIntertextLinks,
  isReaderChapterAvailable,
  readerChapterFor,
} from "@/domain/intertextuality";
import { useAtlas } from "@/state/AtlasContext";

const BOOK_BY_CODE = new Map(BIBLE_BOOKS.map((b) => [b.code, b]));

const TYPE_LABEL: Record<IntertextType, { ka: string; en: string }> = {
  quote: { ka: "პირდაპირი ციტატა", en: "Direct quotation" },
  allusion: { ka: "ექო / ალუზია", en: "Allusion" },
  typology: { ka: "ტიპოლოგია", en: "Typology" },
};

export function IntertextualityMapView() {
  const { lang } = useAtlas();
  const [type, setType] = useState<IntertextType | "all">("all");
  const [ntBook, setNtBook] = useState<string>("all");
  const [query, setQuery] = useState<string>("");
  const [visible, setVisible] = useState<number>(12);

  const stats = useMemo(() => computeIntertextStats(), []);
  const links = useMemo(
    () => filterIntertextLinks({ type, ntBook, query }),
    [type, ntBook, query]
  );

  const bookName = (code: string) => {
    const b = BOOK_BY_CODE.get(code);
    return b ? (lang === "ka" ? b.ka : b.en) : code;
  };

  const refLabel = (r: IntertextRef) => `${bookName(r.bookCode)} ${r.chapter}:${r.verses}`;

  const jump = (r: IntertextRef) => {
    if (typeof window === "undefined" || !isReaderChapterAvailable(r)) return;
    window.dispatchEvent(
      new CustomEvent("logos-bible-jump", {
        detail: { bookCode: r.bookCode, chapter: readerChapterFor(r), verse: 1 },
      })
    );
    document.getElementById("reading-full-bible")?.scrollIntoView({ behavior: "smooth" });
  };

  const RefButton = ({ r, tone }: { r: IntertextRef; tone: "ot" | "nt" }) => {
    const ok = isReaderChapterAvailable(r);
    return (
      <button
        type="button"
        disabled={!ok}
        onClick={() => jump(r)}
        title={
          ok
            ? lang === "ka"
              ? "გახსნა ბიბლიაში"
              : "Open in Bible"
            : lang === "ka"
              ? "ეს თავი ჩვენს ტექსტურ ბაზაში ჯერ არ არის"
              : "This chapter is missing from our text source"
        }
        className={`rounded-lg border px-2.5 py-1.5 text-left font-mono text-[11.5px] transition-colors ${
          ok
            ? "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-border)]"
            : "cursor-not-allowed border-dashed border-[var(--border-hairline)] text-[var(--text-muted)]"
        }`}
      >
        <span className="mr-1.5 text-[9.5px] uppercase tracking-[0.1em] text-[var(--accent)]">
          {tone === "ot" ? (lang === "ka" ? "ძვ" : "OT") : lang === "ka" ? "ახ" : "NT"}
        </span>
        {refLabel(r)}
      </button>
    );
  };

  return (
    <section
      id="reading-intertextuality"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
          {lang === "ka"
            ? `ინტერტექსტუალობა · ძველი → ახალი აღთქმა · ${stats.total} შერჩეული კავშირი`
            : `INTERTEXTUALITY · OLD → NEW TESTAMENT · ${stats.total} CURATED LINKS`}
        </div>
        <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
          {lang === "ka"
            ? "როგორ კითხულობს ახალი აღთქმა ძველს"
            : "How the New Testament Reads the Old"}
        </h2>
        <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ძირითადი ციტატები, ექოები და ტიპოლოგიური სახეები. ეს არ არის სრული ჩამონათვალი — შერჩეული საკვანძო კავშირებია. ფსალმუნები ქართული (სეპტუაგინტის) ნუმერაციით იხსნება."
            : "Key quotations, echoes, and typological patterns. This is a curated selection, not an exhaustive list. Psalms open using the Georgian (Septuagint) numbering."}
        </p>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {(
          [
            { k: "all", v: stats.total, ka: "სულ", en: "Total" },
            { k: "quote", v: stats.byType.quote, ...TYPE_LABEL.quote },
            { k: "allusion", v: stats.byType.allusion, ...TYPE_LABEL.allusion },
            { k: "typology", v: stats.byType.typology, ...TYPE_LABEL.typology },
          ] as const
        ).map((s) => (
          <button
            key={s.k}
            type="button"
            onClick={() => {
              setType(s.k as IntertextType | "all");
              setVisible(12);
            }}
            className={`rounded-xl border px-3.5 py-3 text-left transition-colors ${
              type === s.k
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--accent-border)]"
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? s.ka : s.en}
            </div>
            <div className="mt-1 font-mono text-[22px] font-semibold tabular-nums text-[var(--accent)]">
              {s.v}
            </div>
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-3.5 flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(12);
          }}
          placeholder={lang === "ka" ? "ძიება თემით (მაგ. მწყემსი, ქვა, პასექი)..." : "Search a theme (e.g. shepherd, stone, Passover)..."}
          className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none"
        />
        <select
          value={ntBook}
          onChange={(e) => {
            setNtBook(e.target.value);
            setVisible(12);
          }}
          aria-label={lang === "ka" ? "ახალი აღთქმის წიგნი" : "New Testament book"}
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
        >
          <option value="all">{lang === "ka" ? "ყველა წიგნი" : "All NT books"}</option>
          {stats.byNtBook.map((b) => (
            <option key={b.bookCode} value={b.bookCode}>
              {bookName(b.bookCode)} ({b.count})
            </option>
          ))}
        </select>
      </div>

      {/* Links */}
      <div className="mt-4 space-y-2.5">
        {links.length === 0 && (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-6 text-center text-[13px] text-[var(--text-secondary)]">
            {lang === "ka" ? "ამ ფილტრით კავშირი ვერ მოიძებნა." : "No links match these filters."}
          </div>
        )}
        {links.slice(0, visible).map((l) => (
          <article
            key={l.id}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[14.5px] font-semibold text-[var(--text-primary)]">
                {lang === "ka" ? l.titleKa : l.titleEn}
              </h3>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                {lang === "ka" ? TYPE_LABEL[l.type].ka : TYPE_LABEL[l.type].en}
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <RefButton r={l.ot} tone="ot" />
              <span className="font-mono text-[13px] text-[var(--accent)]">→</span>
              <RefButton r={l.nt} tone="nt" />
            </div>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {lang === "ka" ? l.noteKa : l.noteEn}
            </p>
          </article>
        ))}
        {links.length > visible && (
          <div className="pt-1 text-center">
            <button type="button" onClick={() => setVisible((v) => v + 12)} className="btn-ed-secondary">
              {lang === "ka"
                ? `კიდევ ჩვენება (${visible} / ${links.length})`
                : `Show more (${visible} / ${links.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export const INTERTEXT_TOTAL = INTERTEXT_LINKS.length;
