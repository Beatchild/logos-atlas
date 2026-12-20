"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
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
  const [presentationMode, setPresentationMode] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const ui = UI_STRINGS[lang];

  const togglePresentation = () => {
    const next = !presentationMode;
    setPresentationMode(next);
    document.documentElement.classList.toggle("presentation-mode", next);
    if (next && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!next && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setMenuOpen(false);
  };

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
      label: lang === "ka" ? "გზამკვლევი" : "Guide",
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
      id: "reading",
      label: lang === "ka" ? "ბიბლია (77)" : "Bible (77)",
      active: !simpleMode && lens === "reading",
      onClick: () => {
        setSimpleMode(false);
        setLens("reading");
      },
    },
    {
      id: "library",
      label: lang === "ka" ? "ბიბლიოთეკა" : "Library",
      active: !simpleMode && (lens === "debates" || lens === "artifacts"),
      onClick: () => {
        setSimpleMode(false);
        setLens("debates");
      },
    },
    {
      id: "studio",
      label: lang === "ka" ? "სტუდია" : "Studio",
      active: !simpleMode && lens === "studio",
      onClick: () => {
        setSimpleMode(false);
        setLens("studio");
      },
    },
  ];

  return (
    <header
      className="z-40 flex h-[56px] shrink-0 items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 md:px-6"
      role="banner"
    >
      {/* Left Precision Editorial Bar: Clean Wordmark + Hairline Underline Navigation */}
      <div className="flex h-full min-w-0 items-center gap-4">
        <button
          type="button"
          onClick={() => setGuideOpen(true)}
          className="inline-flex shrink-0 cursor-pointer items-center text-[13.5px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition hover:opacity-80"
        >
          <span>{ui.brand}</span>
        </button>

        <span className="hidden h-4 w-px bg-[var(--border-hairline)] md:block" aria-hidden="true" />

        <nav className="hidden h-full items-center gap-5 md:flex" aria-label="Primary Navigation">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={ch.onClick}
              className={`relative flex h-full cursor-pointer items-center whitespace-nowrap border-b-2 text-[13px] transition-colors ${
                ch.active
                  ? "border-[var(--accent)] font-medium text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {ch.label}
            </button>
          ))}
          <Link
            href="/library-3d"
            className="relative flex h-full items-center whitespace-nowrap border-b-2 border-transparent text-[13px] font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
          >
            {lang === "ka" ? "3D დარბაზი" : "3D Rotunda"}
          </Link>
        </nav>
      </div>

      {/* Right Quiet Utility Controls (Zero Floating Glass Capsule) */}
      <div className="flex h-9 shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => setCmdOpen(true)}
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[12px] text-[var(--text-secondary)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] active:scale-[0.975]"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="hidden sm:inline">{lang === "ka" ? "ძიება" : "Search"}</span>
        </button>

        <span className="h-3.5 w-px bg-[var(--border-hairline)]" aria-hidden="true" />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? (lang === "ka" ? "ქაღალდის რეჟიმი" : "Paper theme") : (lang === "ka" ? "ღამის რეჟიმი" : "Night theme")}
          title={theme === "dark" ? (lang === "ka" ? "ქაღალდის რეჟიმი" : "Paper theme") : (lang === "ka" ? "ღამის რეჟიმი" : "Night theme")}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[13px] text-[var(--text-secondary)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] active:scale-[0.975]"
        >
          <span aria-hidden="true">{theme === "dark" ? "◐" : "☾"}</span>
        </button>

        <button
          type="button"
          onClick={toggleLang}
          title={lang === "ka" ? "Switch to English" : "ქართულზე გადართვა"}
          className="font-mono-num inline-flex h-8 cursor-pointer items-center rounded-lg px-2 text-[11px] font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] active:scale-[0.975]"
        >
          {lang === "ka" ? "EN" : "KA"}
        </button>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={lang === "ka" ? "დამატებითი ინსტრუმენტები" : "More tools"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] active:scale-[0.975]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="5" cy="12" r="1.7" />
              <circle cx="12" cy="12" r="1.7" />
              <circle cx="19" cy="12" r="1.7" />
            </svg>
          </button>

          {menuOpen && (
            <div className="glass-dock animate-modal absolute top-[48px] right-0 z-50 w-[248px] rounded-xl p-1.5">
              <button
                type="button"
                onClick={() => {
                  setGlossaryOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12.5px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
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
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12.5px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "ჰკითხე ატლასს" : "Ask the Atlas"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCompareOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12.5px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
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
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12.5px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span>{lang === "ka" ? "მკვლევრის რვეული" : "Researcher Notebook"}</span>
                <span className="text-[11px] text-[var(--text-muted)]">→</span>
              </button>

              <div className="my-1.5 h-px bg-[var(--border-hairline)]" />

              <button
                type="button"
                onClick={() => {
                  toggleCanon();
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12px] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <span>{lang === "ka" ? "ბიბლიური კანონი" : "Canon"}</span>
                <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                  {canon === 77 ? ui.canon77 : ui.canon66}
                </span>
              </button>

              <button
                type="button"
                onClick={togglePresentation}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12px] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <span>{lang === "ka" ? "სალექციო რეჟიმი" : "Presentation Mode"}</span>
                <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                  {presentationMode ? (lang === "ka" ? "ჩართული" : "ON") : "OFF"}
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
