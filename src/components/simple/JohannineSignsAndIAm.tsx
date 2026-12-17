"use client";

import React, { useState } from "react";
import { SEVEN_IAM_SAYINGS, SEVEN_SIGNS_JOHN } from "@/data/knowledge/johannine-signs-iam";
import { useAtlas } from "@/state/AtlasContext";

export function JohannineSignsAndIAmSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [tab, setTab] = useState<"iam" | "signs">("iam");

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "იოანეს სახარების არქიტექტურა · 7 „მე ვარ“ და 7 სასწაული" : "ARCHITECTURE OF JOHN'S GOSPEL · 7 'I AM' & 7 SIGNS"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {tab === "iam"
              ? lang === "ka"
                ? "7 „მე ვარ“ (Ego Eimi) — გამოსვლა 3:14-ის გამოძახილი"
                : "The Seven 'I AM' Sayings (Echoing Exodus 3:14)"
              : lang === "ka"
                ? "იოანეს სახარების 7 დიდი სასწაული (ნიშანი)"
                : "The Seven Signs (Semeia) of John's Gospel"}
          </h2>
        </div>

        <div className="inline-flex gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          <button
            type="button"
            onClick={() => setTab("iam")}
            className={`cursor-pointer rounded-[5px] px-3 py-1 text-[11.5px] transition ${
              tab === "iam"
                ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {lang === "ka" ? "7 „მე ვარ“" : "7 'I AM'"}
          </button>
          <button
            type="button"
            onClick={() => setTab("signs")}
            className={`cursor-pointer rounded-[5px] px-3 py-1 text-[11.5px] transition ${
              tab === "signs"
                ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {lang === "ka" ? "7 სასწაული" : "7 Signs"}
          </button>
        </div>
      </div>

      {tab === "iam" && (
        <ol className="divide-y divide-[var(--border-hairline)]">
          {SEVEN_IAM_SAYINGS.map((s) => {
            const loc = s[lang];
            return (
              <li key={s.number} className="grid gap-3 py-3.5 md:grid-cols-[0.42fr_0.58fr]">
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {s.number} / 07 · {s.ref}
                  </div>
                  <h3 className="font-serif-ed mt-0.5 text-[17.5px] font-medium italic text-[var(--text-primary)]">
                    {loc.statement}
                  </h3>
                  <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">{s.greek}</div>
                </div>
                <div className="flex flex-col justify-between">
                  <p className="text-[12px] text-[var(--text-muted)]">
                    <strong>{lang === "ka" ? "ძველი აღთქმის ფესვი: " : "Old Testament Root: "}</strong>
                    {loc.otRoot}
                  </p>
                  <p className="mt-1 border-l-2 border-[var(--accent)] pl-2.5 text-[13px] text-[var(--text-primary)]">
                    {loc.meaning}
                  </p>
                  <button
                    type="button"
                    onClick={() => jump(s.relatedNodeId)}
                    className="mt-1.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                  >
                    {lang === "ka" ? "ატლასში →" : "Open →"}
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {tab === "signs" && (
        <ol className="divide-y divide-[var(--border-hairline)]">
          {SEVEN_SIGNS_JOHN.map((s) => {
            const loc = s[lang];
            return (
              <li key={s.number} className="grid gap-3 py-3.5 md:grid-cols-[0.4fr_0.6fr]">
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {s.number} / 07 · {s.ref}
                  </div>
                  <h3 className="font-display mt-0.5 text-[17.5px] font-semibold text-[var(--text-primary)]">
                    {loc.title}
                  </h3>
                </div>
                <div className="space-y-1">
                  <p className="text-[13px] text-[var(--text-secondary)]">{loc.event}</p>
                  <p className="border-l-2 border-[var(--accent)] pl-2.5 text-[13px] text-[var(--text-primary)]">
                    {loc.deeperMeaning}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
