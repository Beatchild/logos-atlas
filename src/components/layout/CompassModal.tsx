"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import { COMPASS_QUESTIONS } from "@/data/ui-strings";
import { NODE_BY_ID } from "@/data/knowledge";

export function CompassModal() {
  const { lang, compassOpen, setCompassOpen, setLens, selectNode } = useAtlas();
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ reason: 0, mystic: 0, existential: 0 });

  if (!compassOpen) return null;
  const isKa = lang === "ka";

  const resetAndClose = () => {
    setCompassOpen(false);
    setStep(0);
    setScores({ reason: 0, mystic: 0, existential: 0 });
  };

  const handlePick = (tag: "reason" | "mystic" | "existential") => {
    setScores((prev) => ({ ...prev, [tag]: prev[tag] + 1 }));
    setStep((s) => s + 1);
  };

  let matchedId = "petritsi";
  if (scores.mystic >= scores.reason && scores.mystic >= scores.existential) matchedId = "dionysius";
  else if (scores.existential >= scores.reason && scores.existential >= scores.mystic) matchedId = "job";
  const matchedNode = NODE_BY_ID[matchedId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="animate-modal w-full max-w-[560px] rounded-[6px] border border-[var(--border-hover)] bg-[var(--bg-surface)] p-6">
        {step < COMPASS_QUESTIONS.length ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-num text-[11px] text-[var(--accent)]">
                {isKa ? "ინტელექტუალური კომპასი" : "INTELLECTUAL COMPASS"} · 0{step + 1} / 03
              </span>
              <button
                type="button"
                onClick={resetAndClose}
                className="cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                ✕
              </button>
            </div>
            <h2 className="font-display text-[26px] leading-snug font-semibold">
              {COMPASS_QUESTIONS[step][lang].q}
            </h2>
            <div className="flex flex-col gap-2">
              {COMPASS_QUESTIONS[step][lang].options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handlePick(opt.tag)}
                  className="cursor-pointer rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-left text-[13.5px] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-num text-[11px] text-[var(--accent)]">
                {isKa ? "შენი შესასვლელი წერტილი" : "YOUR ENTRY POINT"}
              </span>
              <button
                type="button"
                onClick={resetAndClose}
                className="cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                ✕
              </button>
            </div>
            <h2 className="font-display text-[28px] font-semibold">{matchedNode[lang].name}</h2>
            <p className="font-serif-ed text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              {matchedNode[lang].essence}
            </p>
            <button
              type="button"
              onClick={() => {
                resetAndClose();
                setLens("atlas");
                selectNode(matchedId);
              }}
              className="inline-flex h-[40px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--chrome-active-bg)] text-[13px] font-semibold text-[var(--chrome-active-ink)]"
            >
              {isKa ? "გახსენი ატლასში" : "Open in Atlas"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
