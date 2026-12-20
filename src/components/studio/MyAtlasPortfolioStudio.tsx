"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import { ALL_BIBLE_BOOKS_77 } from "@/domain/bibleBooks";
import {
  QUOTE_STUDIO_PRESETS,
  applyPortfolioBackup,
  collectPortfolioStorage,
  exportPortfolioJson,
  getBookChapterCount,
  parsePortfolioBackupJson,
  parsePortfolioSnapshot,
  type PortfolioSnapshot,
} from "@/domain/myAtlasPortfolio";

type CardTheme = "obsidian" | "paper";
type CardRatio = "portrait" | "landscape";

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function MyAtlasPortfolioStudio() {
  const { lang } = useAtlas();
  const [activeTab, setActiveTab] = useState<"dashboard" | "quote">("dashboard");
  const [snapshot, setSnapshot] = useState<PortfolioSnapshot>(() =>
    parsePortfolioSnapshot({})
  );
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Quote PNG Studio state
  const [quoteText, setQuoteText] = useState<string>(QUOTE_STUDIO_PRESETS[0].textKa);
  const [quoteSource, setQuoteSource] = useState<string>(QUOTE_STUDIO_PRESETS[0].sourceKa);
  const [quoteEra, setQuoteEra] = useState<string>(QUOTE_STUDIO_PRESETS[0].era);
  const [cardTheme, setCardTheme] = useState<CardTheme>("obsidian");
  const [cardRatio, setCardRatio] = useState<CardRatio>("portrait");

  const refreshSnapshot = useCallback(() => {
    const raw = collectPortfolioStorage();
    setSnapshot(parsePortfolioSnapshot(raw));
  }, []);

  useEffect(() => {
    refreshSnapshot();
  }, [refreshSnapshot]);

  const toggleBookComplete = (bookCode: string, totalChapters: number) => {
    if (typeof window === "undefined") return;
    try {
      const existingRaw = window.localStorage.getItem("logos-atlas-read-chapters-v20");
      const map: Record<string, number[]> = existingRaw
        ? (JSON.parse(existingRaw) as Record<string, number[]>)
        : {};
      const current = map[bookCode] ?? [];
      if (current.length >= totalChapters) {
        delete map[bookCode];
      } else {
        map[bookCode] = Array.from({ length: totalChapters }, (_, i) => i + 1);
      }
      window.localStorage.setItem(
        "logos-atlas-read-chapters-v20",
        JSON.stringify(map)
      );
      refreshSnapshot();
    } catch {
      // ignore storage errors
    }
  };

  const handleExportJson = () => {
    const raw = collectPortfolioStorage();
    const json = exportPortfolioJson(raw);
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const today = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `logos-atlas-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(
      lang === "ka"
        ? "სრული ბექაპი ჩამოტვირთულია JSON ფაილად."
        : "Full portfolio backup downloaded as JSON."
    );
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parsePortfolioBackupJson(text);
      if (!parsed) {
        setStatusMsg(
          lang === "ka"
            ? "ფაილის ფორმატი არასწორია (აირჩიე LOGOS ATLAS JSON ბექაპი)."
            : "Invalid backup file format."
        );
        return;
      }
      const applied = applyPortfolioBackup(parsed);
      refreshSnapshot();
      setStatusMsg(
        lang === "ka"
          ? `აღდგენა წარმატებულია (${applied} მონაცემთა ბლოკი).`
          : `Backup restored cleanly (${applied} storage keys).`
      );
    } catch {
      setStatusMsg(
        lang === "ka" ? "ფაილის წაკითხვა ვერ მოხერხდა." : "Failed to read backup file."
      );
    } finally {
      e.target.value = "";
    }
  };

  const handleDownloadPng = () => {
    const width = cardRatio === "portrait" ? 1080 : 1200;
    const height = cardRatio === "portrait" ? 1350 : 630;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isObsidian = cardTheme === "obsidian";
    const bg = isObsidian ? "#09090B" : "#FAF8F4";
    const panel = isObsidian ? "#111113" : "#FFFFFF";
    const border = isObsidian ? "rgba(255,255,255,0.12)" : "#E4E4E7";
    const ink = isObsidian ? "#F4F4F5" : "#09090B";
    const muted = isObsidian ? "#A1A1AA" : "#52525B";
    const accent = isObsidian ? "#C89B63" : "#9A6B2F";

    // Canvas Background
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Outer precision frame
    const pad = cardRatio === "portrait" ? 72 : 48;
    ctx.fillStyle = panel;
    ctx.fillRect(pad, pad, width - pad * 2, height - pad * 2);
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

    // Top Eyebrow + Era
    const innerPad = cardRatio === "portrait" ? 128 : 92;
    ctx.fillStyle = accent;
    ctx.font = `600 ${cardRatio === "portrait" ? 22 : 18}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillText("LOGOS ATLAS · 3,500-YEAR ARCHIVE", innerPad, pad + (cardRatio === "portrait" ? 76 : 56));

    if (quoteEra.trim()) {
      ctx.fillStyle = muted;
      const eraWidth = ctx.measureText(quoteEra.trim()).width;
      ctx.fillText(
        quoteEra.trim(),
        width - innerPad - eraWidth,
        pad + (cardRatio === "portrait" ? 76 : 56)
      );
    }

    // Accent hairline rule
    ctx.fillStyle = accent;
    ctx.fillRect(innerPad, pad + (cardRatio === "portrait" ? 106 : 78), 72, 2);

    // Main Quote Text (auto-wrapped)
    const fontSize =
      cardRatio === "portrait"
        ? quoteText.length > 130
          ? 40
          : 50
        : quoteText.length > 120
          ? 30
          : 38;
    const lineHeight = Math.round(fontSize * 1.42);
    ctx.fillStyle = ink;
    ctx.font = `500 ${fontSize}px Georgia, "Times New Roman", serif`;
    const maxTextWidth = width - innerPad * 2;
    const lines = wrapCanvasLines(ctx, `„${quoteText.trim()}“`, maxTextWidth);
    const totalTextH = lines.length * lineHeight;
    let startY = Math.round(height / 2 - totalTextH / 2 + fontSize * 0.35);
    for (const line of lines) {
      ctx.fillText(line, innerPad, startY);
      startY += lineHeight;
    }

    // Footer divider + Source
    const footerY = height - pad - (cardRatio === "portrait" ? 78 : 56);
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(innerPad, footerY - 38);
    ctx.lineTo(width - innerPad, footerY - 38);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = `600 ${cardRatio === "portrait" ? 24 : 20}px Georgia, serif`;
    ctx.fillText(quoteSource.trim(), innerPad, footerY);

    ctx.fillStyle = muted;
    ctx.font = `500 ${cardRatio === "portrait" ? 18 : 15}px ui-monospace, monospace`;
    const brandUrl = "logos-atlas.tbilisimap.workers.dev";
    const urlW = ctx.measureText(brandUrl).width;
    ctx.fillText(brandUrl, width - innerPad - urlW, footerY);

    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `logos-atlas-quote-${cardRatio}-${cardTheme}.png`;
    a.click();
  };

  const testamentGroups = useMemo(
    () => [
      {
        id: "OT",
        labelKa: "ძველი აღთქმა (39)",
        labelEn: "Old Testament (39)",
        books: ALL_BIBLE_BOOKS_77.filter((b) => b.testament === "OT"),
      },
      {
        id: "DC",
        labelKa: "დეუტეროკანონი (11)",
        labelEn: "Deuterocanon (11)",
        books: ALL_BIBLE_BOOKS_77.filter((b) => b.testament === "DC"),
      },
      {
        id: "NT",
        labelKa: "ახალი აღთქმა (27)",
        labelEn: "New Testament (27)",
        books: ALL_BIBLE_BOOKS_77.filter((b) => b.testament === "NT"),
      },
    ],
    []
  );

  return (
    <section
      id="studio-my-atlas"
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header + Mode Toggle */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? "LOGOS ATLAS v20.0 · პერსონალური პორტფოლიო · 77 წიგნი · PNG სტუდია"
              : "LOGOS ATLAS v20.0 · PERSONAL PORTFOLIO · 77 BOOKS · PNG QUOTE STUDIO"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "ჩემი ატლასი — პროგრესის დაფა და ციტატის PNG სტუდია"
              : "My Atlas — 77-Book Progress Dashboard & PNG Quote Studio"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("dashboard")}
            className={`btn-ed-chip ${
              activeTab === "dashboard"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka" ? "77-წიგნიანი დაფა & ბექაპი" : "77-Book Dashboard & Backup"}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("quote")}
            className={`btn-ed-chip ${
              activeTab === "quote"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka" ? "ციტატის PNG სტუდია" : "PNG Quote Card Studio"}
          </button>
        </div>
      </div>

      {/* TAB 1: 77-BOOK PORTFOLIO DASHBOARD + JSON BACKUP */}
      {activeTab === "dashboard" && (
        <div className="mt-5 space-y-5">
          {/* 4 Key Metrics */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "წაკითხული თავი" : "Chapters Read"}
              </div>
              <div className="mt-1 font-mono text-[20px] font-semibold tabular-nums text-[var(--accent)]">
                {snapshot.totalChaptersRead.toLocaleString()}{" "}
                <span className="text-[11px] font-normal text-[var(--text-muted)]">
                  / {snapshot.totalBibleChapters.toLocaleString()} ({snapshot.completionPct}%)
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "დასრულებული წიგნი" : "Books Completed"}
              </div>
              <div className="mt-1 font-mono text-[20px] font-semibold tabular-nums text-[var(--text-primary)]">
                {snapshot.booksCompleted}{" "}
                <span className="text-[11px] font-normal text-[var(--text-muted)]">/ 77</span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "365-დღიანი გეგმა" : "365-Day Plan"}
              </div>
              <div className="mt-1 font-mono text-[20px] font-semibold tabular-nums text-[var(--text-primary)]">
                {snapshot.planDaysDone}{" "}
                <span className="text-[11px] font-normal text-[var(--text-muted)]">/ 365</span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "ჩანაწერი · კვანძი" : "Notes · Nodes"}
              </div>
              <div className="mt-1 font-mono text-[20px] font-semibold tabular-nums text-[var(--text-primary)]">
                {snapshot.savedNotesCount}{" "}
                <span className="text-[11px] font-normal text-[var(--text-muted)]">
                  · {snapshot.exploredNodesCount}
                </span>
              </div>
            </div>
          </div>

          {/* 77-Book Interactive Heatmap */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {lang === "ka"
                  ? "77 წიგნის კითხვის სითბური რუკა (დააკლიკე წიგნის მოსანიშნად)"
                  : "77-BOOK READING HEATMAP — CLICK ANY BOOK TO TOGGLE COMPLETION"}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="btn-ed-secondary text-[11.5px]"
                >
                  {lang === "ka" ? "JSON ბექაპის ჩამოტვირთვა" : "Export JSON Backup"}
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-ed-secondary text-[11.5px]"
                >
                  {lang === "ka" ? "ბექაპის აღდგენა" : "Restore Backup"}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </div>
            </div>

            {statusMsg && (
              <div className="mb-3 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 text-[12px] text-[var(--accent)]">
                {statusMsg}
              </div>
            )}

            <div className="space-y-4">
              {testamentGroups.map((group) => (
                <div key={group.id}>
                  <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {lang === "ka" ? group.labelKa : group.labelEn}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-11">
                    {group.books.map((book) => {
                      const totalCh = getBookChapterCount(book.code);
                      const readCount = snapshot.readChaptersByBook[book.code]?.length ?? 0;
                      const isDone = readCount >= totalCh;
                      const isPartial = readCount > 0 && !isDone;
                      return (
                        <button
                          key={book.code}
                          type="button"
                          onClick={() => toggleBookComplete(book.code, totalCh)}
                          title={`${lang === "ka" ? book.ka : book.en} (${readCount}/${totalCh})`}
                          className={`flex flex-col items-start rounded-lg border px-2 py-1.5 text-left transition-colors ${
                            isDone
                              ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                              : isPartial
                                ? "border-[var(--accent-border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-border)]"
                          }`}
                        >
                          <span className="font-mono text-[10px] font-semibold">
                            {book.code}
                          </span>
                          <span className="w-full truncate text-[10px] opacity-85">
                            {lang === "ka" ? book.ka : book.en}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PNG QUOTE CARD STUDIO */}
      {activeTab === "quote" && (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-4 lg:col-span-6">
            <div>
              <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "არჩეული ციტატები (11):" : "Curated Presets (11):"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUOTE_STUDIO_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setQuoteText(lang === "ka" ? preset.textKa : preset.textEn);
                      setQuoteSource(lang === "ka" ? preset.sourceKa : preset.sourceEn);
                      setQuoteEra(preset.era);
                    }}
                    className="btn-ed-chip text-[11px]"
                  >
                    {lang === "ka" ? preset.sourceKa.split("·")[0].trim() : preset.sourceEn.split("·")[0].trim()}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {lang === "ka" ? "ციტატის ტექსტი" : "Quote Text"}
                </span>
                <textarea
                  rows={3}
                  value={quoteText}
                  onChange={(e) => setQuoteText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <label className="block sm:col-span-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {lang === "ka" ? "წყარო / ავტორი" : "Source / Author"}
                  </span>
                  <input
                    type="text"
                    value={quoteSource}
                    onChange={(e) => setQuoteSource(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[13px] text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {lang === "ka" ? "ეპოქა" : "Era"}
                  </span>
                  <input
                    type="text"
                    value={quoteEra}
                    onChange={(e) => setQuoteEra(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[13px] text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCardTheme("obsidian")}
                className={`btn-ed-chip text-[11.5px] ${
                  cardTheme === "obsidian"
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : ""
                }`}
              >
                {lang === "ka" ? "ობსიდიანი & ბრინჯაო" : "Obsidian Bronze"}
              </button>
              <button
                type="button"
                onClick={() => setCardTheme("paper")}
                className={`btn-ed-chip text-[11.5px] ${
                  cardTheme === "paper"
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : ""
                }`}
              >
                {lang === "ka" ? "საარქივო ქაღალდი" : "Archival Paper"}
              </button>
              <button
                type="button"
                onClick={() => setCardRatio("portrait")}
                className={`btn-ed-chip text-[11.5px] ${
                  cardRatio === "portrait"
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : ""
                }`}
              >
                1080×1350
              </button>
              <button
                type="button"
                onClick={() => setCardRatio("landscape")}
                className={`btn-ed-chip text-[11.5px] ${
                  cardRatio === "landscape"
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : ""
                }`}
              >
                1200×630
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadPng}
              className="btn-ed-primary w-full sm:w-auto"
            >
              {lang === "ka" ? "PNG ბარათის ჩამოტვირთვა ↓" : "Download High-Res PNG ↓"}
            </button>
          </div>

          {/* Live Editorial Preview */}
          <div className="flex items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 lg:col-span-6">
            <div
              className={`flex w-full flex-col justify-between rounded-xl border p-6 transition-all ${
                cardRatio === "portrait" ? "aspect-[4/5] max-w-[340px]" : "aspect-[1200/630] max-w-[460px]"
              }`}
              style={{
                backgroundColor: cardTheme === "obsidian" ? "#111113" : "#FFFFFF",
                borderColor: cardTheme === "obsidian" ? "rgba(255,255,255,0.14)" : "#E4E4E7",
                color: cardTheme === "obsidian" ? "#F4F4F5" : "#09090B",
              }}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                <span style={{ color: cardTheme === "obsidian" ? "#C89B63" : "#9A6B2F" }}>
                  LOGOS ATLAS
                </span>
                <span style={{ color: cardTheme === "obsidian" ? "#A1A1AA" : "#52525B" }}>
                  {quoteEra}
                </span>
              </div>

              <p className="my-4 font-serif text-[16px] leading-relaxed md:text-[18px]">
                „{quoteText}“
              </p>

              <div
                className="border-t pt-3 font-serif text-[12px]"
                style={{
                  borderColor: cardTheme === "obsidian" ? "rgba(255,255,255,0.10)" : "#E4E4E7",
                  color: cardTheme === "obsidian" ? "#C89B63" : "#9A6B2F",
                }}
              >
                {quoteSource}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
