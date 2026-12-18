import { describe, expect, it } from "vitest";
import {
  computeNextSrsState,
  exportNotesToMarkdown,
  isCardDue,
  type StudyNote,
} from "@/domain/studyNotebook";

describe("Personal Study Notebook & SM-2 Spaced Repetition", () => {
  it("computes SM-2 intervals for Again (1), Good (3), and Easy (5)", () => {
    const now = 1_700_000_000_000;
    const firstGood = computeNextSrsState(undefined, 3, now);
    expect(firstGood.repetitions).toBe(1);
    expect(firstGood.intervalDays).toBe(1);
    expect(isCardDue(firstGood, now)).toBe(false);
    expect(isCardDue(firstGood, now + 2 * 24 * 60 * 60 * 1000)).toBe(true);

    const secondGood = computeNextSrsState(firstGood, 3, now);
    expect(secondGood.repetitions).toBe(2);
    expect(secondGood.intervalDays).toBe(4);

    const thirdEasy = computeNextSrsState(secondGood, 5, now);
    expect(thirdEasy.repetitions).toBe(3);
    expect(thirdEasy.intervalDays).toBeGreaterThan(4);

    const resetAgain = computeNextSrsState(thirdEasy, 1, now);
    expect(resetAgain.repetitions).toBe(0);
    expect(resetAgain.intervalDays).toBe(1);
  });

  it("exports study notes to clean Markdown format", () => {
    const sample: StudyNote[] = [
      {
        id: "n1",
        title: "ფსალმუნი 22",
        reference: "PSA.22",
        body: "მწყემსის ფსალმუნი — სიმშვიდე შიშის დროს.",
        category: "bible",
        createdAt: 1700000000000,
        updatedAt: 1700000000000,
      },
    ];
    const md = exportNotesToMarkdown(sample, "ka");
    expect(md).toContain("# LOGOS ATLAS — პერსონალური სასწავლო რვეული");
    expect(md).toContain("## ფსალმუნი 22");
    expect(md).toContain("> **PSA.22**");
  });
});
