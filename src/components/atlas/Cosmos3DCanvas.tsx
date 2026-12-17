"use client";

import React, { useEffect, useRef, useState } from "react";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

interface Point3D {
  id: string;
  label: string;
  year: string;
  era: string;
  color: string;
  x: number;
  y: number;
  z: number;
  weight: number;
}

interface Projected {
  p: Point3D;
  sx: number;
  sy: number;
  scale: number;
  depth: number;
}

export function Cosmos3DCanvas() {
  const {
    lang,
    visibleNodes,
    eraColors,
    selectedNodeId,
    selectNode,
    theme,
  } = useAtlas();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ yaw: 0.45, pitch: 0.24, zoom: 1 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });
  const projectedRef = useRef<Projected[]>([]);
  const [autoSpin, setAutoSpin] = useState(true);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Map visible nodes onto a 3D chronological helix (1400 BC -> 2026 AD)
    const count = Math.max(1, visibleNodes.length);
    const points: Point3D[] = visibleNodes.map((n, idx) => {
      const t = idx / count;
      const angle = t * Math.PI * 6; // 3 full luminous turns across 3,500 years
      const radius = 190 + (n.weight > 7 ? 24 : 0);
      return {
        id: n.id,
        label: n[lang].shortName,
        year: n.year,
        era: n.era,
        color: eraColors[n.era] ?? "#C8A464",
        x: Math.cos(angle) * radius,
        y: (t - 0.5) * 340,
        z: Math.sin(angle) * radius,
        weight: n.weight,
      };
    });
    const pointById = new Map(points.map((p) => [p.id, p]));

    let animId = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const project = (x: number, y: number, z: number, w: number, h: number) => {
      const { yaw, pitch, zoom } = rotRef.current;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      // Rotate around Y (yaw)
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      // Rotate around X (pitch)
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;

      const fov = 680 * zoom;
      const dist = 620;
      const scale = fov / Math.max(140, dist + z2);
      return {
        sx: w / 2 + x1 * scale,
        sy: h / 2 + y2 * scale,
        scale,
        depth: z2,
      };
    };

    const draw = () => {
      if (autoSpin && !dragRef.current.active) {
        rotRef.current.yaw += 0.0022;
      }

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const isDark = theme === "dark";

      ctx.clearRect(0, 0, w, h);

      // Subtle helical guide rings (5 era depth planes)
      ctx.save();
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.06)" : "rgba(20,19,17,0.08)";
      ctx.lineWidth = 1;
      for (const yPlane of [-150, -75, 0, 75, 150]) {
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.2) {
          const pr = project(Math.cos(a) * 195, yPlane, Math.sin(a) * 195, w, h);
          if (a === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.stroke();
      }
      ctx.restore();

      const projList: Projected[] = points.map((p) => {
        const pr = project(p.x, p.y, p.z, w, h);
        return { p, ...pr };
      });
      const projMap = new Map(projList.map((item) => [item.p.id, item]));

      // Draw 3D connection edges
      for (const edge of KNOWLEDGE_GRAPH.edges) {
        const a = projMap.get(edge.source);
        const b = projMap.get(edge.target);
        if (!a || !b) continue;
        const touchesSelected =
          selectedNodeId && (edge.source === selectedNodeId || edge.target === selectedNodeId);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        if (touchesSelected) {
          ctx.strokeStyle = isDark ? "rgba(212,175,106,0.78)" : "rgba(154,107,38,0.75)";
          ctx.lineWidth = 1.6;
        } else {
          ctx.strokeStyle = isDark ? "rgba(255,255,255,0.065)" : "rgba(20,19,17,0.075)";
          ctx.lineWidth = 0.7;
        }
        ctx.stroke();
      }

      // Sort back-to-front by depth
      projList.sort((a, b) => b.depth - a.depth);
      projectedRef.current = projList;

      for (const item of projList) {
        const isSel = item.p.id === selectedNodeId;
        const r = Math.max(2.6, (isSel ? 7.5 : item.p.weight > 7 ? 5 : 3.4) * item.scale);
        const alpha = Math.max(0.28, Math.min(1, 1 - (item.depth + 220) / 760));

        ctx.save();
        ctx.globalAlpha = isSel ? 1 : alpha;
        ctx.beginPath();
        ctx.arc(item.sx, item.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = item.p.color;
        ctx.fill();

        if (isSel) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = isDark ? "#ffffff" : "#141311";
          ctx.stroke();
        }

        // Crisp labels for front-facing or landmark nodes
        if (isSel || (item.depth < 70 && item.p.weight >= 7)) {
          ctx.font = `${isSel ? "600 12px" : "500 10.5px"} "Noto Sans Georgian", system-ui, sans-serif`;
          ctx.fillStyle = isDark ? "rgba(245,242,235,0.92)" : "rgba(20,19,17,0.88)";
          ctx.fillText(item.p.label, item.sx + r + 5, item.sy + 3.5);
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [visibleNodes, eraColors, selectedNodeId, lang, theme, autoSpin]);

  const findHit = (clientX: number, clientY: number): Projected | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    // Search front-to-back
    for (let i = projectedRef.current.length - 1; i >= 0; i--) {
      const item = projectedRef.current[i];
      const dx = mx - item.sx;
      const dy = my - item.sy;
      if (dx * dx + dy * dy <= 144) return item;
    }
    return null;
  };

  return (
    <div className="relative h-full w-full select-none">
      <canvas
        ref={canvasRef}
        onMouseDown={(e) => {
          dragRef.current = { active: true, x: e.clientX, y: e.clientY };
        }}
        onMouseMove={(e) => {
          if (dragRef.current.active) {
            const dx = e.clientX - dragRef.current.x;
            const dy = e.clientY - dragRef.current.y;
            rotRef.current.yaw += dx * 0.006;
            rotRef.current.pitch = Math.max(-1.1, Math.min(1.1, rotRef.current.pitch + dy * 0.006));
            dragRef.current = { active: true, x: e.clientX, y: e.clientY };
          } else {
            const hit = findHit(e.clientX, e.clientY);
            setHoveredName(hit ? `${hit.p.label} (${hit.p.year})` : null);
          }
        }}
        onMouseUp={() => {
          dragRef.current.active = false;
        }}
        onMouseLeave={() => {
          dragRef.current.active = false;
          setHoveredName(null);
        }}
        onClick={(e) => {
          const hit = findHit(e.clientX, e.clientY);
          if (hit) selectNode(hit.p.id);
        }}
        onWheel={(e) => {
          rotRef.current.zoom = Math.max(0.65, Math.min(1.9, rotRef.current.zoom - e.deltaY * 0.0008));
        }}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Minimal Top-Left 3D Controls */}
      <div className="glass-dock absolute top-4 left-4 flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11.5px]">
        <span className="font-mono-num font-semibold text-[var(--accent-bright)]">
          3D · 3,500 {lang === "ka" ? "წელი" : "YRS"}
        </span>
        <span className="h-3 w-px bg-[var(--border-hairline)]" />
        <button
          type="button"
          onClick={() => setAutoSpin((s) => !s)}
          className="cursor-pointer font-mono-num text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {autoSpin ? (lang === "ka" ? "❚❚ ბრუნვა" : "❚❚ Spin") : lang === "ka" ? "▶ ბრუნვა" : "▶ Spin"}
        </button>
        <button
          type="button"
          onClick={() => {
            rotRef.current = { yaw: 0.45, pitch: 0.24, zoom: 1 };
          }}
          className="cursor-pointer font-mono-num text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {lang === "ka" ? "განულება" : "Reset"}
        </button>
      </div>

      {hoveredName && (
        <div className="glass-dock pointer-events-none absolute top-4 right-4 rounded-xl px-3 py-1.5 font-mono-num text-[11.5px] font-medium text-[var(--text-primary)]">
          {hoveredName}
        </div>
      )}
    </div>
  );
}
