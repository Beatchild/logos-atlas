"use client";

import React, { useMemo, useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { UI_STRINGS } from "@/data/ui-strings";
import { normalizeOsisRef } from "@/domain/versification";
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
    closeDrawer,
    toggleKnockout,
    openReadingPassage,
  } = useAtlas();

  const t = UI_STRINGS[lang];
  const [depth, setDepth] = useState<DepthTab>("essence");
  const [dualLens, setDualLens] = useState<DualLensTab>("tradition");
  const [copiedMode, setCopiedMode] = useState<"link" | "embed" | null>(null);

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
        <div className="flex h-full min-h-0 flex-col overflow-y-auto px-5 py-4">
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
          </div>

          {/* Engraved Mediterranean–Caucasus Geo Mini-Map (shrink-0 prevents 0px collapse!) */}
          <div className="mb-4 shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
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

          {/* Library Desk: On Their Desk / Shaped & Influenced */}
          {(connections.incoming.length > 0 || connections.outgoing.length > 0) && (
            <div className="mb-4 shrink-0 space-y-3">
              {connections.incoming.length > 0 && (
                <div>
                  <div className="mb-1.5 font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    {t.drawer.deskRead} ({connections.incoming.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {connections.incoming.map((e) => {
                      const src = NODE_BY_ID[e.source];
                      if (!src) return null;
                      return (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => selectNode(src.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11.5px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: eraColors[src.era] }}
                          />
                          {src[lang].shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {connections.outgoing.length > 0 && (
                <div>
                  <div className="mb-1.5 font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    {t.drawer.deskInfluenced} ({connections.outgoing.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {connections.outgoing.map((e) => {
                      const tgt = NODE_BY_ID[e.target];
                      if (!tgt) return null;
                      return (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => selectNode(tgt.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11.5px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: eraColors[tgt.era] }}
                          />
                          {tgt[lang].shortName}
                        </button>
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

      {/* Edge / Chord Connection Inspector */}
      {!node && link && (
        <div className="flex h-full min-h-0 flex-col overflow-y-auto px-5 py-4">
          <div className="mb-3 flex shrink-0 items-center justify-between">
            <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-num text-[10.5px] text-[var(--accent-bright)]">
              {t.arcFilters[link.type]}
            </span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label={lang === "ka" ? "დახურვა" : "Close"}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              ×
            </button>
          </div>

          <h2 className="font-display mb-3 shrink-0 text-[22px] font-semibold text-[var(--text-primary)]">
            {t.drawer.connectionTitle}
          </h2>

          <div className="mb-4 flex shrink-0 flex-col gap-2">
            {[NODE_BY_ID[link.source], NODE_BY_ID[link.target]].map((endNode, idx) =>
              endNode ? (
                <button
                  key={endNode.id}
                  type="button"
                  onClick={() => selectNode(endNode.id)}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-left transition hover:border-[var(--border-hover)]"
                >
                  <div className="min-w-0">
                    <div className="font-mono-num text-[10px] text-[var(--text-muted)]">
                      {idx === 0 ? t.toolbar.from.toUpperCase() : t.toolbar.to.toUpperCase()} ·{" "}
                      {endNode.year}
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

          <p className="shrink-0 text-[14px] leading-[1.7] text-[var(--text-primary)]">
            {link[lang]}
          </p>

          <div className="mt-4 shrink-0 font-mono-num text-[11px] text-[var(--text-muted)]">
            {lang === "ka" ? "კავშირის სიმძლავრე:" : "Structural Weight:"}{" "}
            {"●".repeat(link.strength)}
            {"○".repeat(3 - link.strength)}
          </div>
        </div>
      )}
    </aside>
  );
}
