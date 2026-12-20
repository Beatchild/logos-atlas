import { ALL_BIBLE_BOOKS_77, type BibleBookMeta } from "./bibleBooks";
import { getBookChapterCount } from "./myAtlasPortfolio";

export interface Library3DBookPlacement {
  book: BibleBookMeta;
  index: number;
  tier: "OT" | "DC" | "NT";
  tierIndex: number; // 0 = OT, 1 = DC, 2 = NT
  bayNumber: number;
  angleRad: number; // position around the rotunda circle
  x: number;
  y: number;
  z: number;
  rotY: number; // facing center of rotunda
  spineColor: string;
  height: number;
  thickness: number;
  chapters: number;
}

const HERITAGE_SPINE_PALETTES: Record<"OT" | "DC" | "NT", string[]> = {
  OT: ["#6B3E2E", "#7A5C38", "#5C4738", "#4F3B2F", "#6F4E37"],
  DC: ["#6D2B36", "#5B2938", "#7A343B", "#4D2636"],
  NT: ["#2B4C54", "#334E68", "#2E4057", "#3A545E", "#264348"],
};

export const ROTUNDA_SHELF_RADIUS = 11.4;

/**
 * Deterministically arranges all 77 books of the Georgian Orthodox Bible
 * around the 3D domed rotunda across 3 luminous architectural tiers.
 */
export function computeLibrary3DBookPlacements(): Library3DBookPlacement[] {
  const otBooks = ALL_BIBLE_BOOKS_77.filter((b) => b.testament === "OT");
  const dcBooks = ALL_BIBLE_BOOKS_77.filter((b) => b.testament === "DC");
  const ntBooks = ALL_BIBLE_BOOKS_77.filter((b) => b.testament === "NT");

  const placements: Library3DBookPlacement[] = [];

  const placeGroup = (
    books: BibleBookMeta[],
    tier: "OT" | "DC" | "NT",
    tierIndex: number,
    startAngleDeg: number,
    arcSpanDeg: number,
    rows: number,
    baseY: number,
    rowStepY: number
  ) => {
    const palette = HERITAGE_SPINE_PALETTES[tier];
    const perRow = Math.ceil(books.length / rows);

    books.forEach((book, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const rowCount = Math.min(perRow, books.length - row * perRow);
      const t = rowCount <= 1 ? 0.5 : col / (rowCount - 1);
      const angleDeg = startAngleDeg + t * arcSpanDeg;
      const angleRad = (angleDeg * Math.PI) / 180;

      const x = Math.sin(angleRad) * ROTUNDA_SHELF_RADIUS;
      const z = -Math.cos(angleRad) * ROTUNDA_SHELF_RADIUS;
      const y = baseY + row * rowStepY;
      // Face inward toward (0, y, 0)
      const rotY = Math.atan2(-x, -z);

      const chapters = getBookChapterCount(book.code);
      const height = 0.72 + ((i * 13) % 7) * 0.025;
      const thickness = 0.14 + Math.min(0.14, chapters * 0.0022);

      placements.push({
        book,
        index: placements.length,
        tier,
        tierIndex,
        bayNumber: Math.floor(((angleDeg % 360) + 360) % 360 / 30) + 1,
        angleRad,
        x,
        y,
        z,
        rotY,
        spineColor: palette[i % palette.length],
        height,
        thickness,
        chapters,
      });
    });
  };

  // Old Testament (39 books): Grand West-to-North-East sweep (2 rows, lower gallery)
  placeGroup(otBooks, "OT", 0, -145, 165, 2, 1.55, 1.25);

  // Deuterocanon (11 books): Illuminated East Alcove (single prominent eye-level tier)
  placeGroup(dcBooks, "DC", 1, 35, 62, 1, 2.15, 1.25);

  // New Testament (27 books): Sanctuary South-East to South-West arc (2 rows, radiant tier)
  placeGroup(ntBooks, "NT", 2, 112, 102, 2, 1.55, 1.25);

  return placements;
}

export const TIER_CAMERA_TARGETS: Record<
  "center" | "OT" | "DC" | "NT",
  { yawRad: number; pitchRad: number; labelKa: string; labelEn: string }
> = {
  center: {
    yawRad: 0,
    pitchRad: 0.14,
    labelKa: "გუმბათი / ცენტრი",
    labelEn: "Dome / Center",
  },
  OT: {
    yawRad: (-62 * Math.PI) / 180,
    pitchRad: -0.02,
    labelKa: "ძველი აღთქმა (39)",
    labelEn: "Old Testament (39)",
  },
  DC: {
    yawRad: (66 * Math.PI) / 180,
    pitchRad: -0.01,
    labelKa: "დეუტეროკანონი (11)",
    labelEn: "Deuterocanon (11)",
  },
  NT: {
    yawRad: (162 * Math.PI) / 180,
    pitchRad: -0.02,
    labelKa: "ახალი აღთქმა (27)",
    labelEn: "New Testament (27)",
  },
};
