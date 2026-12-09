"use client";

import React, { useEffect, useRef, useState } from "react";
import { ERA_ORDER, type AtlasNode, type EraId } from "@/domain/types";
import { UI_STRINGS } from "@/data/ui-strings";
import { useAtlas } from "@/state/AtlasContext";

interface SimNode {
  id: string;
  node: AtlasNode;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const ERA_SECTOR_ANGLE: Record<EraId, number> = {
  ot: -Math.PI * 0.65,
  antiquity: -Math.PI * 0.15,
  nt: Math.PI * 0.3,
  patristic: Math.PI * 0.78,
  modern: Math.PI * 1.15,
};

export function CosmographCanvas() {
  const {
    lang,
    theme,
    visibleNodes,
    visibleEdges,
    eraColors,
    eraFilter,
    lifeTheme,
    timeCutoff,
    selectedNodeId,
    knockedOutId,
    shortestPath,
    selectNode,
    isNodeInLifeTheme,
  } = useAtlas();

  const t = UI_STRINGS[lang];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef<SimNode[]>([]);
  const dragRef = useRef<{
    node: SimNode | null;
    startX: number;
    startY: number;
    moved: boolean;
  }>({ node: null, startX: 0, startY: 0, moved: false });
  const hoverIdRef = useRef<string | null>(null);
  const [hoverLabel, setHoverLabel] = useState<{ x: number; y: number; name: string; sub: string } | null>(
    null
  );

  // Store latest reactive state in ref so 60 FPS animation loop never restarts unnecessarily
  const stateRef = useRef({
    lang,
    theme,
    visibleEdges,
    eraColors,
    eraFilter,
    lifeTheme,
    timeCutoff,
    selectedNodeId,
    knockedOutId,
    shortestPath,
    isNodeInLifeTheme,
  });

  stateRef.current = {
    lang,
    theme,
    visibleEdges,
    eraColors,
    eraFilter,
    lifeTheme,
    timeCutoff,
    selectedNodeId,
    knockedOutId,
    shortestPath,
    isNodeInLifeTheme,
  };

  // Sync physics nodes when canon / visibleNodes change
  useEffect(() => {
    const existing = new Map(simRef.current.map((s) => [s.id, s]));
    const canvas = canvasRef.current;
    const w = canvas ? canvas.clientWidth || 960 : 960;
    const h = canvas ? canvas.clientHeight || 640 : 640;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const spread = Math.min(w, h) * 0.31;

    simRef.current = visibleNodes.map((node, i) => {
      const prev = existing.get(node.id);
      if (prev) {
        prev.node = node;
        return prev;
      }
      const sector = ERA_SECTOR_ANGLE[node.era];
      const jitter = ((i * 73) % 100) / 100 - 0.5;
      const dist = spread * (0.45 + (((i * 37) % 100) / 100) * 0.65);
      const ang = sector + jitter * 0.95;
      return {
        id: node.id,
        node,
        x: cx + Math.cos(ang) * dist,
        y: cy + Math.sin(ang) * dist,
        vx: 0,
        vy: 0,
        r: node.weight >= 9 ? 6.5 : node.weight >= 7 ? 5 : 3.8,
      };
    });
  }, [visibleNodes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let tick = 0;

    const step = () => {
      tick += 1;
      const st = stateRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, canvas.clientWidth);
      const h = Math.max(320, canvas.clientHeight);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      const nodes = simRef.current;
      const byId = new Map(nodes.map((n) => [n.id, n]));
      const cx = w * 0.5;
      const cy = h * 0.5;
      const sectorRadius = Math.min(w, h) * 0.28;

      // 1. Pairwise repulsion (79 nodes -> ~3,000 pairs -> <0.25ms per frame)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy + 16;
          const force = 520 / d2;
          const invD = 1 / Math.sqrt(d2);
          const fx = dx * invD * force;
          const fy = dy * invD * force;
          a.vx += fx;
          a.vy += fy;
          b.vx -= fx;
          b.vy -= fy;
        }
      }

      // 2. Spring attraction along visible edges
      for (const e of st.visibleEdges) {
        const a = byId.get(e.source);
        const b = byId.get(e.target);
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const targetLen = e.strength === 3 ? 95 : 135;
        const f = (dist - targetLen) * 0.0018;
        const fx = (dx / dist) * f;
        const fy = (dy / dist) * f;
        a.vx += fx;
        a.vy += fy;
        b.vx -= fx;
        b.vy -= fy;
      }

      // 3. Soft era sector gravity + bounds clamping
      for (const n of nodes) {
        if (dragRef.current.node === n) {
          n.vx = 0;
          n.vy = 0;
          continue;
        }
        const ang = ERA_SECTOR_ANGLE[n.node.era];
        const gx = cx + Math.cos(ang) * sectorRadius;
        const gy = cy + Math.sin(ang) * sectorRadius;
        n.vx += (gx - n.x) * 0.0032;
        n.vy += (gy - n.y) * 0.0032;
        n.vx *= 0.86;
        n.vy *= 0.86;
        n.x = Math.max(48, Math.min(w - 48, n.x + n.vx));
        n.y = Math.max(76, Math.min(h - 92, n.y + n.vy));
      }

      // 4. Render frame
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural coordinate grid rings
      ctx.strokeStyle =
        st.theme === "dark" ? "rgba(255,255,255,0.045)" : "rgba(15,17,23,0.06)";
      ctx.lineWidth = 1;
      for (const rad of [sectorRadius * 0.65, sectorRadius * 1.15]) {
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }

      const focusId = hoverIdRef.current ?? st.selectedNodeId;
      const connected = new Set<string>();
      if (focusId) {
        connected.add(focusId);
        for (const e of st.visibleEdges) {
          if (e.source === focusId) connected.add(e.target);
          if (e.target === focusId) connected.add(e.source);
        }
      }
      const pathSet = new Set(st.shortestPath ?? []);

      // Draw edges + flowing directional light particles
      for (let i = 0; i < st.visibleEdges.length; i++) {
        const e = st.visibleEdges[i];
        const a = byId.get(e.source);
        const b = byId.get(e.target);
        if (!a || !b) continue;

        const inTime = a.node.yearNum <= st.timeCutoff && b.node.yearNum <= st.timeCutoff;
        const isKnocked =
          Boolean(st.knockedOutId) &&
          (e.source === st.knockedOutId || e.target === st.knockedOutId);
        const onPath =
          Boolean(st.shortestPath) &&
          st.shortestPath!.some(
            (id, idx) =>
              idx < st.shortestPath!.length - 1 &&
              ((st.shortestPath![idx] === e.source && st.shortestPath![idx + 1] === e.target) ||
                (st.shortestPath![idx] === e.target && st.shortestPath![idx + 1] === e.source))
          );
        const touchesFocus = Boolean(focusId) && (e.source === focusId || e.target === focusId);

        let alpha = 0.14;
        let lw = 0.85;
        if (!inTime || isKnocked) {
          alpha = 0.03;
        } else if (onPath) {
          alpha = 0.92;
          lw = 2.4;
        } else if (touchesFocus) {
          alpha = 0.72;
          lw = 1.75;
        } else if (focusId || st.shortestPath) {
          alpha = 0.04;
        } else if (e.strength === 3) {
          alpha = 0.25;
          lw = 1.15;
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = onPath ? st.eraColors.ot : st.eraColors[a.node.era];
        ctx.lineWidth = lw;
        ctx.globalAlpha = alpha;
        ctx.stroke();

        // Directional flowing particles on active or major edges
        if (inTime && !isKnocked && (onPath || touchesFocus || (e.strength === 3 && !focusId))) {
          const prog = ((tick * (onPath ? 0.012 : 0.0055) + i * 0.17) % 1 + 1) % 1;
          const px = a.x + (b.x - a.x) * prog;
          const py = a.y + (b.y - a.y) * prog;
          ctx.beginPath();
          ctx.arc(px, py, onPath ? 2.4 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = onPath ? st.eraColors.ot : st.eraColors[a.node.era];
          ctx.globalAlpha = onPath ? 0.95 : touchesFocus ? 0.8 : 0.45;
          ctx.fill();
        }
      }

      // Draw nodes + crisp labels for landmark & focused nodes
      const textColor = st.theme === "dark" ? "#F5F4F0" : "#111216";
      const mutedText = st.theme === "dark" ? "#9CA3B2" : "#525661";

      for (const n of nodes) {
        const inTime = n.node.yearNum <= st.timeCutoff;
        const isKnocked = st.knockedOutId === n.id;
        const isSelected = st.selectedNodeId === n.id;
        const isHovered = hoverIdRef.current === n.id;
        const isOnPath = pathSet.has(n.id);
        const matchesEra = !st.eraFilter || n.node.era === st.eraFilter;
        const matchesTheme = st.isNodeInLifeTheme(n.id);

        let alpha = 0.95;
        if (!inTime) alpha = 0.08;
        else if (isKnocked) alpha = 0.25;
        else if (st.shortestPath && !isOnPath) alpha = 0.14;
        else if (focusId && !connected.has(n.id)) alpha = 0.16;
        else if (!matchesEra || !matchesTheme) alpha = 0.14;

        const rad = isSelected || isHovered || isOnPath ? n.r + 2.5 : n.r;

        ctx.globalAlpha = alpha;
        if (isSelected || isHovered || isOnPath) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, rad + 4.5, 0, Math.PI * 2);
          ctx.strokeStyle = isOnPath ? st.eraColors.ot : st.eraColors[n.node.era];
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
        ctx.fillStyle = st.eraColors[n.node.era];
        ctx.fill();

        const showLabel =
          inTime &&
          (isSelected ||
            isHovered ||
            isOnPath ||
            (focusId && connected.has(n.id)) ||
            (!focusId && n.node.weight >= 9));

        if (showLabel) {
          ctx.font =
            isSelected || isHovered || isOnPath
              ? "600 12px Instrument Sans, Noto Sans Georgian, sans-serif"
              : "500 10.5px Instrument Sans, Noto Sans Georgian, sans-serif";
          ctx.fillStyle = isSelected || isHovered || isOnPath ? textColor : mutedText;
          ctx.textAlign = "center";
          ctx.fillText(n.node[st.lang].shortName, n.x, n.y - rad - 6);
        }
      }

      // Subtle era constellation watermarks
      ctx.globalAlpha = 0.28;
      ctx.font = "600 10px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      for (const era of ERA_ORDER) {
        const ang = ERA_SECTOR_ANGLE[era];
        const lx = cx + Math.cos(ang) * (sectorRadius * 1.48);
        const ly = cy + Math.sin(ang) * (sectorRadius * 1.38);
        ctx.fillStyle = st.eraColors[era];
        ctx.fillText(UI_STRINGS[st.lang].eras[era].toUpperCase(), lx, ly);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const findNodeAt = (clientX: number, clientY: number): SimNode | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let closest: SimNode | null = null;
    let bestDist = 18;
    for (const n of simRef.current) {
      const d = Math.hypot(n.x - x, n.y - y);
      if (d < bestDist) {
        bestDist = d;
        closest = n;
      }
    }
    return closest;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const hit = findNodeAt(e.clientX, e.clientY);
    if (hit) {
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current = { node: hit, startX: e.clientX, startY: e.clientY, moved: false };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();

    if (dragRef.current.node) {
      const d = Math.hypot(
        e.clientX - dragRef.current.startX,
        e.clientY - dragRef.current.startY
      );
      if (d > 4) dragRef.current.moved = true;
      dragRef.current.node.x = Math.max(40, Math.min(rect.width - 40, e.clientX - rect.left));
      dragRef.current.node.y = Math.max(60, Math.min(rect.height - 80, e.clientY - rect.top));
      return;
    }

    const hit = findNodeAt(e.clientX, e.clientY);
    hoverIdRef.current = hit ? hit.id : null;
    canvas.style.cursor = hit ? "grab" : "default";
    if (hit) {
      setHoverLabel({
        x: hit.x,
        y: hit.y,
        name: hit.node[lang].name,
        sub: `${hit.node.year} · ${hit.node.geo[lang]}`,
      });
    } else {
      setHoverLabel(null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (drag.node) {
      if (!drag.moved) {
        selectNode(drag.node.id);
      }
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      dragRef.current = { node: null, startX: 0, startY: 0, moved: false };
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          hoverIdRef.current = null;
          setHoverLabel(null);
        }}
        className="h-full w-full touch-none"
      />

      {hoverLabel && (
        <div
          className="pointer-events-none absolute z-10 rounded-lg border border-[var(--border-hover)] bg-[var(--bg-glass)] px-2.5 py-1.5 backdrop-blur-md"
          style={{
            left: Math.min(hoverLabel.x + 14, 760),
            top: Math.max(68, hoverLabel.y - 18),
          }}
        >
          <div className="text-[12px] font-semibold text-[var(--text-primary)]">{hoverLabel.name}</div>
          <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">{hoverLabel.sub}</div>
        </div>
      )}

      <div className="pointer-events-none absolute right-4 bottom-24 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-glass)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-muted)] backdrop-blur-md">
        {t.toolbar.cosmosHint}
      </div>
    </div>
  );
}
