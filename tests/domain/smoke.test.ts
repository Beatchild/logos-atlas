import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";

describe("Design token foundation", () => {
  it("defines Obsidian Night, Archival Paper, glass-dock, and warm amber-gold tokens in globals.css", () => {
    const cssPath = path.resolve(process.cwd(), "src/app/globals.css");
    expect(fs.existsSync(cssPath)).toBe(true);
    const css = fs.readFileSync(cssPath, "utf8");
    expect(css).toContain("--bg-canvas: #09090B");
    expect(css).toContain("--bg-canvas: #F7F4EE");
    expect(css).toContain("--accent: #E5A95C");
    expect(css).toContain("--accent: #9A5B13");
    expect(css).toContain(".glass-dock");
    expect(css).toContain("FiraGO");
  });
});
