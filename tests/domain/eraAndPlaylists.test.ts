import { describe, expect, it } from "vitest";
import { NODE_BY_ID } from "@/data/knowledge";
import {
  CIVILIZATION_ERAS_6,
  COMPARISON_AXES,
  STARTER_PLAYLISTS,
  STUDY_PLAYLIST_CATALOG,
  decodePlaylistToken,
  encodePlaylistToken,
} from "@/domain/eraAndPlaylists";

describe("eraAndPlaylists domain (v15.0)", () => {
  it("defines 6 complete eras with all 6 comparison axes and valid Atlas node links", () => {
    expect(CIVILIZATION_ERAS_6.length).toBe(6);
    expect(COMPARISON_AXES.length).toBe(6);
    for (const era of CIVILIZATION_ERAS_6) {
      expect(NODE_BY_ID[era.keyNodeId]).toBeDefined();
      for (const axis of COMPARISON_AXES) {
        expect(era.axes[axis.key].ka.length).toBeGreaterThan(10);
        expect(era.axes[axis.key].en.length).toBeGreaterThan(10);
      }
    }
  });

  it("validates starter playlists and round-trips encoded shareable URL tokens (including Georgian UTF-8)", () => {
    expect(STARTER_PLAYLISTS.length).toBe(3);
    expect(STUDY_PLAYLIST_CATALOG.length).toBeGreaterThanOrEqual(15);

    const token = encodePlaylistToken("ჩემი ოქროს კრებული", ["bib-jhn1", "atl-rustaveli", "chant-shen"]);
    expect(token.length).toBeGreaterThan(10);
    const decoded = decodePlaylistToken(token);
    expect(decoded).toEqual({
      title: "ჩემი ოქროს კრებული",
      itemIds: ["bib-jhn1", "atl-rustaveli", "chant-shen"],
    });
  });

  it("returns null for malformed playlist tokens", () => {
    expect(decodePlaylistToken("not-valid-base64!!!")).toBeNull();
  });
});
