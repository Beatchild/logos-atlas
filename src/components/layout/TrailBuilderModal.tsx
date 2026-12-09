"use client";

import React, { useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { buildObsidianMarkdown } from "@/domain/markdownExport";
import { useAtlas } from "@/state/AtlasContext";

export function TrailBuilderModal() {
  const {
    lang,
    canon,
    visibleNodes,
    visibleEdges,
    eraColors,
    trailOpen,
    setTrailOpen,
    setLens,
    runShortestPath,
  } = useAtlas();

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>(["gen-1", "john-1", "petritsi"]);
  const [pickerId, setPickerId] = useState<string>("plato");
  const [copied, setCopied] = useState(false);

  if (!trailOpen) return null;

  const addStop = () => {
    if (selectedIds.length >= 6 || selectedIds.includes(pickerId)) return;
    setSelectedIds((prev) => [...prev, pickerId]);
  };

  const removeStop = (id: string) => {
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  };

  const handleCopyShare = () => {
    if (selectedIds.length < 2 || typeof window === "undefined") return;
    const from = selectedIds[0];
    const to = selectedIds[selectedIds.length - 1];
    const url = `${window.location.origin}/?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&lang=${lang}&canon=${canon}`;
    void navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadMd = () => {
    const header = title.trim() ? `# ${title.trim()}\n\n${note.trim() ? `> ${note.trim()}\n\n` : ""}` : "";
    const body = buildObsidianMarkdown({
      exploredIds: selectedIds,
      nodes: visibleNodes,
      edges: visibleEdges,
      shortestPath: selectedIds.length >= 2 ? selectedIds : null,
      lang,
      canon,
    });
    const blob = new Blob([`${header}${body}`], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logos-atlas-custom-trail-${lang}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === "ka" ? "შექმენი შენი ბილიკი" : "Build Your Custom Trail"}
      onClick={(e) => {
        if (e.target === e.currentTarget) setTrailOpen(false);
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
    >
      <div className="animate-modal flex max-h-[88vh] w-full max-w-[640px] flex-col overflow-hidden rounded-[8px] border border-[var(--border-hover)] bg-[var(--bg-surface)] shadow-[0_16px_48px_rgba(20,19,17,0.16)]">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3.5">
          <div>
            <div className="font-mono-num text-[10px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "საკუთარი ბილიკის შექმნა და გაზიარება" : "CUSTOM TRAIL BUILDER"}
            </div>
            <h2 className="font-display text-[22px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "დახაზე და გააზიარე შენი კავშირი" : "Compose & Share Your Own Thread"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setTrailOpen(false)}
            aria-label="Close"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            ×
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={lang === "ka" ? "ბილიკის სათაური (მაგ. თავისუფლების ხაზი)" : "Trail title (e.g. Thread of Freedom)"}
              className="h-9 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[13px] text-[var(--text-primary)]"
            />
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={lang === "ka" ? "მოკლე კომენტარი (არასავალდებულო)" : "Short curatorial note (optional)"}
              className="h-9 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[13px] text-[var(--text-primary)]"
            />
          </div>

          {/* Add Node Selector */}
          <div className="flex gap-2">
            <select
              value={pickerId}
              onChange={(e) => setPickerId(e.target.value)}
              className="h-9 flex-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[13px] text-[var(--text-primary)]"
            >
              {visibleNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n[lang].name} ({n.year})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={addStop}
              disabled={selectedIds.length >= 6}
              className="h-9 cursor-pointer rounded-[6px] border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-4 text-[12.5px] font-medium text-[var(--chrome-active-ink)] disabled:opacity-40"
            >
              {lang === "ka" ? "+ დამატება" : "+ Add Stop"}
            </button>
          </div>

          {/* Current Trail Chain */}
          <div className="space-y-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
            <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka"
                ? `შენი ჯაჭვი (${selectedIds.length} / 6 წერტილი)`
                : `YOUR THREAD (${selectedIds.length} / 6 STOPS)`}
            </div>
            {selectedIds.length === 0 ? (
              <p className="text-[12.5px] text-[var(--text-muted)]">
                {lang === "ka" ? "დაამატე მინიმუმ 2 წერტილი." : "Add at least 2 stops."}
              </p>
            ) : (
              <ol className="space-y-1.5">
                {selectedIds.map((id, idx) => {
                  const n = NODE_BY_ID[id];
                  if (!n) return null;
                  return (
                    <li
                      key={id}
                      className="flex items-center justify-between gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-[13px]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">
                          0{idx + 1}
                        </span>
                        <span
                          className="is-dot h-2 w-2 shrink-0"
                          style={{ background: eraColors[n.era] }}
                        />
                        <span className="truncate font-medium text-[var(--text-primary)]">
                          {n[lang].name}
                        </span>
                        <span className="font-mono-num shrink-0 text-[10.5px] text-[var(--text-muted)]">
                          {n.year}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeStop(id)}
                        className="text-[var(--text-muted)] hover:text-[var(--danger)]"
                      >
                        ×
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              disabled={selectedIds.length < 2}
              onClick={() => {
                setLens("atlas");
                runShortestPath(selectedIds[0], selectedIds[selectedIds.length - 1]);
                setTrailOpen(false);
              }}
              className="h-9 flex-1 cursor-pointer rounded-[6px] bg-[var(--chrome-active-bg)] px-4 text-[12.5px] font-medium text-[var(--chrome-active-ink)] disabled:opacity-40"
            >
              {lang === "ka" ? "გახსენი ატლასზე →" : "Trace on Atlas →"}
            </button>
            <button
              type="button"
              disabled={selectedIds.length < 2}
              onClick={handleCopyShare}
              className="h-9 cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-[12.5px] font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] disabled:opacity-40"
            >
              {copied
                ? lang === "ka"
                  ? "ბმული დაკოპირდა!"
                  : "Link Copied!"
                : lang === "ka"
                  ? "გაზიარების ბმული"
                  : "Copy Share URL"}
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={handleDownloadMd}
              className="h-9 cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 font-mono-num text-[11.5px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] disabled:opacity-40"
            >
              .md ↓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
