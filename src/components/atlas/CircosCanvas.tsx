"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { computeCircosLayout, describeArc, polarToXY } from "@/domain/circosLayout";
import { ERA_ORDER, type AtlasEdge, type EraId } from "@/domain/types";
import { UI_STRINGS } from "@/data/ui-strings";
import { NODE_BY_ID } from "@/data/knowledge";
import { useStageZoomPan } from "@/hooks/useStageZoomPan";
import { useAtlas } from "@/state/AtlasContext";

interface CircosCanvasProps {
  svgRef: React.RefObject<SVGSVGElement | null>;
}

const VB_W = 1120;
const VB_H = 760;
const CX = 560;
const CY = 380;
const R_NODE = 232;
const R_ERA = 248;
const R_TICK_IN = 255;
const R_TICK_OUT = 261;
const R_ELBOW = 276;

function isEdgeInPath(edge: AtlasEdge, path: string[] | null): boolean {
  if (!path || path.length < 2) return false;
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if ((edge.source === a && edge.target === b) || (edge.source === b && edge.target === a)) {
      return true;
    }
  }
  return false;
}

function quadPoint(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number
): { x: number; y: number } {
  const mt = 1 - t;
  return {
    x: mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
    y: mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
  };
}

export function CircosCanvas({ svgRef }: CircosCanvasProps) {
  const {
    lang,
    canon,
    theme,
    visibleNodes,
    visibleEdges,
    pageRanks,
    eraColors,
    eraFilter,
    lifeTheme,
    timeCutoff,
    selectedNodeId,
    selectedLinkId,
    knockedOutId,
    shortestPath,
    guideOpen,
    selectNode,
    selectLink,
    toggleEraFilter,
    isNodeInLifeTheme,
  } = useAtlas();

  const t = UI_STRINGS[lang];
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [hoveredEdgeId, setHoveredEdgeId] = useState<string | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { view, isDefault, zoomIn, zoomOut, resetView, handlers } = useStageZoomPan();

  const focusNodeId = hoveredNodeId ?? selectedNodeId;

  const connectedToFocus = useMemo(() => {
    const set = new Set<string>();
    if (!focusNodeId) return set;
    set.add(focusNodeId);
    for (const e of visibleEdges) {
      if (e.source === focusNodeId) set.add(e.target);
      if (e.target === focusNodeId) set.add(e.source);
    }
    return set;
  }, [focusNodeId, visibleEdges]);

  const priorityIds = useMemo(() => {
    const set = new Set<string>();
    if (selectedNodeId) set.add(selectedNodeId);
    if (hoveredNodeId) set.add(hoveredNodeId);
    if (knockedOutId) set.add(knockedOutId);
    if (shortestPath) shortestPath.forEach((id) => set.add(id));
    if (selectedLinkId) {
      const edge = visibleEdges.find((e) => e.id === selectedLinkId);
      if (edge) {
        set.add(edge.source);
        set.add(edge.target);
      }
    }
    if (eraFilter) {
      for (const n of visibleNodes) {
        if (n.era === eraFilter) set.add(n.id);
      }
    }
    if (lifeTheme !== "all") {
      for (const n of visibleNodes) {
        if (isNodeInLifeTheme(n.id)) set.add(n.id);
      }
    }
    return set;
  }, [
    selectedNodeId,
    hoveredNodeId,
    knockedOutId,
    shortestPath,
    selectedLinkId,
    visibleEdges,
    eraFilter,
    lifeTheme,
    visibleNodes,
    isNodeInLifeTheme,
  ]);

  const layout = useMemo(
    () =>
      computeCircosLayout(visibleNodes, {
        cx: CX,
        cy: CY,
        rNode: R_NODE,
        rEra: R_ERA,
        rElbow: R_ELBOW,
        maxPerSide: 12,
        priorityIds,
        pageRanks,
      }),
    [visibleNodes, priorityIds, pageRanks]
  );

  // Subtle 77-book (or 66-book) micro-tick dial around outer perimeter
  const dialTicks = useMemo(() => {
    const count = canon;
    const arr: Array<{ x1: number; y1: number; x2: number; y2: number; major: boolean }> = [];
    for (let i = 0; i < count; i++) {
      const deg = (i / count) * 360;
      const major = i % 10 === 0;
      const p1 = polarToXY(CX, CY, R_TICK_IN, deg);
      const p2 = polarToXY(CX, CY, major ? R_TICK_OUT + 3 : R_TICK_OUT, deg);
      arr.push({ x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, major });
    }
    return arr;
  }, [canon]);

  // Compute chord Bezier curves & active state
  const chordData = useMemo(() => {
    const hasFilter = Boolean(
      focusNodeId || selectedLinkId || shortestPath || eraFilter || lifeTheme !== "all"
    );

    return visibleEdges
      .map((edge) => {
        const p1 = layout.nodePositions[edge.source];
        const p2 = layout.nodePositions[edge.target];
        if (!p1 || !p2) return null;

        // Pull control point slightly based on angular distance for Visual Cinnamon sculpted bundling
        let dAng = Math.abs(p1.angle - p2.angle);
        if (dAng > 180) dAng = 360 - dAng;
        const pull = 0.12 + (1 - dAng / 180) * 0.24;
        const midX = (p1.x + p2.x) * 0.5;
        const midY = (p1.y + p2.y) * 0.5;
        const ctrlX = CX + (midX - CX) * pull;
        const ctrlY = CY + (midY - CY) * pull;

        const d = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;

        const inTime = p1.node.yearNum <= timeCutoff && p2.node.yearNum <= timeCutoff;
        const isKnocked =
          Boolean(knockedOutId) &&
          (edge.source === knockedOutId || edge.target === knockedOutId);
        const onPath = isEdgeInPath(edge, shortestPath);
        const isSelected = edge.id === selectedLinkId || edge.id === hoveredEdgeId;
        const touchesFocus =
          Boolean(focusNodeId) && (edge.source === focusNodeId || edge.target === focusNodeId);
        const matchesEra =
          !eraFilter || p1.node.era === eraFilter || p2.node.era === eraFilter;
        const matchesTheme =
          lifeTheme === "all" || (isNodeInLifeTheme(edge.source) && isNodeInLifeTheme(edge.target));

        let opacity = 0.22;
        let width = edge.strength === 3 ? 1.55 : edge.strength === 2 ? 1.15 : 0.8;
        let active = false;

        if (!inTime) {
          opacity = 0.04;
        } else if (isKnocked) {
          opacity = 0.06;
        } else if (onPath) {
          opacity = 0.96;
          width = 3.1;
          active = true;
        } else if (isSelected) {
          opacity = 0.96;
          width = 2.8;
          active = true;
        } else if (touchesFocus) {
          opacity = 0.88;
          width = edge.strength === 3 ? 2.5 : edge.strength === 2 ? 2.0 : 1.6;
          active = true;
        } else if (hasFilter) {
          if (shortestPath) {
            opacity = 0.08;
          } else if (focusNodeId || selectedLinkId) {
            opacity = 0.07;
          } else if (matchesEra && matchesTheme) {
            opacity = 0.52;
            width = edge.strength === 3 ? 1.85 : 1.3;
          } else {
            opacity = 0.06;
          }
        } else {
          opacity =
            theme === "light"
              ? edge.strength === 3
                ? 0.44
                : edge.strength === 2
                  ? 0.3
                  : 0.19
              : edge.strength === 3
                ? 0.36
                : edge.strength === 2
                  ? 0.24
                  : 0.14;
        }

        const stroke = onPath
          ? eraColors.ot
          : active
            ? eraColors[p1.node.era]
            : edge.type === "tension"
              ? eraColors.nt
              : eraColors[p1.node.era];

        return {
          edge,
          p1,
          p2,
          ctrlX,
          ctrlY,
          d,
          opacity,
          width,
          stroke,
          onPath,
          isSelected,
          active,
          inTime,
          isKnocked,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [
    visibleEdges,
    layout.nodePositions,
    timeCutoff,
    knockedOutId,
    shortestPath,
    selectedLinkId,
    hoveredEdgeId,
    focusNodeId,
    eraFilter,
    lifeTheme,
    isNodeInLifeTheme,
    eraColors,
  ]);

  // 60 FPS subtle flowing directional particles on active or landmark chords (paused when cover is open or tab hidden)
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    if (guideOpen) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const highlighted = chordData.filter((c) => c.active && c.inTime && !c.isKnocked);
    const pool =
      highlighted.length > 0
        ? highlighted.slice(0, 26)
        : chordData.filter((c) => c.edge.strength === 3 && c.inTime && !c.isKnocked).slice(0, 16);

    const particles = pool.map((c, idx) => ({
      chord: c,
      t: (idx * 0.19) % 1,
      speed: c.onPath ? 0.0055 : highlighted.length > 0 ? 0.004 : 0.0022,
    }));

    let rafId = 0;
    let active = true;

    const renderFrame = () => {
      if (!active || document.visibilityState === "hidden") return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Compute SVG meet transform (preserveAspectRatio="xMidYMid meet")
      const scale = Math.min(w / VB_W, h / VB_H);
      const offX = (w - VB_W * scale) * 0.5;
      const offY = (h - VB_H * scale) * 0.5;

      for (const p of particles) {
        p.t = (p.t + p.speed) % 1;
        const baseAlpha = Math.sin(p.t * Math.PI) * (highlighted.length > 0 ? 0.9 : 0.5);
        // Delicate ink-comet trail (3 tapered micro-pulses)
        for (let step = 2; step >= 0; step--) {
          const tt = Math.max(0, p.t - step * 0.018);
          const pt = quadPoint(
            p.chord.p1.x,
            p.chord.p1.y,
            p.chord.ctrlX,
            p.chord.ctrlY,
            p.chord.p2.x,
            p.chord.p2.y,
            tt
          );
          const sx = offX + pt.x * scale;
          const sy = offY + pt.y * scale;
          const r = (p.chord.onPath ? 2.6 : 1.9) * (1 - step * 0.28);
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.7, r), 0, Math.PI * 2);
          ctx.fillStyle = p.chord.stroke;
          ctx.globalAlpha = baseAlpha * (1 - step * 0.34);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(renderFrame);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        cancelAnimationFrame(rafId);
      } else if (active) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    if (document.visibilityState !== "hidden") {
      rafId = requestAnimationFrame(renderFrame);
    }
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      cancelAnimationFrame(rafId);
    };
  }, [chordData, theme, guideOpen]);

  // Center medallion readout
  const activeNode = focusNodeId ? NODE_BY_ID[focusNodeId] : null;
  const activeLink = selectedLinkId
    ? visibleEdges.find((e) => e.id === selectedLinkId)
    : hoveredEdgeId
      ? visibleEdges.find((e) => e.id === hoveredEdgeId)
      : null;

  const activeTimeCount = useMemo(
    () => visibleNodes.filter((n) => n.yearNum <= timeCutoff).length,
    [visibleNodes, timeCutoff]
  );

  const pathSet = useMemo(() => new Set(shortestPath ?? []), [shortestPath]);

  return (
    <div
      ref={containerRef}
      {...handlers}
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none"
    >
      {/* Architectural Zoom & Reset Control (only appears once user zooms/pans — zero resting clutter) */}
      {!guideOpen && !isDefault && (
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-3 right-4 z-20 flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <button
          type="button"
          onClick={zoomOut}
          aria-label="Zoom out"
          className="flex h-7 w-7 items-center justify-center border-r border-[var(--border-hairline)] text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          −
        </button>
        <span className="font-mono-num min-w-[42px] text-center text-[10.5px] text-[var(--text-muted)]">
          {Math.round(view.scale * 100)}%
        </span>
        <button
          type="button"
          onClick={zoomIn}
          aria-label="Zoom in"
          className="flex h-7 w-7 items-center justify-center border-l border-[var(--border-hairline)] text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          +
        </button>
        {!isDefault && (
          <button
            type="button"
            onClick={resetView}
            className="border-l border-[var(--border-hairline)] px-2 py-1 font-mono-num text-[10px] text-[var(--accent-bright)] hover:bg-[var(--bg-elevated)]"
          >
            {lang === "ka" ? "განულება" : "Reset"}
          </button>
        )}
      </div>
      )}

      <div
        style={{
          transform: guideOpen
            ? "translate3d(21%, 0, 0) scale(1.24)"
            : `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
          transformOrigin: "center center",
        }}
        className="relative flex h-full w-full items-center justify-center transition-transform duration-500 ease-[var(--ease)] will-change-transform"
      >
      <svg
        ref={svgRef}
        id="circos-svg"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full max-h-full max-w-full"
        role="img"
        aria-label={lang === "ka" ? "Logos Atlas Circos რუკა" : "Logos Atlas Circos Map"}
      >
        {/* Copperplate Engraving Concentric Rings & Compass Axes */}
        <circle
          cx={CX}
          cy={CY}
          r={R_NODE}
          pathLength={1}
          fill="none"
          stroke="var(--ring-guide)"
          strokeWidth="1"
          className="anim-ring-draw"
        />
        <circle
          cx={CX}
          cy={CY}
          r={R_ERA}
          pathLength={1}
          fill="none"
          stroke="var(--ring-guide)"
          strokeWidth="0.9"
          className="anim-ring-draw"
          style={{ animationDelay: "90ms" }}
        />
        <circle
          cx={CX}
          cy={CY}
          r={R_TICK_OUT + 4}
          pathLength={1}
          fill="none"
          stroke="var(--ring-guide)"
          strokeWidth="0.6"
          className="anim-ring-draw"
          style={{ animationDelay: "160ms" }}
        />
        <circle
          cx={CX}
          cy={CY}
          r={118}
          fill="none"
          stroke="var(--ring-guide)"
          strokeWidth="0.85"
          strokeDasharray="2 5"
          className="anim-astrolabe-drift"
        />
        {/* Subtle cardinal celestial plate hairlines */}
        <g stroke="var(--ring-guide)" strokeWidth="0.65" opacity="0.65">
          <line x1={CX} y1={CY - R_TICK_OUT - 12} x2={CX} y2={CY - R_NODE + 12} />
          <line x1={CX} y1={CY + R_NODE - 12} x2={CX} y2={CY + R_TICK_OUT + 12} />
          <line x1={CX - R_TICK_OUT - 12} y1={CY} x2={CX - R_NODE + 12} y2={CY} />
          <line x1={CX + R_NODE - 12} y1={CY} x2={CX + R_TICK_OUT + 12} y2={CY} />
        </g>

        {/* 77/66-Book Micro-Tick Dial */}
        <g aria-hidden="true">
          {dialTicks.map((tk, i) => (
            <line
              key={i}
              x1={tk.x1.toFixed(1)}
              y1={tk.y1.toFixed(1)}
              x2={tk.x2.toFixed(1)}
              y2={tk.y2.toFixed(1)}
              stroke="var(--ring-guide)"
              strokeWidth={tk.major ? 1.1 : 0.65}
            />
          ))}
        </g>

        {/* 5 Preserved Era Outer Arcs (Choreographed Unfurl) */}
        <g>
          {ERA_ORDER.map((era: EraId, idx: number) => {
            const span = layout.eraSpans[era];
            if (!span) return null;
            const isDim = Boolean(eraFilter && eraFilter !== era);
            return (
              <path
                key={era}
                d={describeArc(CX, CY, R_ERA, span.start, span.end)}
                pathLength={1}
                fill="none"
                stroke={eraColors[era]}
                strokeWidth={eraFilter === era ? 7 : 4.5}
                strokeLinecap="round"
                opacity={isDim ? 0.18 : 0.92}
                className="cursor-pointer transition-opacity duration-200 anim-arc-unfurl"
                style={{ animationDelay: `${120 + idx * 85}ms` }}
                onClick={() => toggleEraFilter(era)}
              />
            );
          })}
        </g>

        {/* Chords (rendered stably by edge.id so hover never breaks clicks) */}
        <g>
          {chordData.map((c) => (
            <path
              key={c.edge.id}
              d={c.d}
              stroke={c.stroke}
              strokeWidth={c.width}
              opacity={c.opacity}
              className={`circos-chord${c.onPath ? " path-active" : ""}`}
              onMouseEnter={() => setHoveredEdgeId(c.edge.id)}
              onMouseLeave={() => setHoveredEdgeId((prev) => (prev === c.edge.id ? null : prev))}
              onClick={() => selectLink(c.edge.id)}
            />
          ))}
        </g>

        {/* All 79 Visible Ring Dots (stably keyed by node.id) */}
        <g>
          {visibleNodes.map((node) => {
            const pos = layout.nodePositions[node.id];
            if (!pos) return null;
            const inTime = node.yearNum <= timeCutoff;
            const isKnocked = knockedOutId === node.id;
            const isSelected = selectedNodeId === node.id;
            const isHovered = hoveredNodeId === node.id;
            const isOnPath = pathSet.has(node.id);
            const matchesEra = !eraFilter || node.era === eraFilter;
            const matchesTheme = isNodeInLifeTheme(node.id);

            let opacity = 1;
            if (!inTime) opacity = 0.08;
            else if (isKnocked) opacity = 0.25;
            else if (shortestPath && !isOnPath) opacity = 0.16;
            else if (focusNodeId && !connectedToFocus.has(node.id)) opacity = 0.18;
            else if (!matchesEra || !matchesTheme) opacity = 0.15;

            const baseR = node.weight >= 9 ? 4.4 : node.weight >= 7 ? 3.5 : 2.7;
            const radius = isSelected || isHovered || isOnPath ? baseR + 2 : baseR;

            return (
              <g
                key={node.id}
                data-node-id={node.id}
                className="circos-node-fade cursor-pointer"
                opacity={opacity}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId((prev) => (prev === node.id ? null : prev))}
                onClick={() => selectNode(node.id)}
              >
                {/* Generous invisible hit area for reliable clicking */}
                <circle cx={pos.x} cy={pos.y} r={9} fill="transparent" />
                {(isSelected || isHovered || isOnPath) && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={radius + 4}
                    fill="none"
                    stroke={isOnPath ? eraColors.ot : eraColors[node.era]}
                    strokeWidth="1.25"
                    opacity="0.9"
                  />
                )}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={radius}
                  fill={isKnocked ? "transparent" : eraColors[node.era]}
                  stroke={isKnocked ? "var(--danger)" : "var(--bg-canvas)"}
                  strokeWidth={isKnocked ? 1.5 : 1.1}
                  strokeDasharray={isKnocked ? "2 2" : undefined}
                />
                {isOnPath && shortestPath && (
                  <g pointerEvents="none">
                    <circle
                      cx={pos.x}
                      cy={pos.y - 12}
                      r="7.5"
                      fill="var(--chrome-active-bg)"
                      stroke="var(--bg-canvas)"
                      strokeWidth="1"
                    />
                    <text
                      x={pos.x}
                      y={pos.y - 9}
                      textAnchor="middle"
                      fill="var(--chrome-active-ink)"
                      fontSize="8.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                    >
                      {shortestPath.indexOf(node.id) + 1}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Horizontal Editorial Callout Labels with Bent Leader Lines */}
        <g>
          {layout.callouts.map((c) => {
            const inTime = c.node.yearNum <= timeCutoff;
            const isSelected = selectedNodeId === c.id;
            const isHovered = hoveredNodeId === c.id;
            const isOnPath = pathSet.has(c.id);
            const isKnocked = knockedOutId === c.id;
            const matchesEra = !eraFilter || c.node.era === eraFilter;
            const matchesTheme = isNodeInLifeTheme(c.id);

            let opacity = 0.92;
            if (!inTime) opacity = 0.08;
            else if (isKnocked) opacity = 0.35;
            else if (shortestPath && !isOnPath) opacity = 0.16;
            else if (focusNodeId && !connectedToFocus.has(c.id)) opacity = 0.18;
            else if (!matchesEra || !matchesTheme) opacity = 0.15;

            const isProminent = isSelected || isHovered || isOnPath;
            const labelText = c.node[lang].shortName;

            return (
              <g
                key={`callout-${c.id}`}
                data-callout-id={c.id}
                role="button"
                tabIndex={0}
                aria-label={`${c.node[lang].name} (${c.node.year})`}
                className="circos-node-fade cursor-pointer"
                opacity={opacity}
                onMouseEnter={() => setHoveredNodeId(c.id)}
                onMouseLeave={() => setHoveredNodeId((prev) => (prev === c.id ? null : prev))}
                onFocus={() => setHoveredNodeId(c.id)}
                onBlur={() => setHoveredNodeId((prev) => (prev === c.id ? null : prev))}
                onClick={() => selectNode(c.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectNode(c.id);
                  }
                }}
              >
                <polyline
                  points={`${c.outerPt.x.toFixed(1)},${c.outerPt.y.toFixed(1)} ${c.elbow.x.toFixed(1)},${c.ly.toFixed(1)} ${c.edgeX.toFixed(1)},${c.ly.toFixed(1)}`}
                  fill="none"
                  stroke={isProminent ? eraColors[c.node.era] : "var(--border-hover)"}
                  strokeWidth={isProminent ? 1.25 : 0.75}
                />
                <circle
                  cx={c.edgeX}
                  cy={c.ly}
                  r={isProminent ? 2.4 : 1.6}
                  fill={eraColors[c.node.era]}
                />
                <text
                  x={c.textX}
                  y={c.ly + 4}
                  textAnchor={c.isLeft ? "end" : "start"}
                  fill={isProminent ? "var(--text-primary)" : "var(--text-secondary)"}
                  fontSize={isProminent ? "12.5" : "11.5"}
                  fontWeight={isProminent ? "600" : "500"}
                  fontFamily="var(--font-sans)"
                  style={{ textDecoration: isKnocked ? "line-through" : undefined }}
                >
                  {labelText}
                </text>
              </g>
            );
          })}
        </g>

        {/* Center Editorial Medallion */}
        <g pointerEvents="none">
          {activeNode ? (
            <>
              <text
                x={CX}
                y={CY - 22}
                textAnchor="middle"
                fill={eraColors[activeNode.era]}
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="1.6"
              >
                {`${activeNode.code} · ${activeNode.year}`}
              </text>
              <text
                x={CX}
                y={CY + 4}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="21"
                fontWeight="600"
                fontFamily="var(--font-display)"
              >
                {activeNode[lang].shortName}
              </text>
              <text
                x={CX}
                y={CY + 25}
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="11"
                fontFamily="var(--font-sans)"
              >
                {activeNode.geo[lang]}
              </text>
            </>
          ) : activeLink ? (
            <>
              <text
                x={CX}
                y={CY - 14}
                textAnchor="middle"
                fill="var(--accent)"
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="1.4"
              >
                {t.arcFilters[activeLink.type].toUpperCase()}
              </text>
              <text
                x={CX}
                y={CY + 10}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="15"
                fontWeight="600"
                fontFamily="var(--font-display)"
              >
                {`${NODE_BY_ID[activeLink.source]?.[lang].shortName ?? ""} ↔ ${NODE_BY_ID[activeLink.target]?.[lang].shortName ?? ""}`}
              </text>
            </>
          ) : shortestPath ? (
            <>
              <text
                x={CX}
                y={CY - 16}
                textAnchor="middle"
                fill="var(--accent)"
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="1.5"
              >
                {`${shortestPath.length - 1} ${t.toolbar.hops.toUpperCase()}`}
              </text>
              <text
                x={CX}
                y={CY + 8}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="18"
                fontWeight="600"
                fontFamily="var(--font-display)"
              >
                {`${NODE_BY_ID[shortestPath[0]]?.[lang].shortName ?? ""} → ${NODE_BY_ID[shortestPath[shortestPath.length - 1]]?.[lang].shortName ?? ""}`}
              </text>
            </>
          ) : (
            <>
              {/* Subtle warm cotton-paper halo so center typography reads effortlessly over chords */}
              <circle cx={CX} cy={CY + 4} r={92} fill="var(--bg-canvas)" fillOpacity="0.82" />
              <text
                x={CX}
                y={CY - 18}
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="1.6"
              >
                {lang === "ka"
                  ? `${activeTimeCount} / ${visibleNodes.length} · ${canon} კანონი`
                  : `${activeTimeCount} / ${visibleNodes.length} · ${canon} CANON`}
              </text>
              <text
                x={CX}
                y={CY + 8}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="23"
                fontWeight="600"
                fontFamily="var(--font-display)"
              >
                LOGOS ATLAS
              </text>
              <text
                x={CX}
                y={CY + 28}
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="11"
                fontFamily="var(--font-sans)"
              >
                {t.toolbar.centerHint}
              </text>
            </>
          )}
        </g>
      </svg>

      {/* Non-interactive 60 FPS Chord Light Particle Overlay */}
      <canvas
        ref={particleCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      </div>
    </div>
  );
}
