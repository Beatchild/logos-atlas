"use client";

import React, { useState } from "react";
import {
  GLOBAL_6_LANGUAGE_BRIDGE,
  IIIF_MANUSCRIPT_ARCHIVE,
} from "@/data/knowledge/global-iiif-multilingual";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. Museum IIIF High-Res Manuscript Archive Showcase
 *    Mounted inside ArtifactsView ("ხელნაწერები და ქართული").
 */
export function IiifManuscriptShowcase() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "მუზეუმების და ბიბლიოთეკების IIIF ინტეგრაცია" : "MUSEUM & LIBRARY IIIF ARCHIVE INTEGRATION"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "გაციფრებული ხელნაწერები: სინა, ვატიკანი, ოქსფორდი, ბრიტანეთის ბიბლიოთეკა და თბილისი"
            : "Digitized Manuscripts: Sinai, Vatican, Oxford, British Library & Tbilisi"}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {IIIF_MANUSCRIPT_ARCHIVE.map((item) => {
          const loc = item[lang];
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
            >
              <div className="flex gap-3.5 p-4">
                <img
                  src={item.plateImage}
                  alt={loc.title}
                  loading="lazy"
                  className="h-20 w-20 shrink-0 rounded-[4px] border border-[var(--border-hairline)] object-cover"
                />
                <div className="min-w-0">
                  <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                    {item.iiifStandard}
                  </div>
                  <h3 className="font-display mt-0.5 text-[17.5px] leading-snug font-semibold text-[var(--text-primary)]">
                    {loc.title}
                  </h3>
                  <div className="text-[11px] text-[var(--text-muted)]">{item.institution}</div>
                </div>
              </div>

              <div className="px-4 pb-3">
                <p className="text-[12.5px] leading-[1.6] text-[var(--text-primary)]">{loc.manuscriptNote}</p>
                <p className="mt-1.5 text-[12px] text-[var(--text-secondary)]">{loc.highlights}</p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] px-4 py-2.5">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-num text-[11px] font-medium text-[var(--accent-bright)] hover:underline"
                >
                  {lang === "ka" ? "გახსენი IIIF არქივი ↗" : "Open IIIF Archive ↗"}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(item.relatedNodeId);
                  }}
                  className="cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Atlas →"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * 2. 6-Language Global Heritage Bridge (KA · EN · EL · FR · UK · HY)
 *    Mounted inside ArtifactsView ("არქეოლოგია და სამყაროები").
 */
export function GlobalMultilingualBridgeSection() {
  const { lang } = useAtlas();
  const [selectedCode, setSelectedCode] = useState<string>(lang);
  const current =
    GLOBAL_6_LANGUAGE_BRIDGE.find((l) => l.code === selectedCode) ?? GLOBAL_6_LANGUAGE_BRIDGE[0];

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "მრავალენოვანი გლობალური ხიდი · 6 ენა" : "MULTILINGUAL GLOBAL BRIDGE · 6 LANGUAGES"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "Logos Atlas მსოფლიო აუდიტორიისთვის" : "Logos Atlas for International Readers"}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {GLOBAL_6_LANGUAGE_BRIDGE.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setSelectedCode(item.code)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11.5px] transition ${
                item.code === current.code
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.nativeLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
        <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)] uppercase">
          {current.code.toUpperCase()} · {current.nativeLabel}
        </div>
        <h3 className="font-display mt-1 text-[22px] font-semibold text-[var(--text-primary)]">
          {current.headline}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.7] text-[var(--text-primary)]">{current.intro}</p>
        <p className="mt-2.5 border-l-2 border-[var(--accent)] pl-3 text-[13.5px] leading-[1.66] text-[var(--text-secondary)]">
          {current.georgianBridge}
        </p>
        <ul className="mt-3.5 flex flex-wrap gap-2">
          {current.highlights.map((h, idx) => (
            <li
              key={idx}
              className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[12px] text-[var(--text-primary)]"
            >
              {h}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
