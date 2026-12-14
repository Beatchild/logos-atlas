"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

export function ReversePerspective() {
  const { lang, theme } = useAtlas();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [depthShift, setDepthShift] = useState<number>(62);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 260;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const half = w * 0.5;
    const ink = theme === "dark" ? "#F5F4F0" : "#111216";
    const muted = theme === "dark" ? "#9CA3B2" : "#525661";
    const gold = theme === "dark" ? "#E8BE67" : "#B8831E";
    const blue = theme === "dark" ? "#6BAEF0" : "#2460A0";
    const divider = theme === "dark" ? "rgba(255,255,255,0.12)" : "rgba(15,17,23,0.14)";
    const t = depthShift / 100;

    // Divider line
    ctx.strokeStyle = divider;
    ctx.beginPath();
    ctx.moveTo(half, 16);
    ctx.lineTo(half, h - 16);
    ctx.stroke();

    // LEFT: Renaissance Linear Perspective (lines converge deep inside canvas)
    const lx = half * 0.5;
    const vpY = 58 + (1 - t) * 44;
    const nearW = 132;
    const farW = 46 + (1 - t) * 24;
    const nearY = h - 46;
    const farY = 112;

    ctx.strokeStyle = blue;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    for (const sx of [lx - nearW * 0.5, lx + nearW * 0.5]) {
      ctx.beginPath();
      ctx.moveTo(sx, nearY);
      ctx.lineTo(lx, vpY);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Vanishing point inside the picture
    ctx.beginPath();
    ctx.arc(lx, vpY, 4, 0, Math.PI * 2);
    ctx.fillStyle = blue;
    ctx.fill();

    // Trapezoid receding inward
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(lx - nearW * 0.5, nearY);
    ctx.lineTo(lx + nearW * 0.5, nearY);
    ctx.lineTo(lx + farW * 0.5, farY);
    ctx.lineTo(lx - farW * 0.5, farY);
    ctx.closePath();
    ctx.stroke();

    ctx.font = "600 11px JetBrains Mono, monospace";
    ctx.fillStyle = blue;
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "ka" ? "რენესანსი · წრფივი პერსპექტივა" : "RENAISSANCE · LINEAR PERSPECTIVE",
      lx,
      26
    );
    ctx.font = "500 11px Instrument Sans, Noto Sans Georgian, sans-serif";
    ctx.fillStyle = muted;
    ctx.fillText(
      lang === "ka" ? "სხივები იკრიბება სურათის სიღრმეში" : "Lines vanish deep behind the frame",
      lx,
      h - 16
    );

    // RIGHT: Byzantine / Georgian Reverse Perspective (lines converge in the viewer's heart)
    const rx = half + half * 0.5;
    const viewerY = h - 18 + t * 24;
    const topW = 128 + t * 28;
    const botW = 68;
    const topY = 92;
    const botY = h - 66;

    ctx.strokeStyle = gold;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    for (const sx of [rx - topW * 0.5, rx + topW * 0.5]) {
      ctx.beginPath();
      ctx.moveTo(sx, topY);
      ctx.lineTo(rx, Math.min(h - 32, viewerY));
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Viewer focal point in front of the icon
    ctx.beginPath();
    ctx.arc(rx, Math.min(h - 32, viewerY), 4.5, 0, Math.PI * 2);
    ctx.fillStyle = gold;
    ctx.fill();

    // Reverse trapezoid opening toward eternity
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(rx - topW * 0.5, topY);
    ctx.lineTo(rx + topW * 0.5, topY);
    ctx.lineTo(rx + botW * 0.5, botY);
    ctx.lineTo(rx - botW * 0.5, botY);
    ctx.closePath();
    ctx.stroke();

    ctx.font = "600 11px JetBrains Mono, monospace";
    ctx.fillStyle = gold;
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "ka" ? "ხატი · შებრუნებული პერსპექტივა" : "ICON · REVERSE PERSPECTIVE",
      rx,
      26
    );
    ctx.font = "500 11px Instrument Sans, Noto Sans Georgian, sans-serif";
    ctx.fillStyle = muted;
    ctx.fillText(
      lang === "ka" ? "სხივები იკრიბება თავად მნახველში" : "Lines converge inside the viewer",
      rx,
      h - 16
    );
  }, [depthShift, lang, theme]);

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="mb-1 font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
        {lang === "ka" ? "ვიზუალური თეოლოგია და ოპტიკა" : "VISUAL THEOLOGY & OPTICS"}
      </div>
      <h2 className="font-display text-[26px] font-semibold text-[var(--text-primary)]">
        {lang === "ka"
          ? "შებრუნებული პერსპექტივა vs რენესანსის წრფივი ოპტიკა"
          : "Reverse Perspective vs. Renaissance Linear Optics"}
      </h2>
      <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
        {lang === "ka"
          ? "რენესანსში მნახველი გარედან აკვირდება სამყაროს; ბიზანტიურ და ქართულ ფრესკაში კი (ატენის სიონი, ყინწვისი, გელათი) ხაზები მნახველში იყრის თავს — სივრცე შენკენ იხსნება."
          : "In Renaissance optics, lines vanish behind the window; in Byzantine & Georgian frescoes (Ateni Sioni, Kintsvisi, Gelati), space opens outward and converges within the observer."}
      </p>

      <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <canvas ref={canvasRef} className="h-[260px] w-full" />
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
          {lang === "ka" ? "დამკვირვებლის სიღრმე:" : "Observer Focal Depth:"}
        </span>
        <input
          type="range"
          min={15}
          max={95}
          value={depthShift}
          onChange={(e) => setDepthShift(Number(e.target.value))}
          className="h-1 flex-1 cursor-pointer accent-[var(--accent)]"
        />
        <span className="font-mono-num w-10 text-right text-[11px] text-[var(--accent-bright)]">
          {depthShift}%
        </span>
      </div>
    </section>
  );
}
