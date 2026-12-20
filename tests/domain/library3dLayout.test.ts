import { describe, expect, it } from "vitest";
import {
  ROTUNDA_SHELF_RADIUS,
  TIER_CAMERA_TARGETS,
  computeLibrary3DBookPlacements,
} from "@/domain/library3dLayout";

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
});
