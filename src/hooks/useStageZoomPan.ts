"use client";

import { useCallback, useRef, useState } from "react";

export interface ZoomPanState {
  scale: number;
  x: number;
  y: number;
}

export function useStageZoomPan(minScale = 0.85, maxScale = 2.6) {
  const [view, setView] = useState<ZoomPanState>({ scale: 1, x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  }>({ active: false, startX: 0, startY: 0, origX: 0, origY: 0, moved: false });

  const zoomBy = useCallback(
    (factor: number) => {
      setView((prev) => {
        const nextScale = Math.max(minScale, Math.min(maxScale, Number((prev.scale * factor).toFixed(3))));
        if (nextScale <= 1) return { scale: nextScale, x: 0, y: 0 };
        return { ...prev, scale: nextScale };
      });
    },
    [minScale, maxScale]
  );

  const resetView = useCallback(() => {
    setView({ scale: 1, x: 0, y: 0 });
  }, []);

  const onWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.9;
      zoomBy(factor);
    },
    [zoomBy]
  );

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    // Only pan with primary button when not clicking a button/control
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: view.x,
      origY: view.y,
      moved: false,
    };
  }, [view.x, view.y]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 5) {
      dragRef.current.moved = true;
      setView((prev) => ({
        ...prev,
        x: Math.max(-360, Math.min(360, dragRef.current.origX + dx)),
        y: Math.max(-260, Math.min(260, dragRef.current.origY + dy)),
      }));
    }
  }, []);

  const onPointerUp = useCallback(() => {
    dragRef.current.active = false;
  }, []);

  const isDefault = view.scale === 1 && view.x === 0 && view.y === 0;

  return {
    view,
    isDefault,
    zoomIn: () => zoomBy(1.2),
    zoomOut: () => zoomBy(0.83),
    resetView,
    handlers: {
      onWheel,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerLeave: onPointerUp,
    },
  };
}
