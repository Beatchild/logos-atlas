"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";

const ComparatorModal = dynamic(
  () => import("./ComparatorModal").then((m) => m.ComparatorModal),
  { ssr: false }
);
const NotebookModal = dynamic(
  () => import("./NotebookModal").then((m) => m.NotebookModal),
  { ssr: false }
);
const ConceptsGlossaryModal = dynamic(
  () => import("./ConceptsGlossaryModal").then((m) => m.ConceptsGlossaryModal),
  { ssr: false }
);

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
    setAskOpen,
  } = useAtlas();

  const [menuOpen, setMenuOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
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

  const chapters = [
    {
      id: "beginner",
      label: lang === "ka" ? "დამწყებისთვის" : "Beginners",
      active: simpleMode,
      onClick: () => setSimpleMode(true),
    },
    {
      id: "atlas",
      label: lang === "ka" ? "ატლასი" : "Atlas",
      active: !simpleMode && lens === "atlas",
      onClick: () => {
        setSimpleMode(false);
        setLens("atlas");
      },
    },
    {
      id: "ideas",
      label: lang === "ka" ? "იდეები და ტექსტი" : "Ideas & Text",
      active: !simpleMode && (lens === "debates" || lens === "reading"),
      onClick: () => {
        setSimpleMode(false);
        setLens("debates");
      },
    },
    {
      id: "archive",
      label: lang === "ka" ? "არქივი" : "Archive",
      active: !simpleMode && (lens === "artifacts" || lens === "studio"),
      onClick: () => {
        setSimpleMode(false);
        setLens("artifacts");
      },
    },
  ];

  return (
    <header
      className="z-40 flex h-[56px] shrink-0 items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 md:px-7"
      role="banner"
    >
      {/* Left: Pure Wordmark + 4 Clear Chapters */}
      <div className="flex min-w-0 items-center gap-8">
        <button
          type="button"
          onClick={() => setGuideOpen(true)}
          className="shrink-0 cursor-pointer font-display text-[18px] font-semibold tracking-[0.02em] text-[var(--text-primary)] hover:opacity-75"
        >
          {ui.brand}
        </button>

        <nav className="hidden h-[56px] items-stretch gap-6 md:flex" aria-label="Primary Navigation">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={ch.onClick}
              className={`inline-flex cursor-pointer items-center whitespace-nowrap border-b-[1.5px] text-[13px] transition ${
                ch.active
                  ? "border-[var(--accent)] font-semibold text-[var(--text-primary)]"
                  : "border-transparent font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {ch.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Right: Quiet Search, Language, and Overflow (Zero Button Soup) */}
      <div className="flex shrink-0 items-center gap-4 text-[12.5px]">
        <button
          type="button"
          onClick={() => setCmdOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
        >
          <span>{lang === "ka" ? "ძიება" : "Search"}</span>
          <kbd className="font-mono-num hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)] sm:inline">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={toggleLang}
          title={lang === "ka" ? "Switch to English" : "ქართულზე გადართვა"}
          className="font-mono-num cursor-pointer text-[11.5px] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
        >
          {lang === "ka" ? "EN" : "KA"}
        </button>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={lang === "ka" ? "დამატებითი პარამეტრები" : "More options"}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[3px] text-[var(--text-secondary)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="5" cy="12" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="19" cy="12" r="1.8" />
            </svg>
          </button>

          {menuOpen && (
            <div className="animate-modal absolute top-[36px] right-0 z-50 w-[256px] rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5">
              <button
                type="button"
                onClick={() => {
                  setGlossaryOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[3px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "12 თეზისი და 16 ცნება" : "12 Theses & 16 Concepts"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAskOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[3px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "კითხვის დასმა ატლასისთვის" : "Ask the Atlas"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCompareOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[3px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "შედარების მაგიდა" : "Compare Thinkers"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setNotebookOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[3px] px-2.5 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "მკვლევრის რვეული (PDF)" : "Researcher Notebook"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <div className="my-1.5 h-px bg-[var(--border-hairline)]" />

              <button
                type="button"
                onClick={() => {
                  toggleCanon();
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[3px] px-2.5 py-2 text-left text-[12.5px] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <span>{lang === "ka" ? "ბიბლიური კანონი" : "Canon"}</span>
                <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                  {canon === 77 ? ui.canon77 : ui.canon66}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[3px] px-2.5 py-2 text-left text-[12.5px] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <span>{lang === "ka" ? "ეკრანის თემა" : "Appearance"}</span>
                <span className="font-mono-num text-[11px]">
                  {theme === "dark" ? (lang === "ka" ? "მუქი" : "Obsidian") : (lang === "ka" ? "თეთრი" : "White")}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {compareOpen && <ComparatorModal onClose={() => setCompareOpen(false)} />}
      {notebookOpen && <NotebookModal onClose={() => setNotebookOpen(false)} />}
      {glossaryOpen && <ConceptsGlossaryModal onClose={() => setGlossaryOpen(false)} />}
    </header>
  );
}
