"use client";

import React, { useMemo, useState } from "react";
import {
  GEORGIAN_ALPHABET_META,
  toAsomtavruli,
  toNuskhuri,
} from "@/data/knowledge/psalter-iconography-scripts";
import { useAtlas } from "@/state/AtlasContext";

/** Normalizes Asomtavruli (U+10A0–U+10C5) or Nuskhuri (U+2D00–U+2D25) back to Mkhedruli (U+10D0–U+10F5). */
export function toMkhedruli(input: string): string {
  let out = "";
  for (const ch of input) {
    const code = ch.codePointAt(0) ?? 0;
    if (code >= 0x10a0 && code <= 0x10c5) {
      out += String.fromCodePoint(code + 0x30);
    } else if (code >= 0x2d00 && code <= 0x2d25) {
      out += String.fromCodePoint(code - 0x2d00 + 0x10d0);
    } else {
      out += ch;
    }
  }
  return out;
}

const PRESETS = [
  {
    id: "john-1",
    labelKa: "იოანე 1:1",
    labelEn: "John 1:1",
    text: "პირველითგან იყო სიტყუაჲ და სიტყუაჲ იგი იყო ღმრთისა თანა",
  },
  {
    id: "bolnisi",
    labelKa: "ბოლნისი (494)",
    labelEn: "Bolnisi (494)",
    text: "შეწევნითა წმიდისა სამებისაჲთა",
  },
  {
    id: "sinai",
    labelKa: "იოანე-ზოსიმე (X ს.)",
    labelEn: "Ioane-Zosime",
    text: "ქებაჲ და დიდებაჲ ქართულისა ენისაჲ",
  },
  {
    id: "rustaveli",
    labelKa: "რუსთაველი",
    labelEn: "Rustaveli",
    text: "რომელმან შექმნა სამყარო ძალითა მით ძლიერითა",
  },
  {
    id: "peace",
    labelKa: "მშვიდობა",
    labelEn: "Peace & Light",
    text: "სინათლე ბნელში ანათებს და სიბნელემ ვერ მოიცვა იგი",
  },
];

function downloadCalligraphyCardPng(mkhedruli: string, asomtavruli: string, nuskhuri: string) {
  if (typeof document === "undefined") return;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Obsidian background + hairline frame
  ctx.fillStyle = "#09090B";
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.strokeStyle = "rgba(229, 169, 92, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, 984, 1254);

  // Header
  ctx.fillStyle = "#E5A95C";
  ctx.font = "600 22px sans-serif";
  ctx.fillText("LOGOS ATLAS · THREE GEORGIAN SCRIPTS", 96, 128);

  const drawWrapped = (label: string, text: string, startY: number, font: string, color: string) => {
    ctx.fillStyle = "#A1A1AA";
    ctx.font = "500 18px sans-serif";
    ctx.fillText(label, 96, startY);

    ctx.fillStyle = color;
    ctx.font = font;
    const words = text.split(/\s+/);
    let line = "";
    let y = startY + 54;
    const maxWidth = 888;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, 96, y);
        line = word;
        y += 56;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 96, y);
  };

  drawWrapped("I · ასომთავრული (V–IX სს.)", asomtavruli, 220, "400 38px serif", "#F4F4F5");
  drawWrapped("II · ნუსხური (IX–XII სს.)", nuskhuri, 560, "400 38px serif", "#E5A95C");
  drawWrapped("III · მხედრული (X–XXI სს.)", mkhedruli, 900, "400 38px serif", "#FAFAFA");

  // Footer
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.beginPath();
  ctx.moveTo(96, 1210);
  ctx.lineTo(984, 1210);
  ctx.stroke();

  ctx.fillStyle = "#A1A1AA";
  ctx.font = "400 20px sans-serif";
  ctx.fillText("UNESCO Intangible Cultural Heritage · logos-atlas.tbilisimap.workers.dev", 96, 1255);

  const link = document.createElement("a");
  link.download = "logos-atlas-georgian-3-scripts.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function GeorgianScriptConverterLab() {
  const { lang } = useAtlas();
  const [inputText, setInputText] = useState<string>(PRESETS[0].text);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const normalizedMkhedruli = useMemo(() => toMkhedruli(inputText), [inputText]);
  const asomtavruliText = useMemo(() => toAsomtavruli(normalizedMkhedruli), [normalizedMkhedruli]);
  const nuskhuriText = useMemo(() => toNuskhuri(normalizedMkhedruli), [normalizedMkhedruli]);

  const numericSum = useMemo(() => {
    const map = new Map(GEORGIAN_ALPHABET_META.map((m) => [m.mkhedruli, m.numericValue]));
    let total = 0;
    for (const ch of normalizedMkhedruli) {
      total += map.get(ch) ?? 0;
    }
    return total;
  }, [normalizedMkhedruli]);

  function copyScript(key: string, text: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  return (
    <section
      id="artifacts-3-script-converter"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ქართული დამწერლობის 3 ცოცხალი სისტემა · UNESCO"
              : "Live 3-Script Georgian Transliterator · UNESCO Heritage"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "ასომთავრული ↔ ნუსხური ↔ მხედრული (ცოცხალი გადამყვანი)"
              : "Asomtavruli ↔ Nuskhuri ↔ Mkhedruli Live Converter"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "ჩაწერე შენი სახელი ან ნებისმიერი ქართული ფრაზა (ნებისმიერ დამწერლობაში) — მყისიერად ნახე სამივე ისტორიული ანბანი, რიცხვითი ჯამი და შეინახე PNG კალიგრაფიული ბარათი."
              : "Type any Georgian name or phrase in any of the three scripts to convert live across 1,600 years of calligraphy and export a PNG museum plate."}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            downloadCalligraphyCardPng(normalizedMkhedruli, asomtavruliText, nuskhuriText)
          }
          className="btn-ed-primary"
        >
          {lang === "ka" ? "PNG კალიგრაფიული ბარათი ↓" : "Download PNG Card ↓"}
        </button>
      </div>

      {/* Presets */}
      <div className="mt-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            data-active={inputText === p.text ? "true" : "false"}
            onClick={() => setInputText(p.text)}
            className="btn-ed-chip"
          >
            {lang === "ka" ? p.labelKa : p.labelEn}
          </button>
        ))}
      </div>

      {/* Input box */}
      <div className="mt-5">
        <label className="mb-1.5 flex items-center justify-between text-[12px] text-[var(--text-muted)]">
          <span>
            {lang === "ka"
              ? "ჩაწერე ტექსტი (მხედრული, ასომთავრული ან ნუსხური)"
              : "Enter Georgian text (Mkhedruli, Asomtavruli, or Nuskhuri)"}
          </span>
          <span className="font-mono-num text-[11px] text-[var(--accent)]">
            {lang === "ka"
              ? `ასოთა რიცხვითი ჯამი: ${numericSum.toLocaleString()}`
              : `Letter Numeric Sum: ${numericSum.toLocaleString()}`}
          </span>
        </label>
        <textarea
          rows={2}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={lang === "ka" ? "მაგ: დავით, ნინო, მშვიდობა..." : "Type Georgian text..."}
          className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-[16px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
        />
      </div>

      {/* 3-Script Output Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            key: "asomtavruli",
            era: "V–IX სს.",
            titleKa: "ასომთავრული (მრგლოვანი)",
            titleEn: "Asomtavruli (Monumental)",
            descKa: "ბოლნისის სიონი, ადიშის ოთხთავი, ქვის წარწერები",
            descEn: "Bolnisi Sioni, Adishi Gospels, stone inscriptions",
            value: asomtavruliText,
          },
          {
            key: "nuskhuri",
            era: "IX–XII სს.",
            titleKa: "ნუსხური (ხუცური)",
            titleEn: "Nuskhuri (Ecclesiastical)",
            descKa: "ათონის ივირონი, ოშკის ბიბლია, გელათის ოთხთავი",
            descEn: "Mount Athos Iviron, Oshki Bible, Gelati Gospels",
            value: nuskhuriText,
          },
          {
            key: "mkhedruli",
            era: "X–XXI სს.",
            titleKa: "მხედრული (თანამედროვე)",
            titleEn: "Mkhedruli (Modern)",
            descKa: "ვეფხისტყაოსანი, სამეფო სიგელები, ცოცხალი ენა",
            descEn: "Rustaveli, royal charters, modern Georgian",
            value: normalizedMkhedruli,
          },
        ].map((card) => (
          <div
            key={card.key}
            className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-4"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? card.titleKa : card.titleEn}
                </span>
                <span className="font-mono-num text-[var(--accent)]">{card.era}</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--text-muted)]">
                {lang === "ka" ? card.descKa : card.descEn}
              </p>
              <div className="mt-3 min-h-[76px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 font-serif text-[20px] leading-[1.6] text-[var(--text-primary)] break-words">
                {card.value || "—"}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => copyScript(card.key, card.value)}
                className="btn-ed-ghost"
              >
                {copiedKey === card.key
                  ? lang === "ka"
                    ? "დაკოპირდა ✓"
                    : "Copied ✓"
                  : lang === "ka"
                    ? "კოპირება"
                    : "Copy"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
