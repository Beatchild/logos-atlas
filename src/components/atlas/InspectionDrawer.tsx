"use client";

import React, { useEffect, useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import { UI_STRINGS } from "@/data/ui-strings";
import { resolveEdgeDossier } from "@/domain/edgeDossier";
import { downloadMuseumCardPng } from "@/domain/museumCardExport";
import { resolveNodeStory } from "@/domain/nodeStoryGuide";
import { normalizeOsisRef } from "@/domain/versification";
import { readNotebookEntries, toggleNotebookBookmark } from "@/components/layout/NotebookModal";
import { useAtlas } from "@/state/AtlasContext";

export function InspectionDrawer() {
  const {
    lang,
    canon,
    visibleEdges,
    eraColors,
    selectedNodeId,
    selectedLinkId,
    knockedOutId,
    selectNode,
    selectLink,
    closeDrawer,
    toggleKnockout,
    runShortestPath,
    openReadingPassage,
    setLens,
  } = useAtlas();

  const t = UI_STRINGS[lang];
  const [copiedMode, setCopiedMode] = useState<"link" | "embed" | null>(null);
  const [bookmarked, setBookmarked] = useState<boolean>(false);
  const [openConceptId, setOpenConceptId] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState<boolean>(false);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  useEffect(() => {
    stopSpeech();
    setOpenConceptId(null);
    if (!selectedNodeId) {
      setBookmarked(false);
      return;
    }
    setBookmarked(readNotebookEntries().some((e) => e.nodeId === selectedNodeId));
  }, [selectedNodeId]);

  const handleCopyShare = (kind: "link" | "embed") => {
    if (!node || typeof window === "undefined") return;
    const origin = window.location.origin;
    const text =
      kind === "link"
        ? `${origin}/?node=${encodeURIComponent(node.id)}&lang=${lang}&canon=${canon}`
        : `<iframe src="${origin}/embed?node=${encodeURIComponent(node.id)}&lang=${lang}" width="100%" height="580" style="border:1px solid rgba(255,255,255,0.12);border-radius:12px;" loading="lazy"></iframe>`;
    void navigator.clipboard?.writeText(text);
    setCopiedMode(kind);
    setTimeout(() => setCopiedMode(null), 1800);
  };

  const node = selectedNodeId ? NODE_BY_ID[selectedNodeId] ?? null : null;
  const artwork = node ? NODE_ARTWORKS[node.id] ?? null : null;
  const link = selectedLinkId ? visibleEdges.find((e) => e.id === selectedLinkId) ?? null : null;
  const isOpen = Boolean(node || link);

  const connections = useMemo(() => {
    if (!node) return { incoming: [], outgoing: [] };
    return {
      incoming: visibleEdges.filter((e) => e.target === node.id),
      outgoing: visibleEdges.filter((e) => e.source === node.id),
    };
  }, [node, visibleEdges]);

  const relatedConcepts = useMemo(() => {
    if (!node) return [];
    return KNOWLEDGE_GRAPH.concepts.filter((c) => c.relatedNodes.includes(node.id));
  }, [node]);

  const nodeStory = useMemo(() => {
    if (!node) return null;
    return resolveNodeStory(node, lang, connections.incoming.length, connections.outgoing.length);
  }, [node, lang, connections.incoming.length, connections.outgoing.length]);

  const toggleSpeakNode = () => {
    if (!node || !nodeStory || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      `${node[lang].name}. ${nodeStory.whoStory} ${nodeStory.bigIdea} ${nodeStory.whyToday}`
    );
    utter.lang = lang === "ka" ? "ka-GE" : "en-US";
    utter.rate = 0.94;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const isKnocked = Boolean(node && knockedOutId === node.id);

  return (
    <aside
      aria-label={lang === "ka" ? "დეტალური ინსპექტორი" : "Detail Inspector"}
      className={[
        "z-30 flex h-full flex-col overflow-hidden bg-[var(--bg-surface)] transition-[width,opacity] duration-200 ease-[var(--ease)]",
        isOpen
          ? "fixed inset-0 w-full opacity-100 md:static md:w-[var(--drawer-w)] md:shrink-0 md:border-l md:border-[var(--border-hairline)]"
          : "pointer-events-none hidden w-0 opacity-0 md:flex md:w-0 md:border-l-0",
      ].join(" ")}
    >
      {node && (
        <div key={node.id} className="anim-drawer-reveal flex h-full min-h-0 flex-col overflow-y-auto px-5 pb-6">
          {/* Sticky Clear Header — Always know WHO you are reading about */}
          <div className="sticky top-0 z-10 mb-4 shrink-0 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] pt-4 pb-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 font-mono-num text-[11px]">
                <span
                  className="inline-flex items-center gap-1.5 font-semibold"
                  style={{ color: eraColors[node.era] }}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: eraColors[node.era] }} />
                  {t.eras[node.era]}
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-muted)]">
                  {node.year} · {node.geo[lang]}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleSpeakNode}
                  title={lang === "ka" ? "წამიკითხე ხმამაღლა" : "Read aloud"}
                  className={`h-7 cursor-pointer rounded-[6px] border px-2 font-mono-num text-[10.5px] transition ${
                    speaking
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[#09090B]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {speaking ? "■" : "▶"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    closeDrawer();
                  }}
                  aria-label={lang === "ka" ? "დახურვა" : "Close"}
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                >
                  ×
                </button>
              </div>
            </div>

            <h2 className="font-display text-[24px] leading-[1.16] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
              {node[lang].name}
            </h2>
            <p className="mt-1 text-[13px] leading-snug text-[var(--text-secondary)]">
              {node[lang].subtitle}
            </p>
            {node.osisRef && (
              <div className="font-mono-num mt-1.5 text-[10.5px] text-[var(--text-muted)]">
                {canon === 77
                  ? normalizeOsisRef(node.osisRef, 77).lxxRef
                  : normalizeOsisRef(node.osisRef, 66).mtRef}
                {node.isDeuterocanonical ? ` · ${t.drawer.deuterocanonBadge}` : ""}
              </div>
            )}

            {/* Inline Clickable Core Idea Explainers */}
            {relatedConcepts.length > 0 && (
              <div className="mt-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {relatedConcepts.map((c) => {
                    const expanded = openConceptId === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setOpenConceptId(expanded ? null : c.id)}
                        className={`cursor-pointer rounded-[5px] border px-2 py-0.5 text-[11px] font-medium transition ${
                          expanded
                            ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {c.term}
                      </button>
                    );
                  })}
                </div>
                {openConceptId && (() => {
                  const c = relatedConcepts.find((item) => item.id === openConceptId);
                  if (!c) return null;
                  return (
                    <div className="anim-drawer-reveal mt-2.5 rounded-[6px] border border-[var(--border-hairline)] border-l-2 border-l-[var(--accent)] bg-[var(--bg-canvas)] p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-[12.5px] font-semibold text-[var(--text-primary)]">
                          {c[lang].title}
                        </div>
                        <button
                          type="button"
                          onClick={() => setOpenConceptId(null)}
                          aria-label="Close idea explanation"
                          className="cursor-pointer text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          ×
                        </button>
                      </div>
                      <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                        {c[lang].stages.map((st, i) => (
                          <li key={i}>
                            <span className="font-mono-num text-[10px] font-semibold text-[var(--text-primary)]">
                              {st.era}:{" "}
                            </span>
                            {st.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Real Museum Artwork / Portrait Plate (when available) */}
          {artwork && (
            <figure className="group mb-5 shrink-0">
              <div className="relative overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                <img
                  src={artwork.src}
                  alt={lang === "ka" ? artwork.titleKa : artwork.titleEn}
                  style={{ objectPosition: artwork.objectPosition ?? "center 25%" }}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/65 via-transparent to-transparent" />
                <div className="absolute right-3 bottom-2.5 left-3 flex items-baseline justify-between gap-2 text-[10.5px]">
                  <span className="font-medium text-zinc-100 drop-shadow">
                    {lang === "ka" ? artwork.titleKa : artwork.titleEn}
                  </span>
                  <span className="shrink-0 font-mono-num text-[9.5px] text-zinc-300">
                    {lang === "ka" ? artwork.creditKa : artwork.creditEn}
                  </span>
                </div>
              </div>
            </figure>
          )}

          {/* Direct Jump to Full Bible Reader when this node is a Biblical book/passage */}
          {node.osisRef && (
            <button
              type="button"
              onClick={() => setLens("reading")}
              className="mb-4 flex w-full cursor-pointer items-center justify-between rounded-[7px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-2.5 text-left transition hover:bg-[var(--accent)]/20"
            >
              <div>
                <div className="font-mono-num text-[9.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                  {lang === "ka" ? "სრული ბიბლიის მკითხველი" : "FULL BIBLE READER"}
                </div>
                <div className="text-[12.5px] font-medium text-[var(--text-primary)]">
                  {lang === "ka"
                    ? "წაიკითხე ტექსტი და 338,733 პარალელი"
                    : "Read full chapter & 338,733 cross-refs"}
                </div>
              </div>
              <span className="font-mono-num text-xs text-[var(--accent-bright)]">→</span>
            </button>
          )}

          {/* 1. Rich, Kid- & Beginner-Friendly Story Guide — Numbered Editorial Cards */}
          {nodeStory && (
            <div className="mb-5 shrink-0 space-y-3">
              {/* 01. Who was this? / What is this? */}
              <div className="rounded-[7px] border border-[var(--border-hairline)] border-l-2 border-l-[var(--accent)] bg-[var(--bg-canvas)] p-3.5">
                <div className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                  {lang === "ka" ? "01 · ვინ იყო / რა ამბავია?" : "01 · WHO WAS THIS? / THE STORY"}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[var(--text-primary)]">
                  {nodeStory.whoStory}
                </p>
              </div>

              {/* 02. The Big Idea Simply */}
              <div className="rounded-[7px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <div className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {lang === "ka" ? "02 · მთავარი იდეა მარტივად" : "02 · THE BIG IDEA SIMPLY"}
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                  {nodeStory.bigIdea}
                </p>
              </div>

              {/* 03. Why it matters today */}
              <div className="rounded-[7px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <div className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {lang === "ka" ? "03 · რატომ გეხება დღეს?" : "03 · WHY IT MATTERS TODAY"}
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                  {nodeStory.whyToday}
                </p>
              </div>

              {/* 04. Memorable Fact */}
              <div className="rounded-[7px] border border-[var(--accent-border)]/40 bg-[var(--bg-canvas)] p-3.5">
                <div className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                  {lang === "ka" ? "04 · საინტერესო ფაქტი" : "04 · DID YOU KNOW?"}
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.68] text-[var(--text-primary)]">
                  {nodeStory.funFact}
                </p>
              </div>

              {/* Original Term + Plain Georgian Translation */}
              {(node.original || nodeStory.termExplained) && (
                <div className="border-t border-[var(--border-hairline)] pt-3.5">
                  <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                    {lang === "ka" ? "ცნობილი სიტყვა და მისი ახსნა" : "Key Term Explained"}
                  </div>
                  {node.original && (
                    <div className="font-serif-ed mt-1 text-[15px] italic text-[var(--accent-bright)]">
                      „{node.original}“
                    </div>
                  )}
                  {nodeStory.termExplained && (
                    <p className="mt-1.5 text-[13px] leading-[1.68] text-[var(--text-secondary)]">
                      {nodeStory.termExplained}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 4. Quiet Archival Location Line (replaces synthetic geometric SVG box) */}
          <div className="mb-5 flex shrink-0 items-center justify-between gap-2 border-y border-[var(--border-hairline)] py-2.5 text-[11.5px]">
            <span className="truncate font-medium text-[var(--text-secondary)]">
              {node.geo[lang]}
            </span>
            <span className="shrink-0 font-mono-num text-[10.5px] text-[var(--text-muted)]">
              {node.geo.coords}
            </span>
          </div>

          {/* 5. Full Uncut Connections (Zero line-clamp truncation!) */}
          {(connections.incoming.length > 0 || connections.outgoing.length > 0) && (
            <div className="mb-5 shrink-0 space-y-4">
              {connections.incoming.length > 0 && (
                <div>
                  <div className="mb-2 text-[12px] font-semibold text-[var(--text-primary)]">
                    {lang === "ka" ? "საიდან მოდის (ფესვები)" : "Roots & Influences"} ({connections.incoming.length})
                  </div>
                  <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                    {connections.incoming.map((e) => {
                      const src = NODE_BY_ID[e.source];
                      if (!src) return null;
                      return (
                        <div
                          key={e.id}
                          className="py-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => selectNode(src.id)}
                              className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 text-left text-[12.5px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent-bright)]"
                            >
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ background: eraColors[src.era] }}
                              />
                              <span className="truncate">{src[lang].shortName}</span>
                              <span className="font-mono-num text-[10px] font-normal text-[var(--text-muted)]">
                                {src.year}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => selectLink(e.id)}
                              className={[
                                "shrink-0 cursor-pointer rounded-[5px] border px-2 py-0.5 font-mono-num text-[10px] font-medium transition",
                                e.dossier
                                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)] hover:bg-[var(--accent)] hover:text-[#09090B]"
                                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                              ].join(" ")}
                            >
                              {lang === "ka" ? "ვრცლად →" : "Deep Dive →"}
                            </button>
                          </div>
                          <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                            {e[lang]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {connections.outgoing.length > 0 && (
                <div>
                  <div className="mb-2 text-[12px] font-semibold text-[var(--text-primary)]">
                    {lang === "ka" ? "ვისზე მოახდინა გავლენა" : "Who They Influenced"} ({connections.outgoing.length})
                  </div>
                  <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                    {connections.outgoing.map((e) => {
                      const tgt = NODE_BY_ID[e.target];
                      if (!tgt) return null;
                      return (
                        <div
                          key={e.id}
                          className="py-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => selectNode(tgt.id)}
                              className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 text-left text-[12.5px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent-bright)]"
                            >
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ background: eraColors[tgt.era] }}
                              />
                              <span className="truncate">{tgt[lang].shortName}</span>
                              <span className="font-mono-num text-[10px] font-normal text-[var(--text-muted)]">
                                {tgt.year}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => selectLink(e.id)}
                              className={[
                                "shrink-0 cursor-pointer rounded-[5px] border px-2 py-0.5 font-mono-num text-[10px] font-medium transition",
                                e.dossier
                                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)] hover:bg-[var(--accent)] hover:text-[#09090B]"
                                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                              ].join(" ")}
                            >
                              {lang === "ka" ? "ვრცლად →" : "Deep Dive →"}
                            </button>
                          </div>
                          <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                            {e[lang]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 6. Quiet Collapsible Researcher Tools & Primary Citations */}
          <details className="mt-auto shrink-0 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <summary className="cursor-pointer list-none font-mono-num text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              {lang === "ka" ? "პირველწყაროები და ინსტრუმენტები ▾" : "Primary Sources & Tools ▾"}
            </summary>
            <div className="mt-3 space-y-3 border-t border-[var(--border-hairline)] pt-3">
              {node.citations.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  {node.citations.map((cit, idx) => (
                    <a
                      key={idx}
                      href={cit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[12px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                    >
                      <span className="truncate font-medium text-[var(--text-primary)]">
                        {cit.label}
                      </span>
                      <span className="shrink-0 font-mono-num text-[10px] text-[var(--text-muted)]">
                        {cit.archive} ↗
                      </span>
                    </a>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {node.readingAnchor && (
                  <button
                    type="button"
                    onClick={() => openReadingPassage(node.readingAnchor!)}
                    className="btn-primary h-[32px] flex-1 px-3 text-[11.5px]"
                  >
                    {t.drawer.openReading}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => toggleKnockout(node.id)}
                  className={`btn-outline h-[32px] flex-1 px-3 text-[11.5px] ${
                    isKnocked ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]" : ""
                  }`}
                >
                  {isKnocked ? t.drawer.restoreThis : t.drawer.knockoutThis}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setBookmarked(toggleNotebookBookmark(node.id))}
                  className="btn-outline h-[30px] flex-1 font-mono-num text-[11px]"
                >
                  {bookmarked
                    ? lang === "ka"
                      ? "რვეულშია ✓"
                      : "Saved ✓"
                    : lang === "ka"
                      ? "რვეულში"
                      : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyShare("link")}
                  className="btn-outline h-[30px] flex-1 font-mono-num text-[11px]"
                >
                  {copiedMode === "link"
                    ? lang === "ka"
                      ? "დაკოპირდა ✓"
                      : "Copied ✓"
                    : lang === "ka"
                      ? "ბმული"
                      : "Share"}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyShare("embed")}
                  className="btn-outline h-[30px] flex-1 font-mono-num text-[11px]"
                >
                  {copiedMode === "embed" ? "✓" : "Embed <>"}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!node || !nodeStory) return;
                    void downloadMuseumCardPng({
                      title: node[lang].name,
                      subtitle: node[lang].subtitle,
                      eraLabel: t.eras[node.era],
                      year: node.year,
                      body: `${nodeStory.whoStory} ${nodeStory.bigIdea}`,
                      quote: node.original,
                      imageUrl: artwork?.src,
                      lang,
                      filename: `logos-atlas-${node.id}`,
                    });
                  }}
                  className="btn-outline h-[30px] flex-1 font-mono-num text-[11px]"
                >
                  {lang === "ka" ? "PNG ბარათი ↓" : "PNG Card ↓"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-outline h-[30px] flex-1 font-mono-num text-[11px]"
                >
                  {lang === "ka" ? "დაბეჭდე · A4" : "Print · A4"}
                </button>
              </div>
            </div>
          </details>
        </div>
      )}

      {/* Deep Edge / Chord Connection Dossier Inspector */}
      {!node && link && (() => {
        const srcNode = NODE_BY_ID[link.source];
        const tgtNode = NODE_BY_ID[link.target];
        const dossier = srcNode && tgtNode ? resolveEdgeDossier(link, srcNode, tgtNode) : null;

        return (
          <div key={link.id} className="anim-drawer-reveal flex h-full min-h-0 flex-col overflow-y-auto px-5 py-4">
            <div className="mb-3 flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-[5px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono-num text-[10.5px] font-medium text-[var(--accent-bright)]">
                  {t.arcFilters[link.type]}
                </span>
                {dossier?.isCurated && (
                  <span className="rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono-num text-[10px] text-[var(--text-secondary)]">
                    {lang === "ka" ? "ღრმა დოსიე" : "Deep Dossier"}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={lang === "ka" ? "დახურვა" : "Close"}
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                ×
              </button>
            </div>

            <h2 className="font-display mb-2 shrink-0 text-[22px] leading-tight font-semibold text-[var(--text-primary)]">
              {t.drawer.connectionTitle}
            </h2>

            {dossier && (
              <div className="mb-3.5 shrink-0">
                <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                  <div className="font-serif-ed text-[13.5px] font-medium text-[var(--accent-bright)]">
                    {dossier.bridgeTerm}
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {dossier.ideas[lang].map((idea, idx) => (
                    <span
                      key={idx}
                      className="rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {idea}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4 flex shrink-0 flex-col gap-2">
              {[srcNode, tgtNode].map((endNode, idx) =>
                endNode ? (
                  <button
                    key={endNode.id}
                    type="button"
                    onClick={() => selectNode(endNode.id)}
                    className="flex cursor-pointer items-center justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-left transition hover:border-[var(--border-hover)]"
                  >
                    <div className="min-w-0">
                      <div className="font-mono-num text-[10px] text-[var(--text-muted)]">
                        {idx === 0 ? t.toolbar.from.toUpperCase() : t.toolbar.to.toUpperCase()} ·{" "}
                        {endNode.year} · {endNode.geo[lang]}
                      </div>
                      <div className="truncate text-[14px] font-semibold text-[var(--text-primary)]">
                        {endNode[lang].name}
                      </div>
                    </div>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: eraColors[endNode.era] }}
                    />
                  </button>
                ) : null
              )}
            </div>

            {dossier && (
              <div className="mb-4 shrink-0 space-y-2.5">
                {[
                  { q: dossier.sourceQuote, era: srcNode?.era },
                  { q: dossier.targetQuote, era: tgtNode?.era },
                ].map(({ q, era }, idx) => (
                  <blockquote
                    key={idx}
                    className="rounded-[6px] border border-[var(--border-hairline)] border-l-2 bg-[var(--bg-canvas)] p-3"
                    style={{ borderLeftColor: era ? eraColors[era] : "var(--accent)" }}
                  >
                    <div className="font-mono-num text-[10px] font-medium text-[var(--text-muted)]">
                      {q.ref}
                    </div>
                    {q.original && (
                      <div className="font-serif-ed mt-1 text-[12px] italic text-[var(--accent-bright)]">
                        {q.original}
                      </div>
                    )}
                    <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                      {q[lang]}
                    </p>
                  </blockquote>
                ))}
              </div>
            )}

            <div className="mb-4 shrink-0">
              <p className="text-[13.5px] leading-[1.72] text-[var(--text-primary)]">
                {dossier ? dossier.analysis[lang] : link[lang]}
              </p>
            </div>

            {dossier && (
              <div className="mb-4 shrink-0 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5">
                <p className="text-[12px] leading-snug text-[var(--text-secondary)]">
                  {dossier.textualWitness[lang]}
                </p>
              </div>
            )}

            <div className="mt-auto flex shrink-0 items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
              <div className="font-mono-num text-[11px] text-[var(--text-muted)]">
                {lang === "ka" ? "კავშირის ძალა:" : "Weight:"}{" "}
                {"●".repeat(link.strength)}
                {"○".repeat(3 - link.strength)}
              </div>
              <button
                type="button"
                onClick={() => runShortestPath(link.source, link.target)}
                className="btn-primary h-[30px] px-3 text-[11.5px]"
              >
                {lang === "ka" ? "მონიშნე რუკაზე →" : "Trace on Map →"}
              </button>
            </div>
          </div>
        );
      })()}
    </aside>
  );
}
