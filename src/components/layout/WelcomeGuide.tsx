"use client";

import React from "react";
import { useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";

export function WelcomeGuide() {
  const { lang, guideOpen, setGuideOpen, startTour, setCompassOpen } = useAtlas();
  if (!guideOpen) return null;

  const g = UI_STRINGS[lang].guide;

  return (
    <div
      className="fixed inset-x-0 top-[58px] bottom-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[3.5px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setGuideOpen(false);
      }}
    >
      <div className="animate-modal flex max-h-[90vh] w-full max-w-[790px] flex-col gap-5 overflow-y-auto rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-surface)]/95 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono-num mb-1.5 text-[10.5px] tracking-[0.08em] text-[var(--accent)] uppercase">
              {g.eyebrow}
            </div>
            <h1 id="guide-title" className="font-display text-3xl font-semibold leading-tight tracking-tight md:text-[34px]">
              {g.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setGuideOpen(false)}
            aria-label="Close guide"
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--chrome-pill-hover)] hover:text-[var(--text-primary)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="max-w-[64ch] text-[14px] leading-relaxed text-[var(--text-secondary)]">{g.lead}</p>

        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] md:grid-cols-3">
          {g.steps.map((st, idx) => (
            <div
              key={st.num}
              className={`flex flex-col gap-1.5 p-4 md:p-5 ${
                idx < 2 ? "border-b border-[var(--border-hairline)] md:border-r md:border-b-0" : ""
              }`}
            >
              <span className="font-mono-num text-[11px] text-[var(--accent)]">{st.num}</span>
              <h3 className="text-[13.5px] font-semibold text-[var(--text-primary)]">{st.title}</h3>
              <p className="text-[12px] leading-relaxed text-[var(--text-secondary)]">{st.text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={startTour}
              className="inline-flex h-[38px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[var(--chrome-active-bg)] px-5 text-[12.5px] font-semibold text-[var(--chrome-active-ink)] transition-opacity hover:opacity-90"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              {g.ctaTour}
            </button>
            <button
              type="button"
              onClick={() => {
                setGuideOpen(false);
                setCompassOpen(true);
              }}
              className="inline-flex h-[38px] cursor-pointer items-center whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-[12.5px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
            >
              {g.ctaCompass}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setGuideOpen(false)}
            className="inline-flex h-[38px] cursor-pointer items-center whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-[12.5px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            {g.ctaExplore}
          </button>
        </div>
      </div>
    </div>
  );
}
