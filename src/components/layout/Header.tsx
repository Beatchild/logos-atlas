"use client";

import React from "react";
import { useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";
import type { LensId } from "@/domain/types";

const LENS_KEYS: LensId[] = ["atlas", "debates", "reading", "artifacts", "studio"];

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

  const ui = UI_STRINGS[lang];

  return (
    <header
      className="z-40 flex h-[58px] shrink-0 items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-glass)] px-4 backdrop-blur-md md:px-6"
      role="banner"
    >
      <div className="flex min-w-0 items-center gap-6">
        <button
          type="button"
          onClick={() => setLens("atlas")}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 text-left"
        >
          <span
            className="grid h-7 w-7 place-items-center rounded-full border border-[var(--border-hover)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            aria-hidden="true"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3" />
              <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
            </svg>
          </span>
          <span className="font-display text-[19px] font-semibold tracking-[0.04em] text-[var(--text-primary)]">
            {ui.brand}
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {LENS_KEYS.map((key) => {
            const active = lens === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setLens(key)}
                className={`relative flex h-[58px] cursor-pointer items-center whitespace-nowrap px-3.5 text-[13px] font-medium transition-colors ${
                  active ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {ui.lenses[key]}
                {active && (
                  <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-t bg-[var(--text-primary)]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => setAskOpen(true)}
          className="inline-flex h-[32px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 text-[12px] font-medium text-[var(--accent-bright)] transition hover:opacity-90"
        >
          <span>{lang === "ka" ? "ჰკითხე AI-ს" : "Ask AI"}</span>
        </button>

        <button
          type="button"
          onClick={() => setCmdOpen(true)}
          className="flex h-[34px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[12.5px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="hidden sm:inline">{ui.searchShort}</span>
          <span className="font-mono-num rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
            ⌘K
          </span>
        </button>

        <button
          type="button"
          onClick={toggleCanon}
          title={lang === "ka" ? "77 მართლმადიდებლური / 66 კანონი" : "Toggle 77 Orthodox vs 66 Canon"}
          className={`font-mono-num hidden h-[32px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border px-3 text-[11.5px] font-medium transition-colors sm:inline-flex ${
            canon === 77
              ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
              : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {canon === 77 ? ui.canon77 : ui.canon66}
        </button>

        <button
          type="button"
          onClick={() => setGuideOpen(true)}
          className="inline-flex h-[32px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[12.5px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 0 1 4.9.8c0 1.6-2.4 2.1-2.4 3.4" />
            <circle cx="12" cy="17" r="0.8" fill="currentColor" />
          </svg>
          <span className="hidden sm:inline">{ui.guideBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => setChallengeOpen(true)}
          aria-label={lang === "ka" ? "6-ნაბიჯიანი თავსატეხი" : "6-Degrees Puzzle"}
          title={lang === "ka" ? "6-ნაბიჯიანი თავსატეხი და ციტატები" : "6-Degrees Trail & Quote Quiz"}
          className="grid h-[34px] w-[34px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M6 3v12" />
            <circle cx="18" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M18 9a9 9 0 0 1-9 9" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => setCompassOpen(true)}
          aria-label={ui.compassBtn}
          title={ui.compassBtn}
          className="grid h-[34px] w-[34px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <circle cx="12" cy="12" r="9" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </svg>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === "dark" ? ui.themeLight : ui.themeDark}
          className="grid h-[34px] w-[34px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          {theme === "dark" ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={toggleLang}
          className="font-mono-num inline-flex h-[32px] shrink-0 cursor-pointer items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[11.5px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
        >
          {lang === "ka" ? "EN" : "KA"}
        </button>
      </div>
    </header>
  );
}
