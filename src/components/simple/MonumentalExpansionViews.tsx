"use client";

import React, { useMemo, useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { BIBLE_77_BOOKS, type BibleGenre } from "@/data/knowledge/bible-77-passports";
import {
  GEORGIAN_MONUMENTS,
  MONTHLY_CALENDAR_HIGHLIGHTS,
  SYNC_CHRONICLE,
  WOMEN_SAINTS_THINKERS,
} from "@/data/knowledge/monumental-expansion";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. All 77 Bible Books Passports (66-Book <-> 77-Book Orthodox Septuagint Toggle)
 *    Mounted inside ReadingPrismView.
 */
export function Bible77PassportsSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [canonView, setCanonView] = useState<"77" | "66">("77");
  const [genre, setGenre] = useState<"all" | BibleGenre>("all");
  const [query, setQuery] = useState("");

  const books = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BIBLE_77_BOOKS.filter((b) => {
      if (canonView === "66" && b.canon === "deuterocanon") return false;
      if (genre !== "all" && b.genre !== genre) return false;
      if (!q) return true;
      return (
        b.ka.name.toLowerCase().includes(q) ||
        b.ka.summary.toLowerCase().includes(q) ||
        b.en.name.toLowerCase().includes(q) ||
        b.en.summary.toLowerCase().includes(q)
      );
    });
  }, [canonView, genre, query]);

  const jump = (nodeId: string) => {
    setLens("atlas");
    selectNode(nodeId);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? `წმინდა წერილის სრული კატალოგი · ${canonView === "77" ? "77 წიგნი (სეპტუაგინტა)" : "66 წიგნი"}`
              : `COMPLETE SCRIPTURE DIRECTORY · ${canonView === "77" ? "77 BOOKS (ORTHODOX SEPTUAGINT)" : "66 BOOKS"}`}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "ბიბლიის ყველა წიგნის პასპორტი" : "Book-by-Book Bible Passports"}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "თითოეული წიგნის ავტორი, ჟანრი, მთავარი იდეა, საკვანძო მუხლი და კავშირი სახარებასთან."
              : "Author, literary genre, core message, key verse, and Gospel connection for every single biblical book."}
          </p>
        </div>

        <div className="inline-flex shrink-0 gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          <button
            type="button"
            onClick={() => setCanonView("77")}
            className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-[11.5px] transition ${
              canonView === "77"
                ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {lang === "ka" ? "77 წიგნი (მართლმადიდებლური)" : "77 Books (Septuagint)"}
          </button>
          <button
            type="button"
            onClick={() => setCanonView("66")}
            className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-[11.5px] transition ${
              canonView === "66"
                ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {lang === "ka" ? "66 წიგნი" : "66 Books"}
          </button>
        </div>
      </div>

      {/* Search & Genre Filters */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "ka" ? "მოძებნე წიგნი (მაგ. იობი, ესაია, ზირაქი, რომაელთა)..." : "Search book (e.g. Job, Isaiah, Sirach, Romans)..."}
          className="h-[34px] w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:w-[270px]"
        />

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {(
            [
              ["all", lang === "ka" ? `ყველა (${books.length})` : `All (${books.length})`],
              ["law", lang === "ka" ? "რჯული" : "Law"],
              ["history", lang === "ka" ? "ისტორია" : "History"],
              ["wisdom", lang === "ka" ? "სიბრძნე" : "Wisdom"],
              ["prophecy", lang === "ka" ? "წინასწარმეტყ." : "Prophecy"],
              ["gospel", lang === "ka" ? "სახარება" : "Gospels"],
              ["epistle", lang === "ka" ? "ეპისტოლე" : "Epistles"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setGenre(key)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                genre === key
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((b) => {
          const loc = b[lang];
          const node = NODE_BY_ID[b.relatedNodeId];
          return (
            <article
              key={b.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="text-[var(--accent-bright)]">
                    #{String(b.order).padStart(2, "0")} · {b.period}
                  </span>
                  {b.canon === "deuterocanon" && (
                    <span className="rounded-[3px] border border-[var(--accent-border)] px-1.5 py-0.5 text-[9.5px] text-[var(--accent-bright)]">
                      LXX
                    </span>
                  )}
                </div>
                <h3 className="font-display mt-1 text-[17px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <div className="text-[11px] text-[var(--text-muted)]">{loc.author}</div>
                <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                  {loc.summary}
                </p>
                <p className="mt-1.5 border-l border-[var(--accent)] pl-2 text-[11.5px] leading-[1.52] text-[var(--text-secondary)]">
                  {loc.gospelLink}
                </p>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2 font-mono-num text-[10.5px]">
                <span className="text-[var(--text-muted)]">{loc.keyVerse}</span>
                {node && (
                  <button
                    type="button"
                    onClick={() => jump(b.relatedNodeId)}
                    className="shrink-0 cursor-pointer text-[var(--accent-bright)] hover:underline"
                  >
                    {node[lang].shortName} →
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * 2. Georgia's Sacred Monuments & Abroad Centers Archive (16 Landmarks)
 *    Mounted inside ArtifactsView under "ტაძარი და ლიტურგია" (cathedral).
 */
export function GeorgianMonumentsSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [scope, setScope] = useState<"all" | "georgia" | "abroad">("all");

  const list = useMemo(
    () => (scope === "all" ? GEORGIAN_MONUMENTS : GEORGIAN_MONUMENTS.filter((m) => m.scope === scope)),
    [scope]
  );

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "საკრალური არქიტექტურის არქივი · 16 ძეგლი" : "SACRED ARCHITECTURE ARCHIVE · 16 LANDMARKS"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "ქართული ტაძრები და კერები საზღვარგარეთ" : "Georgian Cathedrals & Monastic Centers Abroad"}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {(
            [
              ["all", lang === "ka" ? "ყველა (16)" : "All (16)"],
              ["georgia", lang === "ka" ? "საქართველოში (12)" : "In Georgia (12)"],
              ["abroad", lang === "ka" ? "საზღვარგარეთ (4)" : "Abroad (4)"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setScope(key)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11.5px] transition ${
                scope === key
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {list.map((m) => {
          const loc = m[lang];
          const node = NODE_BY_ID[m.relatedNodeId];
          return (
            <article
              key={m.id}
              className="flex flex-col overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
            >
              <div className="h-[170px] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                <img
                  src={m.image}
                  alt={loc.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {m.century} · {loc.location}
                  </div>
                  <h3 className="font-display mt-0.5 text-[19px] font-semibold text-[var(--text-primary)]">
                    {loc.name}
                  </h3>
                  <div className="font-serif-ed mt-0.5 text-[12px] italic text-[var(--text-muted)]">
                    {loc.style}
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.64] text-[var(--text-primary)]">
                    {loc.significance}
                  </p>
                  <p className="mt-2 border-l border-[var(--accent)] pl-2.5 text-[12px] leading-[1.56] text-[var(--text-secondary)]">
                    {loc.highlight}
                  </p>
                </div>

                {node && (
                  <div className="mt-3 border-t border-[var(--border-hairline)] pt-2">
                    <button
                      type="button"
                      onClick={() => jump(m.relatedNodeId)}
                      className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                    >
                      {node[lang].shortName} →
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * 3. 2,000-Year Synchronous World & Georgian Chronicle
 *    Mounted inside DebatesAndEssaysView under "ისტორია და თხრობა" (stories).
 */
export function SyncChronicleSection() {
  const { lang, setLens, selectNode } = useAtlas();

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "30 – 2026 წწ. · სინქრონული ისტორია" : "30 – 2026 AD · SYNCHRONOUS CHRONICLE"}
        </div>
        <h2 className="font-display mt-1 text-[25px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "საქართველო და მსოფლიო ერთ დროის ხაზზე"
            : "Georgia, Byzantium, the West & Science Side by Side"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "რა ხდებოდა პარალელურად საქართველოში, ბიზანტიაში, დასავლეთ ევროპასა და მეცნიერება/ხელოვნებაში."
            : "What unfolded simultaneously across Georgia, Byzantium, Western Europe, and global science and art."}
        </p>
      </div>

      <div className="divide-y divide-[var(--border-hairline)]">
        {SYNC_CHRONICLE.map((row) => {
          const loc = row[lang];
          const node = NODE_BY_ID[row.relatedNodeId];
          return (
            <div key={row.era} className="py-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="font-mono-num text-[11.5px] font-semibold text-[var(--accent-bright)]">
                  {row.era}
                </span>
                {node && (
                  <button
                    type="button"
                    onClick={() => jump(row.relatedNodeId)}
                    className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                  >
                    {node[lang].shortName} →
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: lang === "ka" ? "საქართველო" : "Georgia", text: loc.georgia, accent: true },
                  { label: lang === "ka" ? "ბიზანტია და აღმოსავლეთი" : "Byzantium & East", text: loc.byzantium, accent: false },
                  { label: lang === "ka" ? "დასავლეთი" : "Western World", text: loc.west, accent: false },
                  { label: lang === "ka" ? "მეცნიერება და კულტურა" : "Science & Art", text: loc.scienceArt, accent: false },
                ].map((col, idx) => (
                  <div
                    key={idx}
                    className={`rounded-[6px] border p-3 ${
                      col.accent
                        ? "border-[var(--accent-border)] bg-[var(--bg-canvas)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                    }`}
                  >
                    <div className="font-mono-num text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                      {col.label}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">
                      {col.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/**
 * 4A. Live "Today in the Church Year" Banner
 *     Mounted at the top of ChristianTraditionSection.
 */
export function LiturgicalTodayBanner() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const now = new Date();
  const monthEntry = MONTHLY_CALENDAR_HIGHLIGHTS[now.getMonth()] ?? MONTHLY_CALENDAR_HIGHLIGHTS[0];
  const loc = monthEntry[lang];

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-4 md:p-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div className="space-y-1">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? `საეკლესიო კალენდარი · ${loc.monthName} · ${loc.season}`
              : `LITURGICAL CALENDAR · ${loc.monthName} · ${loc.season}`}
          </div>
          <p className="text-[13.5px] leading-[1.6] text-[var(--text-primary)]">
            <strong className="font-semibold">
              {lang === "ka" ? "თვის მთავარი დღესასწაულები: " : "Major Feasts: "}
            </strong>
            {loc.feasts}
          </p>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            {loc.fastingNote} — <span className="text-[var(--text-primary)]">{loc.readingPrompt}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => jump(monthEntry.relatedNodeId)}
          className="shrink-0 self-start cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-num text-[11.5px] font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)] md:self-center"
        >
          {lang === "ka" ? "დღის საკითხავი →" : "Today's Reading →"}
        </button>
      </div>
    </div>
  );
}

/**
 * 4B. Women Thinkers, Mystics & Saints Gallery (10 Voices)
 *     Mounted inside ChristianTraditionSection as a clean sub-tab.
 */
export function WomenSaintsGallerySection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {WOMEN_SAINTS_THINKERS.map((w) => {
        const loc = w[lang];
        const node = NODE_BY_ID[w.relatedNodeId];
        return (
          <article
            key={w.id}
            className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
          >
            <div>
              <div className="flex items-center gap-3.5">
                <img
                  src={w.image}
                  alt={loc.name}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-[6px] border border-[var(--border-hairline)] object-cover object-top"
                />
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {w.century}
                  </div>
                  <h3 className="font-display text-[19px] font-semibold text-[var(--text-primary)]">
                    {loc.name}
                  </h3>
                  <div className="text-[12px] text-[var(--text-muted)]">{loc.role}</div>
                </div>
              </div>

              <p className="mt-3 text-[13.5px] leading-[1.66] text-[var(--text-primary)]">
                {loc.story}
              </p>
              <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                {loc.contribution}
              </p>
              <p className="font-serif-ed mt-2.5 border-l-2 border-[var(--accent)] pl-3 text-[13px] italic text-[var(--text-primary)]">
                {loc.quote}
              </p>
            </div>

            {node && (
              <div className="mt-3 border-t border-[var(--border-hairline)] pt-2.5">
                <button
                  type="button"
                  onClick={() => jump(w.relatedNodeId)}
                  className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {node[lang].shortName} →
                </button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
