import { describe, expect, it } from "vitest";
import { buildAtlasUrlQuery, parseAtlasUrlParams } from "@/domain/urlState";

describe("URL Deep-Link State", () => {
  it("parses valid node, lens, canon, lang, theme, engine, and shortest path params", () => {
    const parsed = parseAtlasUrlParams(
      "?node=petritsi&lens=reading&canon=66&lang=en&theme=light&engine=cosmos&from=gen-1&to=petritsi"
    );
    expect(parsed).toEqual({
      node: "petritsi",
      lens: "reading",
      canon: 66,
      lang: "en",
      theme: "light",
      engine: "cosmos",
      from: "gen-1",
      to: "petritsi",
    });
  });

  it("ignores invalid enum values safely", () => {
    const parsed = parseAtlasUrlParams("?lens=invalid&canon=99&lang=fr&theme=neon");
    expect(parsed).toEqual({});
  });

  it("omits default values when serializing clean shareable URLs", () => {
    expect(
      buildAtlasUrlQuery({
        lens: "atlas",
        canon: 77,
        lang: "ka",
        theme: "dark",
        engine: "circos",
      })
    ).toBe("");

    expect(
      buildAtlasUrlQuery({
        node: "petritsi",
        canon: 66,
        lang: "en",
      })
    ).toBe("?node=petritsi&canon=66&lang=en");
  });
});
