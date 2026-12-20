"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ALL_BIBLE_BOOKS_77 } from "@/domain/bibleBooks";
import { ALL_CHAPTER_COMMENTARIES } from "@/data/knowledge/bible-verse-commentaries";
import { useAtlas } from "@/state/AtlasContext";

type SanctuaryTheme = "obsidian" | "sepia" | "paper";

const BIBLE_CACHE_NAME = "logos-bible-offline-v12";
const SANCTUARY_PREFS_KEY = "logos_sanctuary_prefs_v12";

const THEME_STYLES: Record<
  SanctuaryTheme,
  { bg: string; surface: string; border: string; text: string; muted: string; accent: string; labelKa: string; labelEn: string }
> = {
  obsidian: {
    bg: "#09090B",
    surface: "#111113",
    border: "rgba(255,255,255,0.10)",
    text: "#F4F4F5",
    muted: "#A1A1AA",
    accent: "#E5A95C",
    labelKa: "ობსიდიანი",
    labelEn: "Obsidian",
  },
  sepia: {
    bg: "#F4ECD8",
    surface: "#ECE1C6",
    border: "rgba(92,70,40,0.16)",
    text: "#2C2216",
    muted: "#6E5A3E",
    accent: "#9A5B13",
    labelKa: "სეფია",
    labelEn: "Sepia",
  },
  paper: {
    bg: "#FAF9F5",
    surface: "#F2F0E8",
    border: "rgba(24,24,27,0.12)",
    text: "#18181B",
    muted: "#52525B",
    accent: "#B45309",
    labelKa: "ქაღალდი",
    labelEn: "Paper",
  },
};

export function SanctuaryAndOfflineBar() {
  const { lang } = useAtlas();

  // Offline PWA Bible Cache state
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [cachedCount, setCachedCount] = useState<number>(0);
  const [downloading, setDownloading] = useState<boolean>(false);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);

  // Sanctuary Full-Screen Reader state
  const [open, setOpen] = useState<boolean>(false);
  const [bookCode, setBookCode] = useState<string>("JHN");
  const [chapterNum, setChapterNum] = useState<number>(1);
  const [bookData, setBookData] = useState<Record<string, Record<string, string>> | null>(null);
  const [loadingChapter, setLoadingChapter] = useState<boolean>(false);
  const [showNote, setShowNote] = useState<boolean>(true);

  const [sTheme, setSTheme] = useState<SanctuaryTheme>("obsidian");
  const [fontSize, setFontSize] = useState<number>(20);
  const [lineHeight, setLineHeight] = useState<number>(1.85);
  const [useSerif, setUseSerif] = useState<boolean>(true);

  // Continuous Hands-Free Audio Bible + Sleep Timer (v13.5)
  const [isListening, setIsListening] = useState<boolean>(false);
  const [activeVerseIdx, setActiveVerseIdx] = useState<number | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [sleepMinutes, setSleepMinutes] = useState<number>(0); // 0 = off, 15, 30, 60
  const [sleepEndsAt, setSleepEndsAt] = useState<number | null>(null);
  const autoAdvanceRef = React.useRef<boolean>(false);

  const refreshCachedCount = useCallback(async () => {
    if (typeof window === "undefined" || !("caches" in window)) return;
    try {
      const cache = await caches.open(BIBLE_CACHE_NAME);
      const keys = await cache.keys();
      const count = keys.filter(
        (k) => k.url.includes("/bible/ka/") && !k.url.includes("/_")
      ).length;
      setCachedCount(Math.min(77, count));
    } catch {
      // ignore cache API restriction
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOnline(navigator.onLine);
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    void refreshCachedCount();

    try {
      const raw = localStorage.getItem(SANCTUARY_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<{
          sTheme: SanctuaryTheme;
          fontSize: number;
          lineHeight: number;
          useSerif: boolean;
        }>;
        if (parsed.sTheme && parsed.sTheme in THEME_STYLES) setSTheme(parsed.sTheme);
        if (typeof parsed.fontSize === "number") setFontSize(parsed.fontSize);
        if (typeof parsed.lineHeight === "number") setLineHeight(parsed.lineHeight);
        if (typeof parsed.useSerif === "boolean") setUseSerif(parsed.useSerif);
      }
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, [refreshCachedCount]);

  useEffect(() => {
    try {
      localStorage.setItem(
        SANCTUARY_PREFS_KEY,
        JSON.stringify({ sTheme, fontSize, lineHeight, useSerif })
      );
    } catch {
      // ignore
    }
  }, [sTheme, fontSize, lineHeight, useSerif]);

  const handleDownloadOfflineBible = async () => {
    if (downloading || typeof window === "undefined" || !("caches" in window)) return;
    setDownloading(true);
    setDownloadProgress(0);
    try {
      const cache = await caches.open(BIBLE_CACHE_NAME);
      let done = 0;
      const batchSize = 6;
      const urls = ALL_BIBLE_BOOKS_77.map((b) => `/bible/ka/${b.code}.json`);
      for (let i = 0; i < urls.length; i += batchSize) {
        const batch = urls.slice(i, i + batchSize);
        await Promise.all(
          batch.map(async (url) => {
            try {
              const existing = await cache.match(url);
              if (!existing) {
                const res = await fetch(url);
                if (res.ok) await cache.put(url, res);
              }
            } catch {
              // skip individual failure
            } finally {
              done++;
              setDownloadProgress(done);
            }
          })
        );
      }
      await refreshCachedCount();
    } finally {
      setDownloading(false);
    }
  };

  const handleClearOfflineBible = async () => {
    if (typeof window === "undefined" || !("caches" in window)) return;
    try {
      await caches.delete(BIBLE_CACHE_NAME);
      setCachedCount(0);
    } catch {
      // ignore
    }
  };

  // Load book JSON when Sanctuary Reader is open
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoadingChapter(true);
    fetch(`/bible/ka/${bookCode}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Record<string, Record<string, string>> | null) => {
        if (!cancelled && data) {
          setBookData(data);
          const chaps = Object.keys(data).map(Number).filter((n) => !isNaN(n));
          if (chaps.length > 0 && !data[String(chapterNum)]) {
            setChapterNum(chaps[0]);
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingChapter(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, bookCode, chapterNum]);

  const availableChapters = useMemo(() => {
    if (!bookData) return [1];
    return Object.keys(bookData)
      .map(Number)
      .filter((n) => !isNaN(n))
      .sort((a, b) => a - b);
  }, [bookData]);

  const currentVerses = useMemo(() => {
    if (!bookData) return [];
    const ch = bookData[String(chapterNum)];
    if (!ch) return [];
    return Object.entries(ch)
      .map(([v, text]) => ({ num: Number(v), text }))
      .sort((a, b) => a.num - b.num);
  }, [bookData, chapterNum]);

  const currentBookMeta = useMemo(
    () => ALL_BIBLE_BOOKS_77.find((b) => b.code === bookCode) ?? ALL_BIBLE_BOOKS_77[0],
    [bookCode]
  );

  const commentary = ALL_CHAPTER_COMMENTARIES[`${bookCode}.${chapterNum}`] ?? null;

  const stopAudio = useCallback(() => {
    autoAdvanceRef.current = false;
    setIsListening(false);
    setActiveVerseIdx(null);
    setSleepEndsAt(null);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakChapterFrom = useCallback(
    (startIndex: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      if (currentVerses.length === 0) return;

      window.speechSynthesis.cancel();
      autoAdvanceRef.current = true;
      setIsListening(true);

      const speakNext = (idx: number) => {
        if (!autoAdvanceRef.current) return;
        if (sleepEndsAt && Date.now() >= sleepEndsAt) {
          stopAudio();
          return;
        }
        if (idx >= currentVerses.length) {
          // Auto-advance to next chapter!
          const curIdx = availableChapters.indexOf(chapterNum);
          if (curIdx >= 0 && curIdx < availableChapters.length - 1) {
            setChapterNum(availableChapters[curIdx + 1]);
          } else {
            stopAudio();
          }
          return;
        }
        setActiveVerseIdx(idx);
        const utter = new SpeechSynthesisUtterance(currentVerses[idx].text);
        utter.lang = "ka-GE";
        utter.rate = speechRate;
        utter.onend = () => {
          if (autoAdvanceRef.current) speakNext(idx + 1);
        };
        utter.onerror = () => {
          stopAudio();
        };
        window.speechSynthesis.speak(utter);
      };

      speakNext(startIndex);
    },
    [availableChapters, chapterNum, currentVerses, sleepEndsAt, speechRate, stopAudio]
  );

  // If chapter auto-advanced while listening, continue speaking the new chapter
  useEffect(() => {
    if (!open) {
      stopAudio();
      return;
    }
    if (isListening && autoAdvanceRef.current && !loadingChapter && currentVerses.length > 0) {
      speakChapterFrom(0);
    }
  }, [open, chapterNum, loadingChapter, currentVerses.length, isListening, speakChapterFrom, stopAudio]);

  // Sleep timer enforcement
  useEffect(() => {
    if (!isListening || !sleepMinutes) {
      setSleepEndsAt(null);
      return;
    }
    const endsAt = Date.now() + sleepMinutes * 60_000;
    setSleepEndsAt(endsAt);
    const timer = window.setTimeout(() => stopAudio(), sleepMinutes * 60_000);
    return () => window.clearTimeout(timer);
  }, [isListening, sleepMinutes, stopAudio]);

  // Keyboard shortcuts inside Sanctuary Reader
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "ArrowRight") {
        const idx = availableChapters.indexOf(chapterNum);
        if (idx >= 0 && idx < availableChapters.length - 1) {
          setChapterNum(availableChapters[idx + 1]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = availableChapters.indexOf(chapterNum);
        if (idx > 0) {
          setChapterNum(availableChapters[idx - 1]);
        }
      } else if (e.key === "+" || e.key === "=") {
        setFontSize((s) => Math.min(28, s + 1));
      } else if (e.key === "-") {
        setFontSize((s) => Math.max(15, s - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, availableChapters, chapterNum]);

  const palette = THEME_STYLES[sTheme];

  return (
    <>
      {/* Compact Editorial Bar: Sanctuary Reader + Offline-First PWA */}
      <div
        id="reading-sanctuary-offline"
        className="scroll-mt-8 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 md:flex-row md:items-center md:px-5"
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn-ed-primary"
          >
            {lang === "ka" ? "მშვიდი კითხვის რეჟიმი (Sanctuary)" : "Sanctuary Full-Screen Reader"}
          </button>

          <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: isOnline ? "#22C55E" : "#E5A95C" }}
            />
            <span>
              {isOnline
                ? lang === "ka"
                  ? "ონლაინ"
                  : "Online"
                : lang === "ka"
                  ? "ოფლაინ რეჟიმი"
                  : "Offline Mode"}
            </span>
            <span>·</span>
            <span className="tabular-nums text-[var(--text-primary)]">
              {cachedCount} / 77 {lang === "ka" ? "წიგნი ოფლაინ" : "books offline"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {downloading ? (
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-[var(--accent)]">
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div
                  className="h-full bg-[var(--accent)] transition-all duration-200"
                  style={{ width: `${Math.round((downloadProgress / 77) * 100)}%` }}
                />
              </div>
              <span className="tabular-nums">{downloadProgress}/77</span>
            </div>
          ) : cachedCount < 77 ? (
            <button
              type="button"
              onClick={() => void handleDownloadOfflineBible()}
              className="btn-ed-secondary text-[12px]"
            >
              {lang === "ka"
                ? "ოფლაინ ბიბლიის ჩამოტვირთვა (77 წიგნი)"
                : "Download Full Bible Offline (77 Books)"}
            </button>
          ) : (
            <>
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] text-[var(--accent)]">
                {lang === "ka" ? "77/77 ოფლაინ მზადაა" : "77/77 Offline Ready"}
              </span>
              <button
                type="button"
                onClick={() => void handleClearOfflineBible()}
                className="btn-ed-ghost text-[11.5px]"
              >
                {lang === "ka" ? "გასუფთავება" : "Clear"}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Full-Screen Distraction-Free Sanctuary Reader Overlay (Portaled to body for 100% viewport coverage) */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex h-[100dvh] w-screen flex-col overflow-hidden"
            style={{ backgroundColor: palette.bg, color: palette.text }}
          >
          {/* Top Minimal Toolbar */}
          <header
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 md:px-8"
            style={{ backgroundColor: palette.surface, borderColor: palette.border }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={bookCode}
                onChange={(e) => {
                  setBookCode(e.target.value);
                  setChapterNum(1);
                }}
                aria-label={lang === "ka" ? "წიგნი" : "Book"}
                className="rounded-lg border px-2.5 py-1.5 text-[12.5px] font-medium focus:outline-none"
                style={{
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                  color: palette.text,
                }}
              >
                {ALL_BIBLE_BOOKS_77.map((b) => (
                  <option key={b.code} value={b.code}>
                    {lang === "ka" ? b.ka : b.en}
                  </option>
                ))}
              </select>

              <select
                value={chapterNum}
                onChange={(e) => setChapterNum(Number(e.target.value))}
                aria-label={lang === "ka" ? "თავი" : "Chapter"}
                className="rounded-lg border px-2.5 py-1.5 font-mono text-[12px] focus:outline-none"
                style={{
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                  color: palette.text,
                }}
              >
                {availableChapters.map((c) => (
                  <option key={c} value={c}>
                    {lang === "ka" ? `თავი ${c}` : `Ch. ${c}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Surface + Typography Controls */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(["obsidian", "sepia", "paper"] as const).map((tKey) => (
                <button
                  key={tKey}
                  type="button"
                  onClick={() => setSTheme(tKey)}
                  className="rounded-full border px-2.5 py-1 text-[11px] font-medium transition"
                  style={{
                    borderColor: sTheme === tKey ? palette.accent : palette.border,
                    color: sTheme === tKey ? palette.accent : palette.muted,
                    backgroundColor: sTheme === tKey ? palette.bg : "transparent",
                  }}
                >
                  {lang === "ka" ? THEME_STYLES[tKey].labelKa : THEME_STYLES[tKey].labelEn}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setFontSize((s) => Math.max(15, s - 2))}
                className="rounded-full border px-2.5 py-1 font-mono text-[11px]"
                style={{ borderColor: palette.border, color: palette.muted }}
                title="A-"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.min(28, s + 2))}
                className="rounded-full border px-2.5 py-1 font-mono text-[11px]"
                style={{ borderColor: palette.border, color: palette.muted }}
                title="A+"
              >
                A+
              </button>
              <button
                type="button"
                onClick={() => setLineHeight((lh) => (lh > 2.0 ? 1.65 : Number((lh + 0.2).toFixed(2))))}
                className="rounded-full border px-2.5 py-1 font-mono text-[11px]"
                style={{ borderColor: palette.border, color: palette.muted }}
                title="Line spacing"
              >
                ↕ {lineHeight}
              </button>
              <button
                type="button"
                onClick={() => setUseSerif((v) => !v)}
                className="rounded-full border px-2.5 py-1 text-[11px]"
                style={{ borderColor: palette.border, color: palette.muted }}
              >
                {useSerif ? "Serif" : "Sans"}
              </button>
              <button
                type="button"
                onClick={() => (isListening ? stopAudio() : speakChapterFrom(0))}
                className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                style={{
                  borderColor: isListening ? palette.accent : palette.border,
                  color: isListening ? palette.accent : palette.muted,
                }}
              >
                {isListening
                  ? lang === "ka"
                    ? "■ გაჩერება"
                    : "■ Stop Audio"
                  : lang === "ka"
                    ? "▶ მოსმენა"
                    : "▶ Listen"}
              </button>
              <button
                type="button"
                onClick={() =>
                  setSpeechRate((r) => (r >= 1.2 ? 0.85 : Number((r + 0.15).toFixed(2))))
                }
                className="rounded-full border px-2 py-1 font-mono text-[10.5px]"
                style={{ borderColor: palette.border, color: palette.muted }}
                title="Playback speed"
              >
                {speechRate}×
              </button>
              <button
                type="button"
                onClick={() =>
                  setSleepMinutes((m) => (m === 0 ? 15 : m === 15 ? 30 : m === 30 ? 60 : 0))
                }
                className="rounded-full border px-2 py-1 font-mono text-[10.5px]"
                style={{
                  borderColor: sleepMinutes > 0 ? palette.accent : palette.border,
                  color: sleepMinutes > 0 ? palette.accent : palette.muted,
                }}
                title={lang === "ka" ? "ძილის ტაიმერი" : "Sleep Timer"}
              >
                {sleepMinutes > 0
                  ? `${sleepMinutes} ${lang === "ka" ? "წთ" : "m"}`
                  : lang === "ka"
                    ? "ტაიმერი"
                    : "Timer"}
              </button>
              <button
                type="button"
                onClick={() => setShowNote((v) => !v)}
                className="rounded-full border px-2.5 py-1 text-[11px]"
                style={{
                  borderColor: showNote ? palette.accent : palette.border,
                  color: showNote ? palette.accent : palette.muted,
                }}
              >
                {lang === "ka" ? "განმარტება" : "Note"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="ml-1 rounded-full border px-3 py-1 text-[11.5px] font-semibold"
                style={{ borderColor: palette.accent, color: palette.accent }}
              >
                {lang === "ka" ? "დახურვა (Esc)" : "Exit (Esc)"}
              </button>
            </div>
          </header>

          {/* Serene Reading Canvas */}
          <main className="flex-1 overflow-y-auto px-5 py-10 md:px-10">
            <article className="mx-auto max-w-[700px]">
              <div
                className="font-mono text-[11px] uppercase tracking-[0.16em]"
                style={{ color: palette.accent }}
              >
                {lang === "ka" ? currentBookMeta.ka : currentBookMeta.en} ·{" "}
                {lang === "ka" ? `თავი ${chapterNum}` : `Chapter ${chapterNum}`}
              </div>

              {showNote && commentary && (
                <div
                  className="mt-4 rounded-xl border p-4"
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <div className="text-[14.5px] font-semibold" style={{ color: palette.text }}>
                    {lang === "ka" ? commentary.titleKa : commentary.titleEn}
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: palette.muted }}>
                    {lang === "ka" ? commentary.summaryKa : commentary.summaryEn}
                  </p>
                  <p
                    className="mt-2 border-t pt-2 text-[12.5px] font-medium"
                    style={{ borderColor: palette.border, color: palette.accent }}
                  >
                    {lang === "ka" ? commentary.takeawayKa : commentary.takeawayEn}
                  </p>
                </div>
              )}

              {loadingChapter ? (
                <div className="py-16 text-center text-[14px]" style={{ color: palette.muted }}>
                  {lang === "ka" ? "იტვირთება..." : "Loading chapter..."}
                </div>
              ) : (
                <div
                  className="mt-8 space-y-4"
                  style={{
                    fontSize: `${fontSize}px`,
                    lineHeight,
                    fontFamily: useSerif
                      ? "'Noto Serif Georgian', Georgia, serif"
                      : "'Noto Sans Georgian', sans-serif",
                  }}
                >
                  {currentVerses.map((v, idx) => (
                    <p
                      key={v.num}
                      className="m-0 rounded-lg px-2 py-1 transition-colors"
                      style={
                        activeVerseIdx === idx
                          ? { backgroundColor: palette.surface, outline: `1px solid ${palette.accent}` }
                          : undefined
                      }
                    >
                      <sup
                        className="mr-2 font-mono text-[0.62em] font-semibold tabular-nums"
                        style={{ color: palette.accent }}
                      >
                        {v.num}
                      </sup>
                      <span>{v.text}</span>
                    </p>
                  ))}
                </div>
              )}

              {/* Bottom Chapter Navigation */}
              <div
                className="mt-12 flex items-center justify-between border-t pt-6 font-mono text-[12px]"
                style={{ borderColor: palette.border }}
              >
                <button
                  type="button"
                  disabled={availableChapters.indexOf(chapterNum) <= 0}
                  onClick={() => {
                    const idx = availableChapters.indexOf(chapterNum);
                    if (idx > 0) setChapterNum(availableChapters[idx - 1]);
                  }}
                  className="rounded-full border px-4 py-2 disabled:opacity-35"
                  style={{ borderColor: palette.border, color: palette.text }}
                >
                  ← {lang === "ka" ? "წინა თავი" : "Prev Chapter"}
                </button>
                <span className="hidden text-[11px] sm:inline" style={{ color: palette.muted }}>
                  {lang === "ka" ? "მალსახმობები: ← → · + / - · Esc" : "Keys: ← → · + / - · Esc"}
                </span>
                <button
                  type="button"
                  disabled={availableChapters.indexOf(chapterNum) >= availableChapters.length - 1}
                  onClick={() => {
                    const idx = availableChapters.indexOf(chapterNum);
                    if (idx >= 0 && idx < availableChapters.length - 1) {
                      setChapterNum(availableChapters[idx + 1]);
                    }
                  }}
                  className="rounded-full border px-4 py-2 disabled:opacity-35"
                  style={{ borderColor: palette.border, color: palette.text }}
                >
                  {lang === "ka" ? "შემდეგი თავი" : "Next Chapter"} →
                </button>
              </div>
            </article>
          </main>
        </div>,
        document.body
      )}
    </>
  );
}
