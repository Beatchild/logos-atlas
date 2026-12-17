export interface VersePosterInput {
  bookTitle: string;
  chapter: number;
  verse: number;
  text: string;
  englishText?: string;
  lang: "ka" | "en";
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Renders a 1080x1350 museum-grade Obsidian + Brass PNG poster for any Bible verse
 * and triggers a clean browser download.
 */
export function downloadVersePosterPng(input: VersePosterInput): boolean {
  if (typeof document === "undefined") return false;
  const canvas = document.createElement("canvas");
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  // 1. Obsidian background
  ctx.fillStyle = "#09090B";
  ctx.fillRect(0, 0, W, H);

  // 2. Subtle inner museum surface & hairline border
  ctx.fillStyle = "#111113";
  ctx.fillRect(64, 64, W - 128, H - 128);

  ctx.strokeStyle = "rgba(229, 169, 92, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(64, 64, W - 128, H - 128);

  // Inner secondary hairline
  ctx.strokeStyle = "rgba(255, 255, 255, 0.07)";
  ctx.lineWidth = 1;
  ctx.strokeRect(84, 84, W - 168, H - 168);

  // 3. Top eyebrow
  ctx.fillStyle = "#E5A95C";
  ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.fillText(
    input.lang === "ka"
      ? "LOGOS ATLAS · წმინდა წერილი"
      : "LOGOS ATLAS · HOLY SCRIPTURE",
    W / 2,
    162
  );

  // Brass divider line
  ctx.strokeStyle = "rgba(229, 169, 92, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 48, 192);
  ctx.lineTo(W / 2 + 48, 192);
  ctx.stroke();

  // 4. Main verse text (auto-scaled for readability)
  const cleanText = `„${input.text.trim()}“`;
  const fontSize = cleanText.length > 260 ? 34 : cleanText.length > 160 ? 40 : 48;
  const lineHeight = Math.round(fontSize * 1.55);
  ctx.fillStyle = "#F4F4F5";
  ctx.font = `400 ${fontSize}px Georgia, "Noto Serif Georgian", serif`;
  ctx.textAlign = "center";

  const maxTextW = W - 240;
  const lines = wrapCanvasText(ctx, cleanText, maxTextW).slice(0, 12);

  const enLines = input.englishText
    ? wrapCanvasText(ctx, input.englishText.trim(), maxTextW).slice(0, 6)
    : [];

  const totalBlockHeight =
    lines.length * lineHeight + (enLines.length > 0 ? 40 + enLines.length * 36 : 0);
  let y = Math.max(280, Math.round((H - totalBlockHeight) / 2));

  for (const line of lines) {
    ctx.fillText(line, W / 2, y);
    y += lineHeight;
  }

  // Optional English parallel lines
  if (enLines.length > 0) {
    y += 28;
    ctx.fillStyle = "#A1A1AA";
    ctx.font = `italic 400 24px Georgia, serif`;
    for (const eLine of enLines) {
      ctx.fillText(eLine, W / 2, y);
      y += 36;
    }
  }

  // 5. Citation
  ctx.fillStyle = "#E5A95C";
  ctx.font = "600 28px Georgia, 'Noto Serif Georgian', serif";
  ctx.fillText(`${input.bookTitle} ${input.chapter}:${input.verse}`, W / 2, H - 200);

  // 6. Bottom provenance footer
  ctx.fillStyle = "#71717A";
  ctx.font = "400 18px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("logos-atlas.tbilisimap.workers.dev", W / 2, H - 120);

  // Trigger download
  const url = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = url;
  link.download = `logos-atlas-${input.bookTitle}-${input.chapter}-${input.verse}.png`;
  link.click();
  return true;
}
