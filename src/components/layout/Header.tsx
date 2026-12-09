"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";
import type { LensId } from "@/domain/types";

const LENS_KEYS: Array<{ id: LensId; num: string }> = [
  { id: "atlas", num: "01" },
  { id: "debates", num: "02" },
  { id: "reading", num: "03" },
  { id: "artifacts", num: "04" },
  { id: "studio", num: "05" },
];

export function Header() {
  const {
    lang,
    theme,
    canon,
    lens,
    setLens,
    toggleCanon,
    toggleTheme,
    toggleLang,
    setCmdOpen,
    setGuideOpen,
    setCompassOpen,
    setChallengeOpen,
    setAskOpen,
  } = useAtlas();

  const [toolsOpen, setToolsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const ui = UI_STRINGS[lang];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <header
      className="z-40 flex h-[56px] shrink-0 items-center justify-between border-b border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 md:px-7"
      role="banner"
    >
      {/* Left: Editorial Masthead */}
      <div className="flex min-w-0 items-center gap-7">
        <button
          type="button"
          onClick={() => setLens("atlas")}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 text-left"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 bg-[var(--accent)]"
          />
          <span className="font-display text-[19px] font-semibold tracking-[0.06em] text-[var(--text-primary)] uppercase">
            {ui.brand}
          </span>
        </button>

        {/* Center: Clean Numbered Swiss Chapters */}
        <nav className="hidden items-center md:flex" aria-label="Primary Navigation">
          {LENS_KEYS.map(({ id, num }) => {
            const active = lens === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setLens(id)}
                className={`relative flex h-[56px] cursor-pointer items-center gap-1.5 whitespace-nowrap px-3.5 text-[13px] transition-colors ${
                  active
                    ? "font-semibold text-[var(--text-primary)]"
                    : "font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="font-mono-num text-[10px] text-[var(--text-muted)]">{num}</span>
                <span>{ui.lenses[id]}</span>
                {active && (
                  <span className="absolute right-3 bottom-0 left-3 h-[2px] bg-[var(--accent)]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right: Minimal 4-Control Editorial Utility Strip */}
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => setCmdOpen(true)}
          className="flex h-[32px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-b border-[var(--border-hover)] bg-transparent px-1.5 text-[12.5px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <span className="hidden sm:inline">{ui.searchShort}</span>
          <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">⌘K</span>
        </button>

        <button
          type="button"
          onClick={() => setAskOpen(true)}
          className="inline-flex h-[32px] shrink-0 cursor-pointer items-center whitespace-nowrap border border-[var(--accent)] bg-[var(--accent-soft)] px-3 text-[12px] font-medium text-[var(--accent-bright)] transition hover:bg-[var(--accent)] hover:text-[#FAF8F3]"
        >
          {lang === "ka" ? "ჰკითხე AI" : "Ask AI"}
        </button>

        <button
          type="button"
          onClick={toggleLang}
          className="font-mono-num inline-flex h-[32px] shrink-0 cursor-pointer items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-[11px] font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
        >
          {lang === "ka" ? "EN" : "KA"}
        </button>

        {/* Unified Archival Tools Menu (keeps top bar decluttered!) */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setToolsOpen((v) => !v)}
            aria-expanded={toolsOpen}
            className="inline-flex h-[32px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-3 text-[12px] font-medium text-[var(--chrome-active-ink)] transition hover:opacity-90"
          >
            <span>{lang === "ka" ? "ინდექსი" : "Index"}</span>
            <span className="font-mono-num text-[10px]">{toolsOpen ? "−" : "+"}</span>
          </button>

          {toolsOpen && (
            <div className="animate-modal absolute top-[40px] right-0 z-50 w-[260px] border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm">
              <div className="border-b border-[var(--border-hairline)] px-3.5 py-2 font-mono-num text-[10px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
                {lang === "ka" ? "ატლასის ინსტრუმენტები" : "ATLAS INSTRUMENTS"}
              </div>

              <div className="divide-y divide-[var(--border-hairline)] text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    toggleCanon();
                    setToolsOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  <span>{lang === "ka" ? "კანონის რეჟიმი" : "Scriptural Canon"}</span>
                  <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                    {canon === 77 ? ui.canon77 : ui.canon66}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setChallengeOpen(true);
                    setToolsOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  <span>{lang === "ka" ? "თავსატეხი · კურსები · კრება" : "Puzzles · Courses · Council"}</span>
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">→</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCompassOpen(true);
                    setToolsOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  <span>{lang === "ka" ? "ინტელექტუალური კომპასი" : "Philosophical Compass"}</span>
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">→</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setGuideOpen(true);
                    setToolsOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  <span>{lang === "ka" ? "საწყისი გვერდი / გაიდი" : "Opening Cover / Guide"}</span>
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">→</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    toggleTheme();
                    setToolsOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  <span>{lang === "ka" ? "ქაღალდი / მუქი ბაზალტი" : "Paper / Museum Basalt"}</span>
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                    {theme === "light" ? (lang === "ka" ? "ქაღალდი" : "Paper") : (lang === "ka" ? "ბაზალტი" : "Basalt")}
                  </span>
                </button>

                <a
                  href="/api/archive"
                  download="logos-atlas-open-archive.json"
                  onClick={() => setToolsOpen(false)}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                >
                  <span>{lang === "ka" ? "100-წლიანი ღია არქივი" : "100-Year Open Archive"}</span>
                  <span className="font-mono-num text-[10.5px]">.JSON ↓</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
