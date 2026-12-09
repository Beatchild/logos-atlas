"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";
import type { LensId } from "@/domain/types";

const ComparatorModal = dynamic(
  () => import("./ComparatorModal").then((m) => m.ComparatorModal),
  { ssr: false }
);
const NotebookModal = dynamic(
  () => import("./NotebookModal").then((m) => m.NotebookModal),
  { ssr: false }
);

const NAV_ITEMS: Array<{ id: LensId; icon: React.ReactNode }> = [
  {
    id: "atlas",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: "debates",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M4 6h16M4 12h10M4 18h14" />
      </svg>
    ),
  },
  {
    id: "reading",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22.5V5.5Z" />
        <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2.5V5.5Z" />
      </svg>
    ),
  },
  {
    id: "artifacts",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
      </svg>
    ),
  },
  {
    id: "studio",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
];

export function Header() {
  const {
    lang,
    theme,
    canon,
    simpleMode,
    lens,
    setSimpleMode,
    setLens,
    toggleCanon,
    toggleTheme,
    toggleLang,
    setCmdOpen,
    setGuideOpen,
    setCompassOpen,
    setChallengeOpen,
    setAskOpen,
    setTrailOpen,
  } = useAtlas();

  const [menuOpen, setMenuOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const ui = UI_STRINGS[lang];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <header
      className="z-40 flex h-[60px] shrink-0 items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 md:px-6"
      role="banner"
    >
      {/* Left: Brand Identity */}
      <div className="flex min-w-0 items-center gap-6">
        <button
          type="button"
          onClick={() => setLens("atlas")}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 text-left"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="8" />
              <circle cx="12" cy="12" r="2.2" fill="currentColor" />
            </svg>
          </span>
          <div className="leading-none">
            <div className="font-display text-[17px] font-semibold tracking-[0.02em] text-[var(--text-primary)]">
              {ui.brand}
            </div>
            <div className="font-mono-num mt-0.5 hidden text-[9.5px] tracking-[0.08em] text-[var(--text-muted)] xl:block">
              3,500 {lang === "ka" ? "წლის ატლასი" : "YEAR ATLAS"}
            </div>
          </div>
        </button>

        {/* Center: Clear Icon + Label Primary Navigation (hidden in calm Simple/Kids Mode) */}
        {!simpleMode && (
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map(({ id, icon }) => {
              const active = lens === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLens(id)}
                  className={`relative inline-flex h-[36px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-[6px] px-3 text-[13px] transition ${
                    active
                      ? "bg-[var(--bg-elevated)] font-semibold text-[var(--text-primary)] shadow-[inset_0_0_0_1px_var(--border-hairline)]"
                      : "font-medium text-[var(--text-secondary)] hover:bg-[var(--chrome-pill-hover)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className={active ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}>
                    {icon}
                  </span>
                  <span>{ui.lenses[id]}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Right: Mode Switch + Refined Utility Controls */}
      <div className="flex shrink-0 items-center gap-2">
        {/* Simple / Kids vs Full Atlas Switch */}
        <div className="inline-flex shrink-0 rounded-[6px] bg-[var(--bg-elevated)] p-0.5">
          <button
            type="button"
            onClick={() => setSimpleMode(true)}
            className={`h-[28px] cursor-pointer whitespace-nowrap rounded-[5px] px-2.5 text-[11.5px] font-medium transition ${
              simpleMode
                ? "bg-[var(--bg-surface)] font-semibold text-[var(--accent-bright)] shadow-[0_1px_2px_rgba(20,19,17,0.1)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {lang === "ka" ? "მარტივი" : "Simple"}
          </button>
          <button
            type="button"
            onClick={() => setSimpleMode(false)}
            className={`h-[28px] cursor-pointer whitespace-nowrap rounded-[5px] px-2.5 text-[11.5px] font-medium transition ${
              !simpleMode
                ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(20,19,17,0.1)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {lang === "ka" ? "სრული" : "Full"}
          </button>
        </div>
        {/* Search Trigger */}
        <button
          type="button"
          onClick={() => setCmdOpen(true)}
          className="inline-flex h-[34px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12.5px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="hidden sm:inline">{ui.searchShort}</span>
          <kbd className="font-mono-num hidden rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)] lg:inline">
            ⌘K
          </kbd>
        </button>

        {/* Primary CTA: Ask AI Researcher */}
        <button
          type="button"
          onClick={() => setAskOpen(true)}
          className="inline-flex h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[6px] bg-[var(--chrome-active-bg)] px-3.5 text-[12.5px] font-medium text-[var(--chrome-active-ink)] shadow-[0_1px_2px_rgba(20,19,17,0.12)] hover:opacity-90"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1m-6.6 6.6-2.1 2.1m0-10.8 2.1 2.1m6.6 6.6 2.1 2.1" />
          </svg>
          <span>{lang === "ka" ? "ჰკითხე AI-ს" : "Ask AI"}</span>
        </button>

        {/* Language Toggle */}
        <button
          type="button"
          onClick={toggleLang}
          title={lang === "ka" ? "Switch to English" : "ქართულზე გადართვა"}
          className="font-mono-num inline-flex h-[34px] shrink-0 cursor-pointer items-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-[11.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          {lang === "ka" ? "EN" : "KA"}
        </button>

        {/* Clear "Menu" Dropdown (replaces ambiguous "Index +") */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            className={`inline-flex h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[6px] border px-3 text-[12.5px] font-medium ${
              menuOpen
                ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)]"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <span className="hidden sm:inline">{lang === "ka" ? "მენიუ" : "Menu"}</span>
          </button>

          {menuOpen && (
            <div className="animate-modal absolute top-[42px] right-0 z-50 w-[276px] rounded-[8px] border border-[var(--border-hover)] bg-[var(--bg-surface)] p-1.5 shadow-[0_12px_32px_rgba(20,19,17,0.12)]">
              <div className="px-2.5 py-1.5 font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                {lang === "ka" ? "ინტერაქტიული ინსტრუმენტები" : "EXPLORE & TOOLS"}
              </div>

              <button
                type="button"
                onClick={() => {
                  setCompareOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] font-medium text-[var(--accent-bright)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "შედარების მაგიდა · 4 მარშრუტი" : "Compare · 4 Curated Journeys"}</span>
                <span className="text-[11px]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setNotebookOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "მკვლევრის რვეული (PDF)" : "Researcher Notebook (PDF)"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTrailOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "შექმენი შენი ბილიკი" : "Build Custom Trail"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setChallengeOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "თავსატეხი · კურსები · კრება" : "Puzzles · Courses · Council"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCompassOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "ფილოსოფიური კომპასი" : "Philosophical Compass"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setGuideOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "საწყისი გვერდი და გაიდი" : "Opening Cover & Guide"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <div className="my-1.5 h-px bg-[var(--border-hairline)]" />

              <div className="px-2.5 py-1 font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                {lang === "ka" ? "პარამეტრები" : "PREFERENCES"}
              </div>

              <button
                type="button"
                onClick={() => {
                  toggleCanon();
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "ბიბლიური კანონი" : "Biblical Canon"}</span>
                <span className="font-mono-num rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--accent-bright)]">
                  {canon === 77 ? ui.canon77 : ui.canon66}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "ეკრანის თემა" : "Appearance"}</span>
                <span className="font-mono-num text-[11px] text-[var(--text-secondary)]">
                  {theme === "light" ? (lang === "ka" ? "ქაღალდი" : "Paper") : (lang === "ka" ? "მუქი ბაზალტი" : "Dark Basalt")}
                </span>
              </button>

              <a
                href="/api/archive"
                download="logos-atlas-open-archive.json"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[12.5px] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <span>{lang === "ka" ? "ღია არქივის ჩამოტვირთვა" : "Download Open Archive"}</span>
                <span className="font-mono-num text-[10.5px]">.JSON</span>
              </a>
            </div>
          )}
        </div>
      </div>
      {compareOpen && <ComparatorModal onClose={() => setCompareOpen(false)} />}
      {notebookOpen && <NotebookModal onClose={() => setNotebookOpen(false)} />}
    </header>
  );
}
