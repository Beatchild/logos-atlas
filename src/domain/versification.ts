import type { AtlasNode, CanonMode } from "./types";

/**
 * Filters curated nodes according to the active canonical mode:
 * - 77: Orthodox / Septuagint canon (keeps deuterocanonical texts like Wisdom, Sirach, Maccabees)
 * - 66: Protestant / Masoretic 66-book canon
 */
export function filterNodesByCanon(nodes: AtlasNode[], canon: CanonMode): AtlasNode[] {
  if (canon === 77) return nodes;
  return nodes.filter((node) => !node.isDeuterocanonical);
}

/**
 * Standard Septuagint (LXX / Georgian Orthodox) <-> Masoretic (MT) Psalm numbering map.
 * Psalms 1-8 and 148-150 match; 9-147 are offset by 1 (with 9/10 & 114/115 combined in LXX, 116 & 147 split).
 */
export function mapPsalmReference(
  psalmNumber: number,
  from: "LXX" | "MT"
): { lxx: number; mt: number } {
  if (psalmNumber <= 8 || psalmNumber >= 148) {
    return { lxx: psalmNumber, mt: psalmNumber };
  }
  if (from === "LXX") {
    if (psalmNumber === 9) return { lxx: 9, mt: 9 };
    if (psalmNumber >= 10 && psalmNumber <= 112) return { lxx: psalmNumber, mt: psalmNumber + 1 };
    if (psalmNumber === 113) return { lxx: 113, mt: 114 };
    if (psalmNumber === 114 || psalmNumber === 115) return { lxx: psalmNumber, mt: 116 };
    if (psalmNumber >= 116 && psalmNumber <= 145) return { lxx: psalmNumber, mt: psalmNumber + 1 };
    return { lxx: psalmNumber, mt: 147 };
  } else {
    if (psalmNumber === 9 || psalmNumber === 10) return { lxx: 9, mt: psalmNumber };
    if (psalmNumber >= 11 && psalmNumber <= 113) return { lxx: psalmNumber - 1, mt: psalmNumber };
    if (psalmNumber === 114 || psalmNumber === 115) return { lxx: 113, mt: psalmNumber };
    if (psalmNumber === 116) return { lxx: 114, mt: 116 };
    if (psalmNumber >= 117 && psalmNumber <= 146) return { lxx: psalmNumber - 1, mt: psalmNumber };
    return { lxx: 146, mt: 147 };
  }
}

/**
 * Normalizes an OSIS verse reference (e.g. "PSA.109.1" in 77/LXX mode) to the canonical MT key
 * used by OpenBible.info datasets while preserving both LXX and MT references for display.
 */
export function normalizeOsisRef(
  rawRef: string,
  canon: CanonMode
): { canonicalRef: string; lxxRef: string; mtRef: string } {
  const clean = rawRef.trim().toUpperCase();
  const match = clean.match(/^PSA\.(\d+)\.(\d+)$/);
  if (!match) {
    return { canonicalRef: clean, lxxRef: clean, mtRef: clean };
  }
  const num = Number(match[1]);
  const verse = match[2];
  const mapped = mapPsalmReference(num, canon === 77 ? "LXX" : "MT");
  return {
    canonicalRef: `PSA.${mapped.mt}.${verse}`,
    lxxRef: `PSA.${mapped.lxx}.${verse}`,
    mtRef: `PSA.${mapped.mt}.${verse}`,
  };
}
