"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import { UI_STRINGS } from "@/data/ui-strings";
import { resolveEdgeDossier } from "@/domain/edgeDossier";
import { downloadMuseumCardPng } from "@/domain/museumCardExport";
import { resolveNodeStory } from "@/domain/nodeStoryGuide";
import { normalizeOsisRef } from "@/domain/versification";
import { readNotebookEntries, toggleNotebookBookmark } from "@/components/layout/NotebookModal";
import { useAtlas } from "@/state/AtlasContext";

type SheetTab = "overview" | "quotes" | "connections";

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
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<SheetTab>("overview");
  const [copiedMode, setCopiedMode] = useState<"link" | "embed" | null>(null);
  const [bookmarked, setBookmarked] = useState<boolean>(false);
  const [openConceptId, setOpenConceptId] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  useEffect(() => {
    stopSpeech();
    setActiveTab("overview");
    setOpenConceptId(null);
    if (!selectedNodeId) {
      setBookmarked(false);
      return;
    }
    setBookmarked(readNotebookEntries().some((e) => e.nodeId === selectedNodeId));
  }, [selectedNodeId]);

  const node = selectedNodeId ? NODE_BY_ID[selectedNodeId] ?? null : null;
  const artwork = node ? NODE_ARTWORKS[node.id] ?? null : null;
  const link = selectedLinkId ? visibleEdges.find((e) => e.id === selectedLinkId) ?? null : null;
  const isOpen = Boolean(node || link);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopSpeech();
        closeDrawer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDrawer]);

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

  if (!isOpen || !mounted) return null;

  const totalConnections = connections.incoming.length + connections.outgoing.length;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === "ka" ? "დეტალური დოსიე" : "Editorial Dossier"}
      onClick={() => {
        stopSpeech();
        closeDrawer();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-[2px] sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="anim-drawer-reveal relative flex max-h-[90dvh] w-full max-w-[820px] flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
      >
        {/* NODE EDITORIAL SHEET */}
        {node && (
          <>
            {/* Crisp Editorial Header */}
            <div className="shrink-0 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 pt-5 pb-4 sm:px-7">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono-num text-[11px]">
                    <span
                      className="inline-flex items-center gap-1.5 font-semibold"
                      style={{ color: eraColors[node.era] }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: eraColors[node.era] }}
                      />
                      {t.eras[node.era]}
                    </span>
                    <span className="text-[var(--text-muted)]">·</span>
                    <span className="text-[var(--text-muted)]">
                      {node.year} · {node.geo[lang]}
                    </span>
                    {node.osisRef && (
                      <>
                        <span className="text-[var(--text-muted)]">·</span>
                        <span className="text-[var(--accent)]">
                          {canon === 77
                            ? normalizeOsisRef(node.osisRef, 77).lxxRef
                            : normalizeOsisRef(node.osisRef, 66).mtRef}
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="font-display mt-1.5 text-[24px] leading-[1.16] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[30px]">
                    {node[lang].name}
                  </h2>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                    {node[lang].subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleSpeakNode}
                    title={lang === "ka" ? "წამიკითხე ხმამაღლა" : "Read aloud"}
                    className={`h-8 cursor-pointer rounded-lg border px-2.5 font-mono-num text-[11px] transition ${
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
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[15px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* 3 Quiet Editorial Underline Tabs (Stripe Press / Sefaria style — zero chunky pills) */}
              <div className="mt-5 flex flex-wrap items-center gap-6 border-b border-[var(--border-hairline)]">
                {(
                  [
                    { id: "overview", ka: "მიმოხილვა", en: "Overview" },
                    {
                      id: "quotes",
                      ka: `ციტატები და წყაროები`,
                      en: `Quotes & Sources`,
                      count: node.citations.length,
                    },
                    {
                      id: "connections",
                      ka: `კავშირები`,
                      en: `Connections`,
                      count: totalConnections,
                    },
                  ] as ReadonlyArray<{ id: SheetTab; ka: string; en: string; count?: number }>
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative -mb-px cursor-pointer border-b-2 pb-2.5 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[var(--accent)] text-[var(--text-primary)]"
                          : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                      }`}
                    >
                      {lang === "ka" ? tab.ka : tab.en}
                      {typeof tab.count === "number" && (
                        <span className="ml-1.5 font-mono-num text-[11px] text-[var(--text-muted)]">
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Spacious Scrollable Reading Body — Unfenced Editorial Rhythm (max-w-[65ch]) */}
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 sm:px-9 sm:py-7">
              {/* TAB 1: OVERVIEW (Calm, breathable editorial reading flow — zero nested box clutter) */}
              {activeTab === "overview" && (
                <div className="space-y-7">
                  {/* Artwork + Lead Story */}
                  <div className={artwork ? "grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-start" : ""}>
                    {artwork && (
                      <figure className="sm:col-span-5">
                        <div className="relative overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                          <img
                            src={artwork.src}
                            alt={lang === "ka" ? artwork.titleKa : artwork.titleEn}
                            style={{ objectPosition: artwork.objectPosition ?? "center 25%" }}
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </div>
                        <figcaption className="mt-2 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                          {lang === "ka" ? artwork.titleKa : artwork.titleEn}
                        </figcaption>
                      </figure>
                    )}

                    {nodeStory && (
                      <div className={artwork ? "sm:col-span-7" : "max-w-[65ch]"}>
                        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          {lang === "ka" ? "ვინ იყო / რა ამბავია" : "THE STORY"}
                        </div>
                        <p className="mt-2.5 text-[15.5px] leading-[1.85] text-[var(--text-primary)]">
                          {nodeStory.whoStory}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Typographic Pull-Quote Sculpture (Unfenced — Aeon / Stripe Press style) */}
                  {node.original && (
                    <blockquote className="border-y border-[var(--border-hairline)] py-6">
                      <p className="font-serif-ed max-w-[38ch] text-[22px] leading-[1.52] italic text-[var(--text-primary)] sm:text-[25px]">
                        „{node.original}“
                      </p>
                      {nodeStory?.termExplained && (
                        <p className="mt-3 max-w-[65ch] text-[14px] leading-[1.78] text-[var(--text-secondary)]">
                          {nodeStory.termExplained}
                        </p>
                      )}
                    </blockquote>
                  )}

                  {/* Clean 2-Column Editorial Takeaways (Hairline-separated, zero boxes) */}
                  {nodeStory && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="border-t border-[var(--border-hairline)] pt-4">
                        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          {lang === "ka" ? "მთავარი იდეა" : "CORE IDEA"}
                        </div>
                        <p className="mt-2 text-[14.5px] leading-[1.8] text-[var(--text-primary)]">
                          {nodeStory.bigIdea}
                        </p>
                      </div>

                      <div className="border-t border-[var(--border-hairline)] pt-4">
                        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          {lang === "ka" ? "რატომ გეხება დღეს" : "WHY IT MATTERS TODAY"}
                        </div>
                        <p className="mt-2 text-[14.5px] leading-[1.8] text-[var(--text-secondary)]">
                          {nodeStory.whyToday}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Quiet Editorial Footnote / Memorable Fact */}
                  {nodeStory?.funFact && (
                    <div className="border-l-2 border-[var(--accent)] pl-4">
                      <div className="font-mono-num text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                        {lang === "ka" ? "საინტერესო დეტალი" : "NOTABLE DETAIL"}
                      </div>
                      <p className="mt-1.5 max-w-[65ch] text-[14px] leading-[1.78] text-[var(--text-secondary)]">
                        {nodeStory.funFact}
                      </p>
                    </div>
                  )}

                  {/* Direct Full Bible Jump when applicable */}
                  {node.osisRef && (
                    <button
                      type="button"
                      onClick={() => {
                        stopSpeech();
                        closeDrawer();
                        setLens("reading");
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-left transition hover:opacity-90"
                    >
                      <div>
                        <div className="font-mono-num text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                          {lang === "ka" ? "სრული 77-წიგნიანი ბიბლიის მკითხველი" : "FULL 77-BOOK BIBLE READER"}
                        </div>
                        <div className="mt-0.5 text-[13.5px] font-medium text-[var(--text-primary)]">
                          {lang === "ka"
                            ? "გახსენი სრული თავი, კომენტარები და პარალელები"
                            : "Open full chapter, commentaries & cross-references"}
                        </div>
                      </div>
                      <span className="font-mono-num text-sm text-[var(--accent)]">→</span>
                    </button>
                  )}
                </div>
              )}

              {/* TAB 2: QUOTES, CONCEPTS & PRIMARY SOURCES */}
              {activeTab === "quotes" && (
                <div className="space-y-5">
                  {(node.original || nodeStory?.termExplained) && (
                    <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--bg-canvas)] p-5">
                      <div className="font-mono-num text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                        {lang === "ka" ? "ცნობილი სიტყვა და მისი ახსნა" : "KEY TERM & EXPLANATION"}
                      </div>
                      {node.original && (
                        <div className="font-serif-ed mt-2 text-[20px] leading-relaxed italic text-[var(--accent-bright)]">
                          „{node.original}“
                        </div>
                      )}
                      {nodeStory?.termExplained && (
                        <p className="mt-2.5 text-[14.5px] leading-[1.78] text-[var(--text-primary)]">
                          {nodeStory.termExplained}
                        </p>
                      )}
                    </div>
                  )}

                  {relatedConcepts.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {lang === "ka" ? "დაკავშირებული დიდი ცნებები" : "RELATED CORE CONCEPTS"}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedConcepts.map((c) => {
                          const expanded = openConceptId === c.id;
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => setOpenConceptId(expanded ? null : c.id)}
                              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-[12px] font-medium transition ${
                                expanded
                                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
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
                          <div className="rounded-xl border border-[var(--border-hairline)] border-l-2 border-l-[var(--accent)] bg-[var(--bg-canvas)] p-4">
                            <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                              {c[lang].title}
                            </div>
                            <ul className="mt-2.5 space-y-2 text-[13.5px] leading-[1.7] text-[var(--text-secondary)]">
                              {c[lang].stages.map((st, i) => (
                                <li key={i}>
                                  <span className="font-mono-num text-[11px] font-semibold text-[var(--accent)]">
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

                  {node.citations.length > 0 && (
                    <div className="space-y-2">
                      <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {lang === "ka" ? "პირველწყაროები და არქივები" : "PRIMARY SOURCES & ARCHIVES"}
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {node.citations.map((cit, idx) => (
                          <a
                            key={idx}
                            href={cit.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[13px] text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                          >
                            <span className="truncate font-medium text-[var(--text-primary)]">
                              {cit.label}
                            </span>
                            <span className="shrink-0 font-mono-num text-[10.5px] text-[var(--accent)]">
                              {cit.archive} ↗
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: CONNECTIONS (Clean 2-column influence graph) */}
              {activeTab === "connections" && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <div className="mb-2.5 font-mono-num text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      {lang === "ka" ? "საიდან მოდის (ფესვები)" : "ROOTS & INFLUENCES"} ({connections.incoming.length})
                    </div>
                    {connections.incoming.length === 0 ? (
                      <p className="text-[13px] text-[var(--text-muted)]">
                        {lang === "ka" ? "შემომავალი კავშირი არ არის." : "No incoming connections."}
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {connections.incoming.map((e) => {
                          const src = NODE_BY_ID[e.source];
                          if (!src) return null;
                          return (
                            <div
                              key={e.id}
                              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => selectNode(src.id)}
                                  className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 text-left text-[13.5px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                                >
                                  <span
                                    className="h-2 w-2 shrink-0 rounded-full"
                                    style={{ background: eraColors[src.era] }}
                                  />
                                  <span className="truncate">{src[lang].shortName}</span>
                                  <span className="font-mono-num text-[10.5px] font-normal text-[var(--text-muted)]">
                                    {src.year}
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => selectLink(e.id)}
                                  className="shrink-0 cursor-pointer rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-num text-[10px] text-[var(--accent)] hover:border-[var(--accent-border)]"
                                >
                                  {lang === "ka" ? "ვრცლად →" : "Dossier →"}
                                </button>
                              </div>
                              <p className="mt-1.5 text-[13px] leading-[1.65] text-[var(--text-secondary)]">
                                {e[lang]}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="mb-2.5 font-mono-num text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      {lang === "ka" ? "ვისზე მოახდინა გავლენა" : "WHO THEY INFLUENCED"} ({connections.outgoing.length})
                    </div>
                    {connections.outgoing.length === 0 ? (
                      <p className="text-[13px] text-[var(--text-muted)]">
                        {lang === "ka" ? "გამავალი კავშირი არ არის." : "No outgoing connections."}
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {connections.outgoing.map((e) => {
                          const tgt = NODE_BY_ID[e.target];
                          if (!tgt) return null;
                          return (
                            <div
                              key={e.id}
                              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => selectNode(tgt.id)}
                                  className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 text-left text-[13.5px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                                >
                                  <span
                                    className="h-2 w-2 shrink-0 rounded-full"
                                    style={{ background: eraColors[tgt.era] }}
                                  />
                                  <span className="truncate">{tgt[lang].shortName}</span>
                                  <span className="font-mono-num text-[10.5px] font-normal text-[var(--text-muted)]">
                                    {tgt.year}
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => selectLink(e.id)}
                                  className="shrink-0 cursor-pointer rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-num text-[10px] text-[var(--accent)] hover:border-[var(--accent-border)]"
                                >
                                  {lang === "ka" ? "ვრცლად →" : "Dossier →"}
                                </button>
                              </div>
                              <p className="mt-1.5 text-[13px] leading-[1.65] text-[var(--text-secondary)]">
                                {e[lang]}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Quiet Bottom Action Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3 sm:px-7">
              <div className="flex flex-wrap items-center gap-1.5">
                {node.readingAnchor && (
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      closeDrawer();
                      openReadingPassage(node.readingAnchor!);
                    }}
                    className="btn-primary h-[30px] px-3 text-[11.5px]"
                  >
                    {t.drawer.openReading}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setBookmarked(toggleNotebookBookmark(node.id))}
                  className="btn-outline h-[30px] px-2.5 font-mono-num text-[11px]"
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
                  className="btn-outline h-[30px] px-2.5 font-mono-num text-[11px]"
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
                  className="btn-outline h-[30px] px-2.5 font-mono-num text-[11px]"
                >
                  {lang === "ka" ? "PNG ბარათი ↓" : "PNG Card ↓"}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleKnockout(node.id)}
                  className={`btn-outline h-[30px] px-2.5 text-[11px] ${
                    isKnocked
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                      : ""
                  }`}
                >
                  {isKnocked ? t.drawer.restoreThis : t.drawer.knockoutThis}
                </button>
              </div>
            </div>
          </>
        )}

        {/* CONNECTION / EDGE DOSSIER SHEET */}
        {!node && link && (() => {
          const srcNode = NODE_BY_ID[link.source];
          const tgtNode = NODE_BY_ID[link.target];
          const dossier = srcNode && tgtNode ? resolveEdgeDossier(link, srcNode, tgtNode) : null;

          return (
            <>
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-num text-[10.5px] font-medium text-[var(--accent)]">
                    {t.arcFilters[link.type]}
                  </span>
                  <h2 className="font-display text-[20px] font-semibold text-[var(--text-primary)]">
                    {t.drawer.connectionTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label={lang === "ka" ? "დახურვა" : "Close"}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[15px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                >
                  ×
                </button>
              </div>

              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-7">
                {dossier && (
                  <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--bg-canvas)] px-4 py-3">
                    <div className="font-serif-ed text-[16px] font-medium text-[var(--accent-bright)]">
                      {dossier.bridgeTerm}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {dossier.ideas[lang].map((idea, idx) => (
                        <span
                          key={idx}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11.5px] text-[var(--text-secondary)]"
                        >
                          {idea}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[srcNode, tgtNode].map((endNode, idx) =>
                    endNode ? (
                      <button
                        key={endNode.id}
                        type="button"
                        onClick={() => selectNode(endNode.id)}
                        className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-left transition hover:border-[var(--accent-border)]"
                      >
                        <div className="min-w-0">
                          <div className="font-mono-num text-[10px] text-[var(--text-muted)]">
                            {idx === 0 ? t.toolbar.from.toUpperCase() : t.toolbar.to.toUpperCase()} ·{" "}
                            {endNode.year}
                          </div>
                          <div className="truncate text-[15px] font-semibold text-[var(--text-primary)]">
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
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { q: dossier.sourceQuote, era: srcNode?.era },
                      { q: dossier.targetQuote, era: tgtNode?.era },
                    ].map(({ q, era }, idx) => (
                      <blockquote
                        key={idx}
                        className="rounded-xl border border-[var(--border-hairline)] border-l-2 bg-[var(--bg-canvas)] p-4"
                        style={{ borderLeftColor: era ? eraColors[era] : "var(--accent)" }}
                      >
                        <div className="font-mono-num text-[10.5px] font-medium text-[var(--text-muted)]">
                          {q.ref}
                        </div>
                        {q.original && (
                          <div className="font-serif-ed mt-1.5 text-[13.5px] italic text-[var(--accent-bright)]">
                            {q.original}
                          </div>
                        )}
                        <p className="mt-2 text-[13.5px] leading-[1.7] text-[var(--text-primary)]">
                          {q[lang]}
                        </p>
                      </blockquote>
                    ))}
                  </div>
                )}

                <p className="text-[14.5px] leading-[1.8] text-[var(--text-primary)]">
                  {dossier ? dossier.analysis[lang] : link[lang]}
                </p>

                {dossier && (
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {dossier.textualWitness[lang]}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3 sm:px-7">
                <div className="font-mono-num text-[11px] text-[var(--text-muted)]">
                  {lang === "ka" ? "კავშირის ძალა:" : "Weight:"}{" "}
                  {"●".repeat(link.strength)}
                  {"○".repeat(3 - link.strength)}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    runShortestPath(link.source, link.target);
                  }}
                  className="btn-primary h-[30px] px-3 text-[11.5px]"
                >
                  {lang === "ka" ? "მონიშნე რუკაზე →" : "Trace on Map →"}
                </button>
              </div>
            </>
          );
        })()}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
