export interface MuseumCardInput {
  title: string;
  subtitle: string;
  eraLabel: string;
  year: string;
  body: string;
  quote?: string;
  imageUrl?: string;
  lang: "ka" | "en";
  filename: string;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(" ").length > lines.join(" ").length) {
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/[.,;:\s]+$/, "")}…`;
  }
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadMuseumCardPng(input: MuseumCardInput): Promise<void> {
  if (typeof document === "undefined") return;

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Warm Archival Paper Canvas (#F7F4EE)
  ctx.fillStyle = "#F7F4EE";
  ctx.fillRect(0, 0, W, H);

  // Subtle Outer Museum Frame
  ctx.strokeStyle = "rgba(20, 19, 17, 0.14)";
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 44, W - 88, H - 88);

  // Top Header Strip
  ctx.fillStyle = "#9C6B16";
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText(`${input.eraLabel.toUpperCase()}  ·  ${input.year}`, 88, 108);

  ctx.fillStyle = "#767166";
  ctx.font = '500 20px "JetBrains Mono", monospace';
  const brand = "LOGOS ATLAS";
  const brandW = ctx.measureText(brand).width;
  ctx.fillText(brand, W - 88 - brandW, 108);

  // Artwork Plate (16:9 framed)
  const imgX = 88;
  const imgY = 140;
  const imgW = W - 176;
  const imgH = 520;

  ctx.fillStyle = "#ECE7DC";
  ctx.fillRect(imgX, imgY, imgW, imgH);

  if (input.imageUrl) {
    const img = await loadImage(input.imageUrl);
    if (img) {
      const scale = Math.max(imgW / img.width, imgH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = imgX + (imgW - dw) * 0.5;
      const dy = imgY + (imgH - dh) * 0.22;
      ctx.save();
      ctx.beginPath();
      ctx.rect(imgX, imgY, imgW, imgH);
      ctx.clip();
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    }
  }

  ctx.strokeStyle = "rgba(20, 19, 17, 0.16)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(imgX, imgY, imgW, imgH);

  // Title
  let y = 736;
  ctx.fillStyle = "#141311";
  ctx.font = '600 54px "FiraGO", "Noto Sans Georgian", sans-serif';
  const titleLines = wrapText(ctx, input.title, W - 176, 2);
  for (const line of titleLines) {
    ctx.fillText(line, 88, y);
    y += 66;
  }

  // Subtitle
  ctx.fillStyle = "#625D53";
  ctx.font = '400 26px "FiraGO", "Noto Sans Georgian", sans-serif';
  const subLines = wrapText(ctx, input.subtitle, W - 176, 2);
  for (const line of subLines) {
    ctx.fillText(line, 88, y);
    y += 38;
  }

  // Gold Accent Hairline
  y += 14;
  ctx.fillStyle = "#B8831E";
  ctx.fillRect(88, y, 76, 4);
  y += 46;

  // Story / Essence Body
  ctx.fillStyle = "#1E1C19";
  ctx.font = '400 28px "FiraGO", "Noto Sans Georgian", sans-serif';
  const bodyLines = wrapText(ctx, input.body, W - 176, 6);
  for (const line of bodyLines) {
    ctx.fillText(line, 88, y);
    y += 42;
  }

  // Optional Original Quote
  if (input.quote && y < H - 150) {
    y += 16;
    ctx.fillStyle = "#9C6B16";
    ctx.font = 'italic 24px "Noto Serif Georgian", Georgia, serif';
    const qLines = wrapText(ctx, `„${input.quote}“`, W - 176, 2);
    for (const line of qLines) {
      ctx.fillText(line, 88, y);
      y += 34;
    }
  }

  // Footer
  ctx.strokeStyle = "rgba(20, 19, 17, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(88, H - 110);
  ctx.lineTo(W - 88, H - 110);
  ctx.stroke();

  ctx.fillStyle = "#767166";
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(
    input.lang === "ka"
      ? "1400 ძვ.წ. — 2026  ·  logos-atlas.tbilisimap.workers.dev"
      : "1400 BC — 2026  ·  logos-atlas.tbilisimap.workers.dev",
    88,
    H - 72
  );

  const link = document.createElement("a");
  link.download = `${input.filename.replace(/[^a-z0-9-_]/gi, "-")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
