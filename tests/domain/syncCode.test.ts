import { describe, expect, it } from "vitest";
import { decodeSyncCode, encodeSyncCode } from "@/domain/syncCode";

describe("Passwordless Device Sync Code (v9.0)", () => {
  it("encodes and decodes Georgian UTF-8 study state cleanly", () => {
    const input = {
      logos_atlas_notebook_v1: JSON.stringify([{ id: "1", title: "ფსალმუნი 22 — სიმშვიდე" }]),
      logos_atlas_bible_heatmap_v1: JSON.stringify({ GEN: 2, JHN: 1 }),
      logos_atlas_quote_arena_best_v1: "14",
    };
    const code = encodeSyncCode(input);
    expect(code.startsWith("LOGOS9-")).toBe(true);

    const decoded = decodeSyncCode(code);
    expect(decoded).not.toBeNull();
    expect(decoded?.data.logos_atlas_quote_arena_best_v1).toBe("14");
    expect(decoded?.data.logos_atlas_notebook_v1).toContain("ფსალმუნი 22");
  });

  it("rejects malformed or untrusted sync codes and strips unknown keys", () => {
    expect(decodeSyncCode("INVALID-CODE")).toBeNull();
    expect(decodeSyncCode("LOGOS9-not-valid-base64!!!")).toBeNull();

    const codeWithExtra = encodeSyncCode({
      logos_atlas_quote_arena_best_v1: "7",
      evil_key: "nope",
    });
    const decoded = decodeSyncCode(codeWithExtra);
    expect(decoded?.data.logos_atlas_quote_arena_best_v1).toBe("7");
    expect(decoded?.data.evil_key).toBeUndefined();
  });
});
