"use client";

import React, { useEffect, useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { UI_STRINGS } from "@/data/ui-strings";
import { resolveEdgeDossier } from "@/domain/edgeDossier";
import { normalizeOsisRef } from "@/domain/versification";
import { readNotebookEntries, toggleNotebookBookmark } from "@/components/layout/NotebookModal";
import { useAtlas } from "@/state/AtlasContext";

type DepthTab = "essence" | "connections" | "sources";
type DualLensTab = "tradition" | "secular";

const LANDMARK_PINS = [
  { label: "Rome", x: 26, y: 38 },
  { label: "Athens", x: 46, y: 50 },
  { label: "Constantinople", x: 56, y: 39 },
  { label: "Jerusalem", x: 66, y: 69 },
  { label: "Gelati", x: 78, y: 33 },
  { label: "Alexandria", x: 54, y: 74 },
];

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
  } = useAtlas();

  const t = UI_STRINGS[lang];
  const [depth, setDepth] = useState<DepthTab>("essence");
  const [dualLens, setDualLens] = useState<DualLensTab>("tradition");
  const [copiedMode, setCopiedMode] = useState<"link" | "embed" | null>(null);
  const [bookmarked, setBookmarked] = useState<boolean>(false);
  const [openConceptId, setOpenConceptId] = useState<string | null>(null);

  useEffect(() => {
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

  const depthText = node
    ? depth === "essence"
      ? node[lang].essence
      : depth === "connections"
        ? node[lang].connections
        : node[lang].sources
    : "";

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
        <div key={node.id} className="anim-drawer-reveal flex h-full min-h-0 flex-col overflow-y-auto px-5 py-4">
          {/* Header Row */}
          <div className="mb-3 flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 font-mono-num text-[11px] font-semibold"
                style={{ color: eraColors[node.era] }}
              >
                <span
                  className="is-dot h-2 w-2"
                  style={{ background: eraColors[node.era] }}
                />
                {t.eras[node.era]}
              </span>
              <span className="text-[var(--text-muted)]">
                {lang === "ka" ? "ატლასი ›" : "Atlas ›"}
              </span>
              <span className="text-[var(--border-hover)]">·</span>
              <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                {node.osisRef
                  ? canon === 77
                    ? normalizeOsisRef(node.osisRef, 77).lxxRef
                    : normalizeOsisRef(node.osisRef, 66).mtRef
                  : node.code}{" "}
                · {node.year}
              </span>
              {node.isDeuterocanonical && (
                <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono-num text-[10px] font-medium text-[var(--accent-bright)]">
                  {t.drawer.deuterocanonBadge}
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

          {/* Title & Subtitle */}
          <div className="mb-3.5 shrink-0">
            <h2 className="font-display text-[26px] leading-[1.15] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {node[lang].name}
            </h2>
            <p className="mt-1 text-[12.5px] leading-snug text-[var(--text-secondary)]">
              {node[lang].subtitle}
            </p>

            {/* Inline Clickable Core Idea Explainers */}
            {relatedConcepts.length > 0 && (
              <div className="mt-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-num mr-1 text-[10px] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "იდეები:" : "IDEAS:"}
                  </span>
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
                    <div className="anim-drawer-reveal mt-2.5 border border-[var(--border-hairline)] border-l-2 border-l-[var(--accent)] bg-[var(--bg-canvas)] p-3">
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

          {/* Engraved Mediterranean–Caucasus Geo Mini-Map (shrink-0 prevents 0px collapse!) */}
          <div className="mb-4 shrink-0 overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <div className="relative h-[88px] w-full">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                {/* Engraved coordinate grid */}
                <g stroke="var(--ring-guide)" strokeWidth="0.4">
                  <line x1="20" y1="0" x2="20" y2="100" />
                  <line x1="40" y1="0" x2="40" y2="100" />
                  <line x1="60" y1="0" x2="60" y2="100" />
                  <line x1="80" y1="0" x2="80" y2="100" />
                  <line x1="0" y1="33" x2="100" y2="33" />
                  <line x1="0" y1="66" x2="100" y2="66" />
                </g>
                {/* Stylized Mediterranean, Black Sea & Caucasus silhouette */}
                <path
                  d="M 0 16 L 14 22 L 24 34 L 31 44 L 37 37 L 45 48 L 53 45 L 55 37 L 64 36 L 74 30 L 86 35 L 100 32 L 100 0 L 0 0 Z"
                  fill="var(--bg-subtle)"
                  stroke="var(--border-hairline)"
                  strokeWidth="0.55"
                />
                <path
                  d="M 55 43 L 66 44 L 74 52 L 69 68 L 65 77 L 54 78 L 42 74 L 28 73 L 16 70 L 0 74 L 0 100 L 100 100 L 100 42 L 82 40 L 72 41 Z"
                  fill="var(--bg-subtle)"
                  stroke="var(--border-hairline)"
                  strokeWidth="0.55"
                />
                {/* Reference cultural centers */}
                {LANDMARK_PINS.map((pin) => (
                  <circle
                    key={pin.label}
                    cx={pin.x}
                    cy={pin.y}
                    r="1.15"
                    fill="var(--text-muted)"
                    opacity="0.55"
                  />
                ))}
                {/* Active node location */}
                <circle
                  cx={node.geo.mx}
                  cy={node.geo.my}
                  r="5.5"
                  fill="none"
                  stroke={eraColors[node.era]}
                  strokeWidth="0.9"
                  opacity="0.55"
                />
                <circle cx={node.geo.mx} cy={node.geo.my} r="2.4" fill={eraColors[node.era]} />
              </svg>
              <div className="pointer-events-none absolute right-2.5 bottom-2 left-2.5 flex items-center justify-between gap-2 text-[10.5px]">
                <span className="truncate rounded bg-[var(--bg-glass)] px-1.5 py-0.5 font-medium text-[var(--text-primary)] backdrop-blur-sm">
                  {node.geo[lang]}
                </span>
                <span className="shrink-0 rounded bg-[var(--bg-glass)] px-1.5 py-0.5 font-mono-num text-[var(--text-muted)] backdrop-blur-sm">
                  {node.geo.coords}
                </span>
              </div>
            </div>
          </div>

          {/* Refined Segmented 3-Level Depth Switcher */}
          <div className="mb-3.5 grid shrink-0 grid-cols-3 gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-0.5">
            {(
              [
                ["essence", t.drawer.depth30],
                ["connections", t.drawer.depth3m],
                ["sources", t.drawer.depthSource],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setDepth(key)}
                className={[
                  "cursor-pointer rounded-[5px] px-2 py-1.5 text-[11.5px] font-medium transition",
                  depth === key
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(20,19,17,0.10)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Main Depth Content */}
          <div className="mb-4 shrink-0 text-[13.5px] leading-[1.65] text-[var(--text-primary)]">
            <p>{depthText}</p>
            {node.original && (
              <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  {t.drawer.originalTerm}
                </div>
                <div className="font-serif-ed mt-0.5 text-[13.5px] text-[var(--accent-bright)]">
                  {node.original}
                </div>
              </div>
            )}
          </div>

          {/* Dual Lens: Ecclesial Tradition vs Historical-Philosophical */}
          <div className="mb-4 shrink-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <div className="mb-2 flex gap-1.5 border-b border-[var(--border-hairline)] pb-2">
              <button
                type="button"
                onClick={() => setDualLens("tradition")}
                className={[
                  "rounded-md px-2.5 py-1 text-[11.5px] font-medium transition",
                  dualLens === "tradition"
                    ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]",
                ].join(" ")}
              >
                {t.drawer.lensTradition}
              </button>
              <button
                type="button"
                onClick={() => setDualLens("secular")}
                className={[
                  "rounded-md px-2.5 py-1 text-[11.5px] font-medium transition",
                  dualLens === "secular"
                    ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]",
                ].join(" ")}
              >
                {t.drawer.lensSecular}
              </button>
            </div>
            <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {dualLens === "tradition" ? node[lang].tradition : node[lang].secular}
            </p>
          </div>

          {/* Library Desk: On Their Desk / Shaped & Influenced — with direct Deep Connection Analysis */}
          {(connections.incoming.length > 0 || connections.outgoing.length > 0) && (
            <div className="mb-4 shrink-0 space-y-3.5">
              {connections.incoming.length > 0 && (
                <div>
                  <div className="mb-2 font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    {t.drawer.deskRead} ({connections.incoming.length})
                  </div>
                  <div className="space-y-1.5">
                    {connections.incoming.map((e) => {
                      const src = NODE_BY_ID[e.source];
                      if (!src) return null;
                      return (
                        <div
                          key={e.id}
                          className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5 transition hover:border-[var(--border-hover)]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => selectNode(src.id)}
                              className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 text-left text-[12px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent-bright)]"
                            >
                              <span
                                className="is-dot h-2 w-2 shrink-0"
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
                                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)] hover:bg-[var(--accent)] hover:text-[var(--chrome-active-ink)]"
                                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                              ].join(" ")}
                            >
                              {lang === "ka" ? "ანალიზი →" : "Analysis →"}
                            </button>
                          </div>
                          <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-[var(--text-secondary)]">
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
                  <div className="mb-2 font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    {t.drawer.deskInfluenced} ({connections.outgoing.length})
                  </div>
                  <div className="space-y-1.5">
                    {connections.outgoing.map((e) => {
                      const tgt = NODE_BY_ID[e.target];
                      if (!tgt) return null;
                      return (
                        <div
                          key={e.id}
                          className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5 transition hover:border-[var(--border-hover)]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => selectNode(tgt.id)}
                              className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 text-left text-[12px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent-bright)]"
                            >
                              <span
                                className="is-dot h-2 w-2 shrink-0"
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
                                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)] hover:bg-[var(--accent)] hover:text-[var(--chrome-active-ink)]"
                                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                              ].join(" ")}
                            >
                              {lang === "ka" ? "ანალიზი →" : "Analysis →"}
                            </button>
                          </div>
                          <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-[var(--text-secondary)]">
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

          {/* Verifiable External Primary Source Citations */}
          {node.citations.length > 0 && (
            <div className="mb-4 shrink-0">
              <div className="mb-1.5 font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                {t.drawer.citationsTitle}
              </div>
              <div className="flex flex-col gap-1.5">
                {node.citations.map((cit, idx) => (
                  <a
                    key={idx}
                    href={cit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-[12px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    <span className="truncate font-medium text-[var(--text-primary)]">
                      {cit.label}
                    </span>
                    <span className="shrink-0 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                      {cit.archive} ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="mt-auto flex shrink-0 flex-col gap-2 border-t border-[var(--border-hairline)] pt-3">
            <div className="flex flex-wrap gap-2">
              {node.readingAnchor && (
                <button
                  type="button"
                  onClick={() => openReadingPassage(node.readingAnchor!)}
                  className="flex-1 rounded-lg bg-[var(--chrome-active-bg)] px-3 py-2 text-[12px] font-medium text-[var(--chrome-active-ink)] transition hover:opacity-90"
                >
                  {t.drawer.openReading}
                </button>
              )}
              <button
                type="button"
                onClick={() => toggleKnockout(node.id)}
                className={[
                  "flex-1 rounded-lg border px-3 py-2 text-[12px] font-medium transition",
                  isKnocked
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                    : "border-[var(--border-hairline)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--danger)] hover:text-[var(--danger)]",
                ].join(" ")}
              >
                {isKnocked ? t.drawer.restoreThis : t.drawer.knockoutThis}
              </button>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setBookmarked(toggleNotebookBookmark(node.id))}
                className={[
                  "flex-1 cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono-num text-[11px] transition",
                  bookmarked
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] font-medium text-[var(--accent-bright)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {bookmarked
                  ? lang === "ka"
                    ? "რვეულშია ✓"
                    : "Saved ✓"
                  : lang === "ka"
                    ? "რვეულში შენახვა"
                    : "Save to Notebook"}
              </button>
              <button
                type="button"
                onClick={() => handleCopyShare("link")}
                className="flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 font-mono-num text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                {copiedMode === "link"
                  ? lang === "ka"
                    ? "ბმული დაკოპირდა"
                    : "Link Copied"
                  : lang === "ka"
                    ? "გაზიარების ბმული"
                    : "Copy Deep Link"}
              </button>
              <button
                type="button"
                onClick={() => handleCopyShare("embed")}
                className="flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 font-mono-num text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                {copiedMode === "embed"
                  ? lang === "ka"
                    ? "Embed დაკოპირდა"
                    : "Embed Copied"
                  : lang === "ka"
                    ? "Embed ვიჯეტი <>"
                    : "Copy Embed <>"}
              </button>
            </div>
          </div>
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

            {/* Bridge Term & Shared Ideas */}
            {dossier && (
              <div className="mb-3.5 shrink-0">
                <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                  <div className="font-mono-num text-[9.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "დამაკავშირებელი ტერმინი / ხიდი" : "Conceptual Bridge Term"}
                  </div>
                  <div className="font-serif-ed mt-0.5 text-[13.5px] font-medium text-[var(--accent-bright)]">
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

            {/* Source -> Target Endpoint Cards */}
            <div className="mb-4 flex shrink-0 flex-col gap-2">
              {[srcNode, tgtNode].map((endNode, idx) =>
                endNode ? (
                  <button
                    key={endNode.id}
                    type="button"
                    onClick={() => selectNode(endNode.id)}
                    className="flex cursor-pointer items-center justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-left transition hover:border-[var(--border-hover)]"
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
                      className="is-dot h-2.5 w-2.5 shrink-0"
                      style={{ background: eraColors[endNode.era] }}
                    />
                  </button>
                ) : null
              )}
            </div>

            {/* Side-by-Side Primary Texts & Quotes */}
            {dossier && (
              <div className="mb-4 shrink-0 space-y-2.5">
                <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  {lang === "ka" ? "პირველწყაროები და ციტატები" : "Primary Texts & Quotes"}
                </div>

                {[
                  { q: dossier.sourceQuote, era: srcNode?.era },
                  { q: dossier.targetQuote, era: tgtNode?.era },
                ].map(({ q, era }, idx) => (
                  <blockquote
                    key={idx}
                    className="rounded-[8px] border border-[var(--border-hairline)] border-l-2 bg-[var(--bg-canvas)] p-3"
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

            {/* Deep Analytical Commentary */}
            <div className="mb-4 shrink-0">
              <div className="mb-1.5 font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                {lang === "ka" ? "ღრმა ანალიზი და ტრანსფორმაცია" : "Analytical Commentary"}
              </div>
              <p className="text-[13.5px] leading-[1.7] text-[var(--text-primary)]">
                {dossier ? dossier.analysis[lang] : link[lang]}
              </p>
            </div>

            {/* Textual Witness & Footer Actions */}
            {dossier && (
              <div className="mb-4 shrink-0 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5">
                <div className="font-mono-num text-[9.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  {lang === "ka" ? "ტექსტობრივი მოწმობა" : "Textual Witness"}
                </div>
                <p className="mt-1 text-[11.5px] leading-snug text-[var(--text-secondary)]">
                  {dossier.textualWitness[lang]}
                </p>
              </div>
            )}

            <div className="mt-auto flex shrink-0 items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
              <div className="font-mono-num text-[11px] text-[var(--text-muted)]">
                {lang === "ka" ? "სიმძლავრე:" : "Weight:"}{" "}
                {"●".repeat(link.strength)}
                {"○".repeat(3 - link.strength)}
              </div>
              <button
                type="button"
                onClick={() => runShortestPath(link.source, link.target)}
                className="cursor-pointer rounded-[6px] border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--chrome-active-ink)] hover:opacity-90"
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
