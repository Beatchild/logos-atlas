import { describe, expect, it } from "vitest";
import {
  ROTUNDA_SHELF_RADIUS,
  TIER_CAMERA_TARGETS,
  computeLibrary3DBookPlacements,
} from "@/domain/library3dLayout";
import { ROTUNDA_INTERACTIVE_ARTIFACTS } from "@/domain/library3dArtifacts";

describe("library3dLayout domain", () => {
  it("places all 77 Georgian Orthodox Bible books around the 3D rotunda", () => {
    const placements = computeLibrary3DBookPlacements();
    expect(placements.length).toBe(77);

    const ot = placements.filter((p) => p.tier === "OT");
    const dc = placements.filter((p) => p.tier === "DC");
    const nt = placements.filter((p) => p.tier === "NT");
    expect(ot.length).toBe(39);
    expect(dc.length).toBe(11);
    expect(nt.length).toBe(27);

    const codes = new Set<string>();
    for (const p of placements) {
      expect(codes.has(p.book.code)).toBe(false);
      codes.add(p.book.code);
      const radius = Math.hypot(p.x, p.z);
      expect(radius).toBeCloseTo(ROTUNDA_SHELF_RADIUS, 3);
      expect(p.height).toBeGreaterThan(0.5);
      expect(p.thickness).toBeGreaterThan(0.1);
      expect(p.chapters).toBeGreaterThanOrEqual(1);
    }
  });

  it("exposes camera flight targets for center, OT, DC, and NT wings", () => {
    expect(Object.keys(TIER_CAMERA_TARGETS).sort()).toEqual(["DC", "NT", "OT", "center"]);
  });

  it("maps all 9 interactive 3D busts, globes, and codex to valid 77-book codes", () => {
    const placements = computeLibrary3DBookPlacements();
    const validCodes = new Set(placements.map((p) => p.book.code));
    expect(ROTUNDA_INTERACTIVE_ARTIFACTS.length).toBe(9);
    expect(ROTUNDA_INTERACTIVE_ARTIFACTS.filter((a) => a.kind === "bust").length).toBe(6);
    expect(ROTUNDA_INTERACTIVE_ARTIFACTS.filter((a) => a.kind === "globe").length).toBe(2);
    expect(ROTUNDA_INTERACTIVE_ARTIFACTS.filter((a) => a.kind === "codex").length).toBe(1);

    for (const art of ROTUNDA_INTERACTIVE_ARTIFACTS) {
      expect(art.linkedBookCodes.length).toBeGreaterThanOrEqual(3);
      for (const code of art.linkedBookCodes) {
        expect(validCodes.has(code)).toBe(true);
      }
    }
  });
});
