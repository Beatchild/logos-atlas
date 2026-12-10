"use client";

import React, { useEffect, useState } from "react";

interface CiteCardProps {
  nodeId: string;
  titleKa: string;
  titleEn: string;
  year: string;
}

type CiteFormat = "apa" | "chicago" | "bibtex";

export function CiteCard({ nodeId, titleKa, titleEn, year }: CiteCardProps) {
  const [format, setFormat] = useState<CiteFormat>("apa");
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("https://logos-atlas.org");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const url = `${origin}/node/${nodeId}`;
  const today = "2026";

  const citations: Record<CiteFormat, string> = {
    apa: `Logos Atlas. (${today}). ${titleEn} (${titleKa}, ${year}). In Logos Atlas: 3,500-Year Interactive Atlas of Scripture, Church Fathers & Philosophy. ${url}`,
    chicago: `Logos Atlas, "${titleEn} (${titleKa})," Logos Atlas: 3,500-Year Interactive Visual Atlas, accessed ${today}, ${url}.`,
    bibtex: `@online{logos_atlas_${nodeId.replace(/[^a-z0-9]/gi, "_")},\n  author = {{Logos Atlas Editorial Board}},\n  title = {${titleEn} (${titleKa})},\n  year = {${today}},\n  url = {${url}},\n  note = {Historical period: ${year}}\n}`,
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(citations[format]).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="mt-8 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          CITE THIS DOSSIER · აკადემიური ციტირება (SEP STANDARD)
        </div>
        <div className="flex items-center gap-1">
          {(["apa", "chicago", "bibtex"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setFormat(fmt)}
              className={`cursor-pointer rounded-[5px] border px-2 py-0.5 font-mono-num text-[10.5px] uppercase ${
                format === fmt
                  ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)]"
              }`}
            >
              {fmt}
            </button>
          ))}
          <button
            type="button"
            onClick={handleCopy}
            className="ml-1 cursor-pointer rounded-[5px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-num text-[10.5px] font-medium text-[var(--accent-bright)]"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
      </div>

      <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 font-mono-num text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
        {citations[format]}
      </pre>
    </section>
  );
}
