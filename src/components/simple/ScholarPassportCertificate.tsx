"use client";

import React, { useEffect, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  toAsomtavruli,
  toNuskhuri,
} from "@/data/knowledge/psalter-iconography-scripts";

const PASSPORT_MILESTONES = [
  { id: "theses", ka: "წავიკითხე ქრისტიანობის მთავარი თეზისები", en: "Read Core Christian Theses" },
  { id: "journey", ka: "გავიარე ანიმირებული „იდეის მოგზაურობა“", en: "Completed an Animated Idea Journey" },
  { id: "psalter", ka: "დავათვალიერე ფსალმუნთა ცოცხალი სარკე", en: "Explored the Living Psalter" },
  { id: "arc", ka: "ვნახე 338,733 ბიბლიური პარალელის რკალი", en: "Explored the 338K Bible Arc Map" },
  { id: "georgia", ka: "გავეცანი ქართული დამწერლობის 3 საფეხურს", en: "Tried the 3-Script Georgian Lab" },
  { id: "polyphony", ka: "მოვუსმინე ქართულ 3-ხმიან გალობას", en: "Listened to 3-Voice Georgian Polyphony" },
];

const STORAGE_KEY = "logos-atlas-scholar-passport-v1";

/**
 * Interactive Scholar Passport & Printable A4 Certificate (with 5th c. Asomtavruli name).
 */
export function ScholarPassportCertificate() {
  const { lang } = useAtlas();
  const [name, setName] = useState<string>("");
  const [checked, setChecked] = useState<string[]>(["theses", "georgia"]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { name?: string; checked?: string[] };
        if (typeof parsed.name === "string") setName(parsed.name);
        if (Array.isArray(parsed.checked)) setChecked(parsed.checked);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, checked }));
    } catch {
      // ignore storage errors
    }
  }, [name, checked]);

  const toggleMilestone = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const displayName = name.trim() || (lang === "ka" ? "მკვლევარი" : "Explorer");
  const asomtavruliName = toAsomtavruli(displayName);
  const nuskhuriName = toNuskhuri(displayName);

  const handlePrintCertificate = () => {
    const win = window.open("", "_blank", "width=900,height=650");
    if (!win) {
      window.print();
      return;
    }
    const today = new Date().toLocaleDateString(lang === "ka" ? "ka-GE" : "en-US");
    win.document.write(`<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<title>LOGOS ATLAS — Certificate</title>
<style>
  @page { size: A4 landscape; margin: 14mm; }
  body { font-family: Georgia, "Noto Serif Georgian", serif; background: #FAF8F4; color: #141413; margin: 0; padding: 28px; }
  .frame { border: 2px solid #9A5B13; padding: 36px 44px; min-height: 460px; display: flex; flex-direction: column; justify-content: space-between; position: relative; }
  .inner { border: 1px solid #D4C8B4; padding: 28px 36px; text-align: center; }
  .eyebrow { font-family: monospace; font-size: 11px; letter-spacing: 0.18em; color: #9A5B13; text-transform: uppercase; }
  h1 { font-size: 32px; margin: 12px 0 8px; font-weight: 600; }
  .asom { font-size: 28px; color: #9A5B13; letter-spacing: 0.08em; margin: 16px 0 4px; }
  .mkhed { font-size: 26px; font-weight: 700; margin: 4px 0 12px; }
  .nusk { font-size: 16px; color: #6E6A60; margin-bottom: 18px; }
  .desc { font-size: 14px; line-height: 1.7; max-width: 560px; margin: 0 auto 20px; color: #4A4740; }
  .meta { display: flex; justify-content: space-between; border-top: 1px solid #D4C8B4; padding-top: 14px; font-family: monospace; font-size: 11px; color: #6E6A60; }
</style>
</head>
<body>
  <div class="frame">
    <div class="inner">
      <div class="eyebrow">LOGOS ATLAS · 3,500-YEAR INTERACTIVE CULTURAL ATLAS</div>
      <h1>${lang === "ka" ? "მკვლევრის სერტიფიკატი" : "Certificate of Exploration"}</h1>
      <div class="asom">${asomtavruliName}</div>
      <div class="mkhed">${displayName}</div>
      <div class="nusk">${nuskhuriName}</div>
      <p class="desc">${
        lang === "ka"
          ? `გავლილი აქვს ${checked.length} / ${PASSPORT_MILESTONES.length} სასწავლო ეტაპი ბიბლიური ისტორიის, წმინდა მამების, ქართული ხელნაწერებისა და კულტურული მემკვიდრეობის ატლასში.`
          : `Completed ${checked.length} of ${PASSPORT_MILESTONES.length} exploration milestones across Scripture, Patristics, Georgian manuscripts, and cultural heritage.`
      }</p>
      <div class="meta">
        <span>${today}</span>
        <span>logos-atlas.tbilisimap.workers.dev</span>
      </div>
    </div>
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
    win.document.close();
  };

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? "მკვლევრის პასპორტი · საბეჭდი A4 სერტიფიკატი"
              : "Scholar Passport · Printable A4 Certificate"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka"
              ? "შექმენი შენი სერტიფიკატი V საუკუნის ასომთავრულით"
              : "Generate Your Certificate in 5th-Century Asomtavruli"}
          </h2>
        </div>

        <button
          type="button"
          onClick={handlePrintCertificate}
          className="tactile-press shrink-0 self-start cursor-pointer rounded-[6px] border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 text-[12px] font-semibold text-[var(--text-primary)] md:self-auto"
        >
          {lang === "ka" ? "დაბეჭდე / შეინახე PDF (A4)" : "Print / Save PDF (A4)"}
        </button>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left: Name input + Progress Checkboxes */}
        <div className="space-y-3.5">
          <label className="block">
            <span className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "შენი სახელი (ქართულად ან ლათინურად)" : "Your Name (Georgian or English)"}
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === "ka" ? "მაგ: გიორგი / ნინო" : "e.g. Nino / Giorgi"}
              className="mt-1.5 w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[14px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            />
          </label>

          <div className="space-y-1.5">
            <div className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka"
                ? `გავლილი ეტაპები (${checked.length}/${PASSPORT_MILESTONES.length})`
                : `Completed Milestones (${checked.length}/${PASSPORT_MILESTONES.length})`}
            </div>
            {PASSPORT_MILESTONES.map((m) => {
              const isDone = checked.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMilestone(m.id)}
                  className={`tactile-press flex w-full cursor-pointer items-center gap-2.5 rounded-[5px] border px-3 py-2 text-left text-[12px] ${
                    isDone
                      ? "border-[var(--accent)]/50 bg-[var(--accent-soft)]/50 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
                  }`}
                >
                  <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">
                    {isDone ? "✓" : "○"}
                  </span>
                  <span>{m[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Museum Certificate Preview */}
        <div className="flex flex-col justify-between rounded-[8px] border border-[var(--accent)]/50 bg-[var(--bg-canvas)] p-6 text-center">
          <div className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-[var(--accent-bright)]">
            LOGOS ATLAS · {lang === "ka" ? "მკვლევრის პასპორტი" : "SCHOLAR PASSPORT"}
          </div>

          <div className="my-5 space-y-2">
            <div className="text-[24px] tracking-[0.06em] text-[var(--accent-bright)]">
              {asomtavruliName}
            </div>
            <div className="font-display text-[22px] font-semibold text-[var(--text-primary)]">
              {displayName}
            </div>
            <div className="text-[13px] text-[var(--text-muted)]">{nuskhuriName}</div>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-3 font-mono-num text-[11px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? `მიღწევა: ${checked.length} / ${PASSPORT_MILESTONES.length} საფეხური`
              : `Progress: ${checked.length} / ${PASSPORT_MILESTONES.length} milestones`}
          </div>
        </div>
      </div>
    </section>
  );
}
