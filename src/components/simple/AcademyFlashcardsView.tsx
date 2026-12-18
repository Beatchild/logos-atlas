"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ENCYCLOPEDIA_100 } from "@/data/knowledge/encyclopedia-100";
import { OLD_GEORGIAN_GLOSSARY } from "@/data/knowledge/old-georgian-glossary";
import { BIBLE_ORIGINAL_LEXICON } from "@/data/knowledge/bible-original-lexicon";
import {
  computeNextSrsState,
  isCardDue,
  type SrsCardState,
} from "@/domain/studyNotebook";
import { useAtlas } from "@/state/AtlasContext";

const SRS_STORAGE_KEY = "logos_atlas_srs_v1";

type DeckId = "encyclopedia" | "old-georgian" | "original-lexicon";

interface FlashcardItem {
  id: string;
  tag: string;
  frontKa: string;
  frontEn: string;
  backKa: string;
  backEn: string;
}

function downloadAcademyCertificatePng(opts: {
  recipientName: string;
  trackLabel: string;
  lang: "ka" | "en";
}) {
  if (typeof document === "undefined") return;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Obsidian background
  ctx.fillStyle = "#09090B";
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle brass archival double frame
  ctx.strokeStyle = "rgba(229, 169, 92, 0.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, 968, 1238);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 1;
  ctx.strokeRect(76, 76, 928, 1198);

  // Header
  ctx.fillStyle = "#E5A95C";
  ctx.font = "600 22px monospace";
  ctx.textAlign = "center";
  ctx.fillText("LOGOS ATLAS · ACADEMY DIPLOMA", 540, 185);

  ctx.fillStyle = "#FAFAFA";
  ctx.font = "500 54px Georgia, serif";
  ctx.fillText(
    opts.lang === "ka" ? "სასწავლო სერტიფიკატი" : "Certificate of Study",
    540,
    295
  );

  // Divider hairline
  ctx.strokeStyle = "rgba(229, 169, 92, 0.5)";
  ctx.beginPath();
  ctx.moveTo(390, 345);
  ctx.lineTo(690, 345);
  ctx.stroke();

  // Presented to
  ctx.fillStyle = "#A1A1AA";
  ctx.font = "400 24px sans-serif";
  ctx.fillText(
    opts.lang === "ka" ? "გადაეცემა მკვლევარს" : "Awarded to",
    540,
    450
  );

  // Recipient name
  ctx.fillStyle = "#E5A95C";
  ctx.font = "600 60px Georgia, serif";
  ctx.fillText(opts.recipientName.trim() || "LOGOS Scholar", 540, 545);

  // Track / Achievement
  ctx.fillStyle = "#E4E4E7";
  ctx.font = "400 28px Georgia, serif";
  ctx.fillText(opts.trackLabel, 540, 675);

  ctx.fillStyle = "#A1A1AA";
  ctx.font = "400 21px sans-serif";
  ctx.fillText(
    opts.lang === "ka"
      ? "ბიბლია · ანტიკური ფილოსოფია · წმინდა მამები · ქართული მემკვიდრეობა"
      : "Scripture · Classical Philosophy · Church Fathers · Georgian Heritage",
    540,
    760
  );

  // Date & seal
  const dateStr = new Date().toLocaleDateString(opts.lang === "ka" ? "ka-GE" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  ctx.fillStyle = "#71717A";
  ctx.font = "400 20px monospace";
  ctx.fillText(dateStr, 540, 1110);

  ctx.fillStyle = "#E5A95C";
  ctx.font = "500 18px monospace";
  ctx.fillText("logos-atlas.tbilisimap.workers.dev", 540, 1175);

  const link = document.createElement("a");
  link.download = "logos-academy-certificate.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function AcademyFlashcardsView() {
  const { lang } = useAtlas();
  const [deck, setDeck] = useState<DeckId>("encyclopedia");
  const [index, setIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);
  const [knownIds, setKnownIds] = useState<Record<string, boolean>>({});
  const [srsMap, setSrsMap] = useState<Record<string, SrsCardState>>({});
  const [certName, setCertName] = useState<string>("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SRS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, SrsCardState>;
        if (parsed && typeof parsed === "object") setSrsMap(parsed);
      }
    } catch {
      // Ignore
    }
  }, []);

  function rateCurrentCard(cardId: string, quality: 1 | 3 | 5, totalCards: number) {
    const nextState = computeNextSrsState(srsMap[cardId], quality);
    const nextMap = { ...srsMap, [cardId]: nextState };
    setSrsMap(nextMap);
    if (quality >= 3) {
      setKnownIds((prev) => ({ ...prev, [cardId]: true }));
    } else {
      setKnownIds((prev) => ({ ...prev, [cardId]: false }));
    }
    try {
      localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore
    }
    setIndex((i) => (i + 1) % Math.max(1, totalCards));
    setFlipped(false);
  }

  const cards = useMemo<FlashcardItem[]>(() => {
    if (deck === "encyclopedia") {
      return ENCYCLOPEDIA_100.map((e) => ({
        id: `enc-${e.id}`,
        tag: e.original || e.category,
        frontKa: e.ka,
        frontEn: e.en,
        backKa: e.defKa,
        backEn: e.defEn,
      }));
    }
    if (deck === "old-georgian") {
      return OLD_GEORGIAN_GLOSSARY.map((w, i) => ({
        id: `og-${i}`,
        tag: "ძველქართული",
        frontKa: w.oldKa,
        frontEn: w.oldKa,
        backKa: `${w.modernKa} (${w.en})`,
        backEn: `${w.en} — ${w.modernKa}`,
      }));
    }
    return BIBLE_ORIGINAL_LEXICON.map((t) => ({
      id: `lex-${t.id}`,
      tag: `${t.hebrew} · ${t.greek}`,
      frontKa: t.kaTitle,
      frontEn: t.enTitle,
      backKa: t.meaningKa,
      backEn: t.meaningEn,
    }));
  }, [deck]);

  const current = cards[index % Math.max(1, cards.length)];
  const knownCount = cards.filter((c) => knownIds[c.id]).length;

  function switchDeck(nextDeck: DeckId) {
    setDeck(nextDeck);
    setIndex(0);
    setFlipped(false);
  }

  function exportAnkiTsv() {
    const lines = cards.map((c) => {
      const front = (lang === "ka" ? c.frontKa : c.frontEn).replace(/\t|\n/g, " ");
      const back = (lang === "ka" ? c.backKa : c.backEn).replace(/\t|\n/g, " ");
      return `${front}\t${back}`;
    });
    const blob = new Blob([lines.join("\n")], { type: "text/tab-separated-values;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logos-atlas-${deck}-anki.tsv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section
      id="academy-flashcards-certificate"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left 7 cols: Interactive Flashcards Studio (399 Cards) */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                {lang === "ka"
                  ? `ინტერაქტიული ბარათები (Flashcards) · ${
                      ENCYCLOPEDIA_100.length +
                      OLD_GEORGIAN_GLOSSARY.length +
                      BIBLE_ORIGINAL_LEXICON.length
                    } ბარათი`
                  : `Interactive Flashcards · ${
                      ENCYCLOPEDIA_100.length +
                      OLD_GEORGIAN_GLOSSARY.length +
                      BIBLE_ORIGINAL_LEXICON.length
                    } Cards`}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--text-primary)]">
                {lang === "ka" ? "სასწავლო ბარათები და Anki ექსპორტი" : "Study Flashcards & Anki Export"}
              </h2>
            </div>

            <button type="button" onClick={exportAnkiTsv} className="btn-ed-ghost">
              {lang === "ka" ? "Anki ექსპორტი (.tsv)" : "Export Anki (.tsv)"}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              data-active={deck === "encyclopedia" ? "true" : "false"}
              onClick={() => switchDeck("encyclopedia")}
              className="btn-ed-chip"
            >
              {lang === "ka" ? `ენციკლოპედია (${ENCYCLOPEDIA_100.length})` : `Encyclopedia (${ENCYCLOPEDIA_100.length})`}
            </button>
            <button
              type="button"
              data-active={deck === "old-georgian" ? "true" : "false"}
              onClick={() => switchDeck("old-georgian")}
              className="btn-ed-chip"
            >
              {lang === "ka" ? `ძველქართული (${OLD_GEORGIAN_GLOSSARY.length})` : `Old Georgian (${OLD_GEORGIAN_GLOSSARY.length})`}
            </button>
            <button
              type="button"
              data-active={deck === "original-lexicon" ? "true" : "false"}
              onClick={() => switchDeck("original-lexicon")}
              className="btn-ed-chip"
            >
              {lang === "ka" ? `ბერძნულ-ებრაული (${BIBLE_ORIGINAL_LEXICON.length})` : `Greek & Hebrew (${BIBLE_ORIGINAL_LEXICON.length})`}
            </button>
          </div>

          {current && (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="flex min-h-[190px] w-full cursor-pointer flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-left transition-colors hover:border-[var(--accent-border)]"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono-num text-[11px] text-[var(--accent)]">
                    {current.tag}
                  </span>
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                    {(index % cards.length) + 1} / {cards.length} · {lang === "ka" ? "ნაპოვნი" : "Known"}: {knownCount}
                  </span>
                </div>

                <div className="my-4">
                  {!flipped ? (
                    <div className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? current.frontKa : current.frontEn}
                    </div>
                  ) : (
                    <p className="text-[15px] leading-relaxed text-[var(--text-primary)]">
                      {lang === "ka" ? current.backKa : current.backEn}
                    </p>
                  )}
                </div>

                <div className="text-[11.5px] text-[var(--text-muted)]">
                  {flipped
                    ? lang === "ka"
                      ? "დააკლიკე ტერმინზე დასაბრუნებლად"
                      : "Click to flip back to term"
                    : lang === "ka"
                    ? "დააკლიკე განმარტების სანახავად"
                    : "Click to reveal definition"}
                </div>
              </button>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIndex((i) => (i - 1 + cards.length) % cards.length);
                      setFlipped(false);
                    }}
                    className="btn-ed-ghost"
                  >
                    {lang === "ka" ? "წინა" : "Previous"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIndex((i) => (i + 1) % cards.length);
                      setFlipped(false);
                    }}
                    className="btn-ed-chip"
                  >
                    {lang === "ka" ? "შემდეგი ბარათი" : "Next card"}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => rateCurrentCard(current.id, 1, cards.length)}
                    className="btn-ed-ghost !text-xs"
                  >
                    {lang === "ka" ? "გასამეორებელია (1დ)" : "Again (1d)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => rateCurrentCard(current.id, 3, cards.length)}
                    className="btn-ed-secondary h-8 px-3 text-xs"
                  >
                    {lang === "ka" ? "კარგია ✓" : "Good ✓"}
                  </button>
                  <button
                    type="button"
                    onClick={() => rateCurrentCard(current.id, 5, cards.length)}
                    className="btn-ed-chip !text-xs"
                  >
                    {lang === "ka" ? "მარტივია (SM-2)" : "Easy (SM-2)"}
                  </button>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>
                  {lang === "ka"
                    ? `გასამეორებელია დღეს: ${cards.filter((c) => isCardDue(srsMap[c.id])).length} / ${cards.length}`
                    : `Due today: ${cards.filter((c) => isCardDue(srsMap[c.id])).length} / ${cards.length}`}
                </span>
                {srsMap[current.id] && (
                  <span className="font-mono-num text-[var(--accent)]">
                    {lang === "ka"
                      ? `შემდეგი გამეორება: ${srsMap[current.id].intervalDays} დღეში`
                      : `Next review: ${srsMap[current.id].intervalDays}d`}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right 5 cols: Personal PNG Certificate Generator */}
        <div className="border-t border-[var(--border-hairline)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka" ? "LOGOS აკადემიის დიპლომი" : "LOGOS Academy Certificate"}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--text-primary)]">
            {lang === "ka" ? "პერსონალური PNG სერტიფიკატი" : "Personal PNG Certificate"}
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "ჩაწერე შენი სახელი და გვარი და ჩამოტვირთე მაღალი რეზოლუციის (1080×1350) LOGOS ATLAS-ის სასწავლო სერტიფიკატი."
              : "Enter your name to generate and download a high-resolution (1080×1350) LOGOS ATLAS Academy certificate."}
          </p>

          <div className="mt-5 space-y-3">
            <label className="block">
              <span className="text-xs text-[var(--text-muted)]">
                {lang === "ka" ? "სახელი და გვარი სერტიფიკატზე" : "Full name on certificate"}
              </span>
              <input
                type="text"
                value={certName}
                onChange={(e) => setCertName(e.target.value)}
                placeholder={lang === "ka" ? "მაგ.: გიორგი ბერიძე" : "e.g. Giorgi Beridze"}
                className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
              />
            </label>

            <button
              type="button"
              onClick={() =>
                downloadAcademyCertificatePng({
                  recipientName: certName || (lang === "ka" ? "LOGOS მკვლევარი" : "LOGOS Scholar"),
                  trackLabel:
                    lang === "ka"
                      ? "LOGOS აკადემია · 10 კურსი და 50-კითხვიანი ატესტაცია"
                      : "LOGOS Academy · 10 Courses & 50-Question Mastery",
                  lang,
                })
              }
              className="btn-ed-primary w-full"
            >
              {lang === "ka" ? "ჩამოტვირთე სერტიფიკატი (PNG)" : "Download Certificate (PNG)"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
