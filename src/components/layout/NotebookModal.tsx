"use client";

import React, { useEffect, useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

interface NotebookEntry {
  nodeId: string;
  note: string;
  savedAt: number;
}

const STORAGE_KEY = "logos-atlas-notebook-v1";

export function readNotebookEntries(): NotebookEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleNotebookBookmark(nodeId: string): boolean {
  const entries = readNotebookEntries();
  const exists = entries.some((e) => e.nodeId === nodeId);
  const next = exists
    ? entries.filter((e) => e.nodeId !== nodeId)
    : [{ nodeId, note: "", savedAt: Date.now() }, ...entries];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return !exists;
}

export function NotebookModal({ onClose }: { onClose: () => void }) {
  const { lang, eraColors, setLens, selectNode, exportObsidianNotes } = useAtlas();
  const [entries, setEntries] = useState<NotebookEntry[]>([]);

  useEffect(() => {
    setEntries(readNotebookEntries());
  }, []);

  const persist = (next: NotebookEntry[]) => {
    setEntries(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const updateNote = (nodeId: string, note: string) => {
    persist(entries.map((e) => (e.nodeId === nodeId ? { ...e, note } : e)));
  };

  const removeEntry = (nodeId: string) => {
    persist(entries.filter((e) => e.nodeId !== nodeId));
  };

  const printPdfMonograph = () => {
    if (typeof window === "undefined") return;
    const htmlRows = entries
      .map((entry) => {
        const n = NODE_BY_ID[entry.nodeId];
        if (!n) return "";
        return `
          <article style="margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid #d6d1c6;">
            <div style="font-family:monospace;font-size:11px;color:#5f5a50;">${n.code} · ${n.year} · ${n.geo[lang]}</div>
            <h2 style="font-family:Georgia,serif;font-size:22px;margin:4px 0 6px;">${n[lang].name}</h2>
            <p style="font-size:13.5px;line-height:1.65;margin:0 0 8px;">${n[lang].essence}</p>
            ${entry.note ? `<blockquote style="border-left:2px solid #B83B28;padding-left:12px;margin:8px 0;font-style:italic;color:#141311;">${entry.note}</blockquote>` : ""}
          </article>
        `;
      })
      .join("");

    const win = window.open("", "_blank", "width=840,height=920");
    if (!win) return;
    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Logos Atlas — ${lang === "ka" ? "მკვლევრის რვეული" : "Researcher Monograph"}</title>
        </head>
        <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#FAF8F3;color:#141311;max-width:740px;margin:40px auto;padding:0 24px;">
          <header style="border-bottom:2px solid #141311;padding-bottom:12px;margin-bottom:28px;">
            <div style="font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#B83B28;">LOGOS ATLAS · RESEARCHER MONOGRAPH</div>
            <h1 style="font-family:Georgia,serif;font-size:32px;margin:6px 0 0;">${lang === "ka" ? "მკვლევრის რვეული და სანიშნეები" : "Curated Notes & Bookmarks"}</h1>
          </header>
          ${htmlRows || `<p>${lang === "ka" ? "სანიშნეები ჯერ არ არის დამატებული." : "No bookmarks saved yet."}</p>`}
          <script>window.print();</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal flex max-h-[86vh] w-full max-w-[720px] flex-col overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_24px_60px_rgba(20,19,17,0.22)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-6 py-4">
          <div>
            <div className="font-mono-num text-[10px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "პირადი არქივი" : "PERSONAL ARCHIVE"} · {entries.length}
            </div>
            <h2 className="font-display text-[22px] font-semibold">
              {lang === "ka" ? "მკვლევრის რვეული" : "Researcher Notebook"}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportObsidianNotes}
              className="cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-num text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              Obsidian .md
            </button>
            <button
              type="button"
              onClick={printPdfMonograph}
              disabled={entries.length === 0}
              className="cursor-pointer rounded-[6px] bg-[var(--chrome-active-bg)] px-3 py-1 font-mono-num text-[11px] font-medium text-[var(--chrome-active-ink)] disabled:opacity-40"
            >
              {lang === "ka" ? "PDF / ბეჭდვა" : "Print / PDF"}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--border-hairline)] text-[var(--text-secondary)]"
            >
              ×
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-6">
          {entries.length === 0 ? (
            <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center">
              <p className="text-[14px] font-medium text-[var(--text-primary)]">
                {lang === "ka"
                  ? "შენი რვეული ჯერ ცარიელია"
                  : "Your researcher notebook is empty"}
              </p>
              <p className="mt-1.5 text-[12.5px] text-[var(--text-secondary)]">
                {lang === "ka"
                  ? "გახსენი ნებისმიერი კვანძი ატლასში და დააჭირე „რვეულში შენახვა“ ღილაკს, რომ ჩაინიშნო იდეები და შემდეგ PDF-ად დაბეჭდო."
                  : "Open any thinker or scripture node in the Atlas and click 'Save to Notebook' to collect bookmarks, write personal notes, and print a clean PDF monograph."}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {entries.map((entry) => {
                const n = NODE_BY_ID[entry.nodeId];
                if (!n) return null;
                return (
                  <div
                    key={entry.nodeId}
                    className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLens("atlas");
                          selectNode(n.id);
                          onClose();
                        }}
                        className="cursor-pointer text-left hover:text-[var(--accent-bright)]"
                      >
                        <div className="flex items-center gap-1.5 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                          <span className="is-dot h-2 w-2" style={{ background: eraColors[n.era] }} />
                          <span>{n.year}</span>
                          <span>·</span>
                          <span>{n.geo[lang]}</span>
                        </div>
                        <div className="font-display mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">
                          {n[lang].name}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeEntry(entry.nodeId)}
                        className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--danger)]"
                      >
                        {lang === "ka" ? "წაშლა ×" : "Remove ×"}
                      </button>
                    </div>
                    <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">
                      {n[lang].essence}
                    </p>
                    <textarea
                      value={entry.note}
                      onChange={(e) => updateNote(entry.nodeId, e.target.value)}
                      rows={2}
                      placeholder={
                        lang === "ka"
                          ? "დაამატე შენი შენიშვნა ან ციტატა..."
                          : "Add your personal reflection or citation note..."
                      }
                      className="mt-2.5 w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
