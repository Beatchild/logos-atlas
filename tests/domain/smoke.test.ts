import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";

describe("Design token foundation", () => {
  it("defines all 5 preserved era pigments and Obsidian/Vellum surfaces in globals.css", () => {
    const cssPath = path.resolve(process.cwd(), "src/app/globals.css");
    expect(fs.existsSync(cssPath)).toBe(true);
    const css = fs.readFileSync(cssPath, "utf8");
    expect(css).toContain("--bg-canvas: #08090C");
    expect(css).toContain("--bg-canvas: #F7F4EE");
    expect(css).toContain("--era-ot: #E8BE67");
    expect(css).toContain("--era-antiquity: #52CFC2");
    expect(css).toContain("--era-nt: #EB6F5B");
    expect(css).toContain("--era-patristic: #6BAEF0");
    expect(css).toContain("--era-modern: #DF977A");
  });
});
