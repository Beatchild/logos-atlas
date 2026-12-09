import type { ThemeMode } from "./types";

/**
 * Produces a standalone, print-ready SVG string from the live Circos SVG element,
 * inlining Obsidian or Archival Vellum background & typography tokens so it renders
 * crisply in Illustrator, Figma, browsers, or print.
 */
export function serializeSvgForExport(
  svgEl: SVGSVGElement,
  title: string,
  theme: ThemeMode
): string {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  const bg = theme === "dark" ? "#08090C" : "#F7F4EE";
  const textPrimary = theme === "dark" ? "#F5F4F0" : "#111216";
  const textSecondary = theme === "dark" ? "#9CA3B2" : "#525661";
  const textMuted = theme === "dark" ? "#646B7A" : "#7B808C";
  const ringGuide = theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(15,17,23,0.10)";
  const accent = theme === "dark" ? "#E8BE67" : "#B8831E";
  const borderHover = theme === "dark" ? "rgba(255,255,255,0.20)" : "rgba(15,17,23,0.22)";

  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", "1600");
  clone.setAttribute("height", "1050");

  const bgRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  bgRect.setAttribute("x", "0");
  bgRect.setAttribute("y", "0");
  bgRect.setAttribute("width", "100%");
  bgRect.setAttribute("height", "100%");
  bgRect.setAttribute("fill", bg);
  clone.insertBefore(bgRect, clone.firstChild);

  const caption = document.createElementNS("http://www.w3.org/2000/svg", "text");
  caption.setAttribute("x", "36");
  caption.setAttribute("y", "742");
  caption.setAttribute("fill", textMuted);
  caption.setAttribute("font-family", "monospace");
  caption.setAttribute("font-size", "11");
  caption.textContent = `LOGOS ATLAS · ${title}`;
  clone.appendChild(caption);

  let serialized = new XMLSerializer().serializeToString(clone);
  serialized = serialized
    .replaceAll("var(--bg-canvas)", bg)
    .replaceAll("var(--text-primary)", textPrimary)
    .replaceAll("var(--text-secondary)", textSecondary)
    .replaceAll("var(--text-muted)", textMuted)
    .replaceAll("var(--ring-guide)", ringGuide)
    .replaceAll("var(--accent)", accent)
    .replaceAll("var(--accent-bright)", accent)
    .replaceAll("var(--border-hover)", borderHover)
    .replaceAll("var(--danger)", "#EB6F5B");

  return `<?xml version="1.0" encoding="UTF-8"?>\n${serialized}`;
}
