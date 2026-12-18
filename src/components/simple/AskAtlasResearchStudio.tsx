"use client";

import React, { useMemo, useState } from "react";
import {
  ASK_ATLAS_STARTERS,
  formatDossierAsMarkdown,
  queryAskAtlas,
} from "@/domain/askAtlasEngine";
import { useAtlas } from "@/state/AtlasContext";

export function AskAtlasResearchStudio() {
  const { lang, setLens, selectNode } = useAtlas();
  const [query, setQuery] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const dossier = useMemo(() => {
    if (query.trim().length < 2) return null;
    return queryAskAtlas(query);
  }, [query]);

  const jumpToBible = (bookCode: string, chapter: number) => {
    setLens("reading");
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("logos-bible-jump", {
            detail: { bookCode, chapter, verse: 1 },
          })
        );
        const el = document.getElementById("reading-full-bible");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 180);
    }
  };

  const jumpToAtlasNode = (nodeId: string) => {
    setLens("atlas");
    selectNode(nodeId);
  };

  const handleCopyMarkdown = () => {
    if (!dossier || typeof navigator === "undefined" || !navigator.clipboard) return;
    const md = formatDossierAsMarkdown(dossier, lang);
    navigator.clipboard.writeText(md).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }).catch(() => {});
  };

  return (
    <section
      id="ask-atlas-studio"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? "კითხე ატლასს · 100% წყაროებზე დაფუძნებული ძიება · 6 კორპუსი ერთდროულად"
              : "ASK THE ATLAS · 100% SOURCE-GROUNDED · 6 CORPORA SIMULTANEOUSLY"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "ინტელექტუალური კვლევის ასისტენტი (წყაროების ზუსტი ბმულებით)"
              : "Grounded Cross-Corpus Research Assistant"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "დასვი ნებისმიერი კითხვა ან თემა — სისტემა მყისიერად აგენერირებს გადამოწმებულ დოსიეს 1,185 ბიბლიის თავიდან, 60 წმინდა მამიდან, 50 ქართული კლასიკიდან, 40 რუსთაველის სტროფიდან და 1,000+ მოაზროვნიდან."
              : "Ask any question or concept—instantly synthesize a verified dossier across 1,185 Bible chapters, 60 Church Fathers, 50 Georgian classics, 40 Rustaveli stanzas, and 1,000+ thinkers."}
          </p>
        </div>

        {dossier && dossier.totalSourcesFound > 0 && (
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="btn-ed-secondary shrink-0 self-start md:self-auto"
          >
            {copied
              ? lang === "ka"
                ? "✓ დაკოპირდა Markdown"
                : "✓ Copied Markdown"
              : lang === "ka"
                ? "ექსპორტი Markdown-ად"
                : "Copy Markdown Dossier"}
          </button>
        )}
      </div>

      {/* Input + 8 Starter Questions */}
      <div className="mt-4 space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "ka"
                ? "მაგ. რა არის თავისუფლება? · ტანჯვა და იმედი · ლოგოსი · მეცნიერება და რწმენა..."
                : "e.g. What is freedom? · Suffering & hope · Logos · Science and faith..."
            }
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="btn-ed-secondary shrink-0 px-4"
            >
              {lang === "ka" ? "გასუფთავება" : "Clear"}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka" ? "სწრაფი კითხვები:" : "Quick Questions:"}
          </span>
          {ASK_ATLAS_STARTERS.map((s) => {
            const label = lang === "ka" ? s.ka : s.en;
            const active = query.trim() === label;
            return (
              <button
                key={s.en}
                type="button"
                onClick={() => setQuery(label)}
                className={`btn-ed-chip text-[11.5px] ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : ""
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Dossier */}
      {dossier && (
        <div className="mt-5 space-y-5">
          {dossier.totalSourcesFound === 0 ? (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-6 text-center text-[13px] text-[var(--text-secondary)]">
              {lang === "ka"
                ? "პირდაპირი წყარო ვერ მოიძებნა — სცადე ზემოთ მოცემული თემები ან საკვანძო სიტყვა (მაგ. „თავისუფლება“, „ლოგოსი“, „სიყვარული“, „საქართველო“)."
                : "No direct sources matched—try one of the starter questions or a core concept (e.g. freedom, logos, love, Georgia)."}
            </div>
          ) : (
            <>
              {/* Synthesis Count Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-[11px]">
                <span className="text-[var(--text-primary)]">
                  {lang === "ka"
                    ? `ნაპოვნია ${dossier.totalSourcesFound} გადამოწმებული წყარო 6 კორპუსში`
                    : `Found ${dossier.totalSourcesFound} verified sources across 6 corpora`}
                </span>
                <span className="tabular-nums text-[var(--accent)]">
                  {dossier.scripture.length} {lang === "ka" ? "ბიბლია" : "Bible"} ·{" "}
                  {dossier.patristics.length} {lang === "ka" ? "მამები" : "Fathers"} ·{" "}
                  {dossier.georgian.length + dossier.rustaveli.length}{" "}
                  {lang === "ka" ? "ქართული" : "Georgian"} · {dossier.thinkers.length}{" "}
                  {lang === "ka" ? "მოაზროვნე" : "Thinkers"}
                </span>
              </div>

              {/* 1. Scripture (1,185 Chapters) */}
              {dossier.scripture.length > 0 && (
                <div>
                  <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {lang === "ka" ? "1. წმინდა წერილი (1,185/1,185 თავი)" : "1. HOLY SCRIPTURE (1,185 CHAPTERS)"}
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {dossier.scripture.map((s) => (
                      <button
                        key={s.commentary.key}
                        type="button"
                        onClick={() => jumpToBible(s.bookCode, s.chapter)}
                        className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-left transition-colors hover:border-[var(--accent-border)]"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="font-semibold text-[var(--accent)]">
                            {lang === "ka" ? s.bookKa : s.bookEn} {s.chapter}
                          </span>
                          <span className="text-[var(--text-muted)] group-hover:text-[var(--accent)]">
                            {lang === "ka" ? "ბიბლიაში →" : "Open →"}
                          </span>
                        </div>
                        <div className="mt-1 text-[13.5px] font-semibold text-[var(--text-primary)]">
                          {lang === "ka" ? s.commentary.titleKa : s.commentary.titleEn}
                        </div>
                        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                          {lang === "ka" ? s.commentary.takeawayKa : s.commentary.takeawayEn}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. Patristic Primary Sources */}
              {dossier.patristics.length > 0 && (
                <div>
                  <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {lang === "ka" ? "2. წმინდა მამები (პატრისტიკული პირველწყაროები)" : "2. CHURCH FATHERS (PRIMARY SOURCES)"}
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {dossier.patristics.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                          <span className="font-semibold text-[var(--text-primary)]">
                            {lang === "ka" ? p.authorKa : p.authorEn} · {p.century}
                          </span>
                          <button
                            type="button"
                            onClick={() => jumpToAtlasNode(p.nodeId)}
                            className="text-[var(--accent)] hover:underline"
                          >
                            {lang === "ka" ? "ატლასში →" : "Atlas →"}
                          </button>
                        </div>
                        <p className="mt-1.5 text-[13px] italic leading-relaxed text-[var(--text-primary)]">
                          „{lang === "ka" ? p.quoteKa : p.quoteEn}“
                        </p>
                        <p className="mt-1 text-[11.5px] text-[var(--text-secondary)]">
                          {lang === "ka" ? p.meaningKa : p.meaningEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Georgian Thought & Rustaveli */}
              {(dossier.georgian.length > 0 || dossier.rustaveli.length > 0) && (
                <div>
                  <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {lang === "ka" ? "3. ქართული აზროვნება და რუსთაველი" : "3. GEORGIAN THOUGHT & RUSTAVELI"}
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {dossier.georgian.map((g) => (
                      <div
                        key={g.id}
                        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                          <span className="font-semibold text-[var(--text-primary)]">
                            {lang === "ka" ? g.authorKa : g.authorEn} ({g.year})
                          </span>
                          <button
                            type="button"
                            onClick={() => jumpToAtlasNode(g.nodeId)}
                            className="text-[var(--accent)] hover:underline"
                          >
                            {lang === "ka" ? "ატლასში →" : "Atlas →"}
                          </button>
                        </div>
                        <p className="mt-1.5 text-[13px] italic leading-relaxed text-[var(--text-primary)]">
                          „{lang === "ka" ? g.quoteKa : g.quoteEn}“
                        </p>
                        <p className="mt-1 text-[11.5px] text-[var(--text-secondary)]">
                          {lang === "ka" ? g.commentaryKa : g.commentaryEn}
                        </p>
                      </div>
                    ))}
                    {dossier.rustaveli.map((r) => (
                      <div
                        key={r.id}
                        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                          <span className="font-semibold text-[var(--accent)]">
                            {lang === "ka" ? `შოთა რუსთაველი · ${r.stanzaRef}` : `Shota Rustaveli · ${r.stanzaRef}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => jumpToAtlasNode(r.nodeId)}
                            className="text-[var(--accent)] hover:underline"
                          >
                            {lang === "ka" ? "ატლასში →" : "Atlas →"}
                          </button>
                        </div>
                        <p className="mt-1.5 text-[13px] italic leading-relaxed text-[var(--text-primary)]">
                          „{lang === "ka" ? r.quoteKa : r.quoteEn}“
                        </p>
                        <p className="mt-1 text-[11.5px] text-[var(--text-secondary)]">
                          {lang === "ka" ? r.insightKa : r.insightEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Atlas Nodes & 1,000+ Thinkers */}
              {(dossier.nodes.length > 0 || dossier.thinkers.length > 0) && (
                <div>
                  <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {lang === "ka" ? "4. ატლასის კვანძები და 1,000+ მოაზროვნე" : "4. ATLAS NODES & 1,000+ THINKERS"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dossier.nodes.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => jumpToAtlasNode(n.id)}
                        className="btn-ed-secondary text-[12px]"
                      >
                        {n[lang].name} ({n.year}) →
                      </button>
                    ))}
                    {dossier.thinkers.map((t, i) => (
                      <span
                        key={`${t.nameEn}-${i}`}
                        className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[12px] text-[var(--text-secondary)]"
                        title={lang === "ka" ? t.roleKa : t.roleEn}
                      >
                        <strong className="font-medium text-[var(--text-primary)]">
                          {lang === "ka" ? t.nameKa : t.nameEn}
                        </strong>{" "}
                        · {t.years}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
