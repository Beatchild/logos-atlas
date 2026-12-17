"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * 1.5px brass-gold reading progress hairline attached to any scrollable container.
 * Uses GPU-composited scaleX() for 60fps zero-layout-shift tracking.
 */
export function ScrollProgressHairline({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 z-30 h-[2px] w-full bg-transparent"
    >
      <div
        className="h-full w-full origin-left bg-[var(--accent)] transition-transform duration-75 ease-linear"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export interface QuickJumpItem {
  id: string;
  label: string;
}

/**
 * Compact Quick-Jump Mini-TOC bar for long encyclopedic views.
 * Lets beginners jump straight to any module without getting lost in scroll depth.
 */
export function QuickJumpBar({
  items,
  label,
}: {
  items: QuickJumpItem[];
  label: string;
}) {
  const jumpTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label={label}
      className="flex items-center gap-2 overflow-x-auto rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap"
    >
      <span className="shrink-0 font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
        {label}
      </span>
      <div className="flex items-center gap-1.5 md:flex-wrap">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => jumpTo(item.id)}
            className="tactile-press shrink-0 cursor-pointer rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11.5px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

/**
 * Smooth interruptible tabular-nums counter (respects prefers-reduced-motion).
 */
export function AnimatedCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const startVal = prevRef.current;
    prevRef.current = value;

    if (
      startVal === value ||
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      return;
    }

    const duration = 260;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(startVal + (value - startVal) * eased));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value]);

  return <>{display.toLocaleString()}</>;
}
