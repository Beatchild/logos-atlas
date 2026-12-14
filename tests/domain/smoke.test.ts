import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";

describe("Design token foundation", () => {
  it("defines Dark Tech Precision Obsidian, Gallery White, and all 5 restrained pigments in globals.css", () => {
    const cssPath = path.resolve(process.cwd(), "src/app/globals.css");
    expect(fs.existsSync(cssPath)).toBe(true);
    const css = fs.readFileSync(cssPath, "utf8");
    expect(css).toContain("--bg-canvas: #09090B");
    expect(css).toContain("--bg-surface: #111113");
    expect(css).toContain("--bg-canvas: #FFFFFF");
    expect(css).toContain("--accent: #D4AF6A");
    expect(css).toContain("--era-ot: #D4AF6A");
    expect(css).toContain("--era-antiquity: #6BA89E");
    expect(css).toContain("--era-nt: #E5E5E5");
    expect(css).toContain("--era-patristic: #7EA2C9");
    expect(css).toContain("--era-modern: #C48B73");
  });
});
