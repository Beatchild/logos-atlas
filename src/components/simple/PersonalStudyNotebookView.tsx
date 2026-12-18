"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BIBLE_BOOKS } from "@/domain/bibleBooks";
import {
  exportNotesToMarkdown,
  type NoteCategory,
  type StudyNote,
} from "@/domain/studyNotebook";
import { useAtlas } from "@/state/AtlasContext";

const NOTEBOOK_KEY = "logos_atlas_notebook_v1";
const HEATMAP_KEY = "logos_atlas_bible_heatmap_v1";

type BookReadStatus = 0 | 1 | 2; // 0 = unread, 1 = reading, 2 = completed

const CATEGORIES: Array<{ id: "all" | NoteCategory; ka: string; en: string }> = [
  { id: "all", ka: "ყველა", en: "All" },
  { id: "bible", ka: "ბიბლია", en: "Scripture" },
  { id: "patristics", ka: "პატრისტიკა", en: "Patristics" },
  { id: "georgia", ka: "საქართველო", en: "Georgia" },
  { id: "philosophy", ka: "ფილოსოფია", en: "Philosophy" },
  { id: "research", ka: "კვლევა", en: "Research" },
];

const STARTER_NOTES: StudyNote[] = [
  {
    id: "starter-logos",
    title: "ლოგოსი — იოანეს პროლოგი და ქართული სკოლა",
    reference: "იოანე 1:1 · იოანე პეტრიწი",
    body: "იოანეს სახარების პირველი სიტყვა აერთიანებს ძველი აღთქმის შემოქმედების სიტყვასა და ბერძნული ფილოსოფიის ლოგოსს — სწორედ ამ ხიდზე ააგო გელათის აკადემიამ ქართული ფილოსოფიური ენა.",
    category: "philosophy",
    createdAt: 1700000000000,
    updatedAt: 1700000000000,
  },
];

export function PersonalStudyNotebookView() {
  const { lang } = useAtlas();
  const [notes, setNotes] = useState<StudyNote[]>(STARTER_NOTES);
  const [filter, setFilter] = useState<"all" | NoteCategory>("all");
  const [query, setQuery] = useState<string>("");

  // Form state
  const [title, setTitle] = useState<string>("");
  const [reference, setReference] = useState<string>("");
  const [body, setBody] = useState<string>("");
  const [category, setCategory] = useState<NoteCategory>("bible");

  // 66-Book Bible Reading Heatmap
  const [heatmap, setHeatmap] = useState<Record<string, BookReadStatus>>({});

  useEffect(() => {
    try {
      const rawNotes = localStorage.getItem(NOTEBOOK_KEY);
      if (rawNotes) {
        const parsed = JSON.parse(rawNotes) as StudyNote[];
        if (Array.isArray(parsed)) setNotes(parsed);
      }
      const rawHeat = localStorage.getItem(HEATMAP_KEY);
      if (rawHeat) {
        const parsed = JSON.parse(rawHeat) as Record<string, BookReadStatus>;
        if (parsed && typeof parsed === "object") setHeatmap(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function saveNotes(next: StudyNote[]) {
    setNotes(next);
    try {
      localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() && !body.trim()) return;
    const now = Date.now();
    const entry: StudyNote = {
      id: `note-${now}`,
      title: title.trim() || (lang === "ka" ? "უსათაურო ჩანაწერი" : "Untitled Note"),
      reference: reference.trim(),
      body: body.trim(),
      category,
      createdAt: now,
      updatedAt: now,
    };
    saveNotes([entry, ...notes]);
    setTitle("");
    setReference("");
    setBody("");
  }

  function handleDeleteNote(id: string) {
    saveNotes(notes.filter((n) => n.id !== id));
  }

  function handleExportMarkdown() {
    const md = exportNotesToMarkdown(notes, lang);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "logos-atlas-study-notebook.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  function cycleBookStatus(code: string) {
    const curr = heatmap[code] ?? 0;
    const nextStatus = ((curr + 1) % 3) as BookReadStatus;
    const next = { ...heatmap, [code]: nextStatus };
    setHeatmap(next);
    try {
      localStorage.setItem(HEATMAP_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((n) => {
      if (filter !== "all" && n.category !== filter) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.reference.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q)
      );
    });
  }, [notes, filter, query]);

  const completedBooks = useMemo(
    () => BIBLE_BOOKS.filter((b) => heatmap[b.code] === 2).length,
    [heatmap]
  );
  const readingBooks = useMemo(
    () => BIBLE_BOOKS.filter((b) => heatmap[b.code] === 1).length,
    [heatmap]
  );

  return (
    <section
      id="academy-study-notebook"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "პერსონალური სასწავლო სივრცე · v5.5"
              : "Personal Study OS · Local & Private"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "სასწავლო რვეული და 66 წიგნის კითხვის რუკა"
              : "Personal Study Notebook & 66-Book Bible Heatmap"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "ჩაინიშნე აზრები, ციტატები და კვლევის შენიშვნები — ყველაფერი ინახება შენს მოწყობილობაზე და 1 კლიკით ექსპორტდება Markdown-ში ან A4 PDF-ში."
              : "Capture reflections, quotes, and research notes privately on your device, export to Markdown for Obsidian/Notion, or print to A4 PDF."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleExportMarkdown} className="btn-ed-secondary">
            {lang === "ka" ? "Markdown (.md) ↓" : "Export Markdown ↓"}
          </button>
          <button
            type="button"
            onClick={() => typeof window !== "undefined" && window.print()}
            className="btn-ed-secondary"
          >
            {lang === "ka" ? "დაბეჭდე / PDF" : "Print / PDF"}
          </button>
        </div>
      </div>

      {/* Notebook Grid: Composer (5 cols) + Notes List (7 cols) */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form onSubmit={handleAddNote} className="space-y-3.5 lg:col-span-5">
          <div className="text-[12px] font-medium text-[var(--text-primary)]">
            {lang === "ka" ? "ახალი ჩანაწერი" : "New Study Note"}
          </div>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={lang === "ka" ? "სათაური (მაგ. ფსალმუნი 22 — სიმშვიდე)" : "Note title..."}
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
          />

          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder={
              lang === "ka"
                ? "წყარო ან მუხლი (მაგ. იოან. 1:1, პეტრიწი)"
                : "Source or verse reference (optional)"
            }
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
          />

          <textarea
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={lang === "ka" ? "შენი აზრი, კონსპექტი ან ციტატა..." : "Write your reflection or quote..."}
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as NoteCategory)}
              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[12px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            >
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                <option key={c.id} value={c.id}>
                  {lang === "ka" ? c.ka : c.en}
                </option>
              ))}
            </select>

            <button type="submit" className="btn-ed-primary">
              {lang === "ka" ? "შენახვა რვეულში +" : "Save Note +"}
            </button>
          </div>
        </form>

        {/* Right: Saved Notes */}
        <div className="space-y-4 border-t border-[var(--border-hairline)] pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  data-active={filter === c.id ? "true" : "false"}
                  onClick={() => setFilter(c.id)}
                  className="btn-ed-chip !px-2.5 !py-1 !text-[11.5px]"
                >
                  {lang === "ka" ? c.ka : c.en}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "ka" ? "ძიება რვეულში..." : "Search notes..."}
              className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-44"
            />
          </div>

          <div className="max-h-[360px] divide-y divide-[var(--border-hairline)] overflow-y-auto border-y border-[var(--border-hairline)]">
            {visibleNotes.map((n) => (
              <article key={n.id} className="space-y-1.5 py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-[16px] font-medium text-[var(--text-primary)]">
                      {n.title}
                    </h3>
                    {n.reference && (
                      <div className="mt-0.5 font-mono-num text-[11px] text-[var(--accent)]">
                        {n.reference}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteNote(n.id)}
                    className="btn-ed-ghost !px-2 !py-0.5 !text-[11px]"
                  >
                    {lang === "ka" ? "წაშლა" : "Delete"}
                  </button>
                </div>
                <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {n.body}
                </p>
              </article>
            ))}
            {visibleNotes.length === 0 && (
              <p className="py-8 text-center text-sm text-[var(--text-muted)]">
                {lang === "ka" ? "ჩანაწერი ვერ მოიძებნა." : "No notes found."}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 66-Book Bible Reading Heatmap */}
      <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h3 className="font-serif text-lg font-medium text-[var(--text-primary)]">
              {lang === "ka"
                ? "ბიბლიის 66 წიგნის კითხვის რუკა (Heatmap)"
                : "66-Book Bible Reading Heatmap"}
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[var(--text-muted)]">
              {lang === "ka"
                ? "დააჭირე ნებისმიერ წიგნს სტატუსის შესაცვლელად: წასაკითხი → კითხვის პროცესში → წაკითხული."
                : "Click any book to cycle status: Unread → Reading → Completed."}
            </p>
          </div>
          <div className="font-mono-num text-[12px] text-[var(--accent)]">
            {lang === "ka"
              ? `წაკითხული: ${completedBooks}/66 · პროცესში: ${readingBooks}`
              : `Completed: ${completedBooks}/66 · Reading: ${readingBooks}`}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-6 md:grid-cols-11">
          {BIBLE_BOOKS.map((book) => {
            const st = heatmap[book.code] ?? 0;
            return (
              <button
                key={book.code}
                type="button"
                onClick={() => cycleBookStatus(book.code)}
                title={lang === "ka" ? book.ka : book.en}
                className={`cursor-pointer rounded border px-2 py-1.5 text-center text-[11px] font-medium transition ${
                  st === 2
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--chrome-active-ink)]"
                    : st === 1
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="truncate">{book.code}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
