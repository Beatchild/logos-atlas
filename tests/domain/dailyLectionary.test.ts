import { describe, expect, it } from "vitest";
import { getDailyLectionary, getDayOfYear } from "@/domain/dailyLectionary";

describe("dailyLectionary domain", () => {
  it("detects major Georgian and Orthodox fixed feasts accurately", () => {
    const ninooba = getDailyLectionary(new Date(2026, 0, 27)); // Jan 27
    expect(ninooba.isMajorFeast).toBe(true);
    expect(ninooba.feastOrSaintKa).toContain("ნინო");

    const svetitskhovloba = getDailyLectionary(new Date(2026, 9, 14)); // Oct 14
    expect(svetitskhovloba.isMajorFeast).toBe(true);
    expect(svetitskhovloba.feastOrSaintKa).toContain("სვეტიცხოვლობა");
  });

  it("returns valid Gospel, Epistle, and Psalm readings with commentary titles for any day", () => {
    const entry = getDailyLectionary(new Date(2026, 11, 18));
    expect(entry.gospel.bookCode).toMatch(/^(MAT|MRK|LUK|JHN)$/);
    expect(entry.gospel.titleKa.length).toBeGreaterThan(3);
    expect(entry.epistle.chapter).toBeGreaterThanOrEqual(1);
    expect(entry.psalm.bookCode).toBe("PSA");
    expect(entry.psalm.chapter).toBeGreaterThanOrEqual(1);
    expect(entry.psalm.chapter).toBeLessThanOrEqual(150);
    expect(entry.reflectionKa.length).toBeGreaterThan(10);
  });

  it("computes deterministic day-of-year values", () => {
    expect(getDayOfYear(new Date(2026, 0, 1))).toBe(1);
    expect(getDayOfYear(new Date(2026, 11, 31))).toBe(365);
  });
});
