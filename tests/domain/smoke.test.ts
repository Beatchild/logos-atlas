import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";

describe("Design token foundation", () => {
  it("defines Swiss Archival Print Cotton Paper, Museum Basalt, and all 5 mineral pigments in globals.css", () => {
    const cssPath = path.resolve(process.cwd(), "src/app/globals.css");
    expect(fs.existsSync(cssPath)).toBe(true);
    const css = fs.readFileSync(cssPath, "utf8");
    expect(css).toContain("--bg-canvas: #F4F1EA");
    expect(css).toContain("--bg-canvas: #121110");
    expect(css).toContain("--accent: #B83B28");
    expect(css).toContain("--era-ot: #9B6B14");
    expect(css).toContain("--era-antiquity: #166960");
    expect(css).toContain("--era-nt: #B83B28");
    expect(css).toContain("--era-patristic: #1E4E8C");
    expect(css).toContain("--era-modern: #8F4830");
  });
});
