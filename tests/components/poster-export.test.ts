import { describe, expect, it } from "vitest";
import { serializeSvgForExport } from "@/domain/posterExport";

describe("SVG poster export serializer", () => {
  it("inlines CSS variables and injects background fill for dark and light posters", () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 1160 760");
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("stroke", "var(--ring-guide)");
    svg.appendChild(circle);

    const darkSvg = serializeSvgForExport(svg, "3,500 Years", "dark");
    expect(darkSvg).toContain("#08090C");
    expect(darkSvg).not.toContain("var(--ring-guide)");
    expect(darkSvg).toContain("LOGOS ATLAS");

    const lightSvg = serializeSvgForExport(svg, "3,500 Years", "light");
    expect(lightSvg).toContain("#F7F4EE");
  });
});
