import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  BIBLICAL_JOURNEYS,
  BIBLICAL_PLACES,
  type BiblicalGeoRef,
} from "@/data/knowledge/biblical-geography-atlas";
import {
  filterBiblicalPlaces,
  getBiblicalGeographyStats,
  getBiblicalPlace,
  getPlacesForJourney,
} from "@/domain/biblicalGeography";

describe("biblicalGeography domain & data integrity", () => {
  it("defines 5 journeys and 26 unique biblical places inside SVG bounds", () => {
    const stats = getBiblicalGeographyStats();
    expect(stats.totalJourneys).toBe(5);
    expect(stats.totalPlaces).toBe(26);
    expect(stats.totalStops).toBe(27);

    const ids = new Set<string>();
    for (const p of BIBLICAL_PLACES) {
      expect(ids.has(p.id)).toBe(false);
      ids.add(p.id);
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x).toBeLessThanOrEqual(1000);
      expect(p.y).toBeGreaterThanOrEqual(0);
      expect(p.y).toBeLessThanOrEqual(540);
    }

    for (const j of BIBLICAL_JOURNEYS) {
      const places = getPlacesForJourney(j.id);
      expect(places.length).toBe(j.stops.length);
      for (const stop of j.stops) {
        expect(getBiblicalPlace(stop.placeId)).toBeDefined();
      }
    }
  });

  it("verifies every place and journey stop reference against real Georgian Bible JSON", () => {
    const bibleDir = path.resolve(process.cwd(), "public", "bible", "ka");
    const bookCache = new Map<string, Record<string, Record<string, string>>>();

    const checkRef = (ref: BiblicalGeoRef) => {
      let data = bookCache.get(ref.bookCode);
      if (!data) {
        const filePath = path.join(bibleDir, `${ref.bookCode}.json`);
        expect(fs.existsSync(filePath), `Missing ${ref.bookCode}.json`).toBe(true);
        data = JSON.parse(fs.readFileSync(filePath, "utf8")) as Record<
          string,
          Record<string, string>
        >;
        bookCache.set(ref.bookCode, data);
      }
      const chMap = data[String(ref.chapter)];
      expect(chMap, `Missing chapter ${ref.bookCode} ${ref.chapter}`).toBeDefined();
      expect(
        chMap[String(ref.verse)],
        `Missing verse ${ref.bookCode} ${ref.chapter}:${ref.verse}`
      ).toBeTruthy();
    };

    for (const p of BIBLICAL_PLACES) {
      expect(p.refs.length).toBeGreaterThanOrEqual(1);
      for (const r of p.refs) checkRef(r);
    }
    for (const j of BIBLICAL_JOURNEYS) {
      for (const s of j.stops) checkRef(s.ref);
    }
  });

  it("filters places by region and search query", () => {
    const egyptSinai = filterBiblicalPlaces({ region: "egypt-sinai" });
    expect(egyptSinai.map((p) => p.id)).toEqual(["alexandria", "goshen", "sinai"]);

    const athens = filterBiblicalPlaces({ query: "არეოპაგი" });
    expect(athens.length).toBe(1);
    expect(athens[0].id).toBe("athens");
  });
});
