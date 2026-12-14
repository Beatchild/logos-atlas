import { describe, expect, it } from "vitest";
import { CHRISTIANITY_THESES } from "@/data/knowledge/christianity-theses";
import {
  BEGINNER_FAQS,
  BEGINNER_READING_ROADMAP,
  CHRISTIAN_TRADITIONS,
} from "@/data/knowledge/beginner-guide";
import {
  GEORGIAN_MASTERPIECES,
  GOSPEL_PARABLES,
  LORDS_PRAYER_LINES,
  MISUNDERSTOOD_PHRASES,
  REFLECTION_PAIRS,
} from "@/data/knowledge/gospel-living-guide";
import { NODE_BY_ID } from "@/data/knowledge";

describe("Beginner Theses & Guide data integrity", () => {
  it("contains 12 complete bilingual theses with valid Atlas node references", () => {
    expect(CHRISTIANITY_THESES).toHaveLength(12);
    for (const thesis of CHRISTIANITY_THESES) {
      expect(thesis.ka.question.length).toBeGreaterThan(10);
      expect(thesis.ka.thesis.length).toBeGreaterThan(20);
      expect(thesis.ka.explanation.length).toBeGreaterThan(40);
      expect(thesis.ka.myth.length).toBeGreaterThan(10);
      expect(thesis.ka.reality.length).toBeGreaterThan(10);
      expect(thesis.en.question.length).toBeGreaterThan(10);
      expect(thesis.en.thesis.length).toBeGreaterThan(20);
      expect(thesis.relatedNodes.length).toBeGreaterThan(0);
      for (const nid of thesis.relatedNodes) {
        expect(NODE_BY_ID[nid], `Missing thesis node: ${nid}`).toBeDefined();
      }
    }
  });

  it("validates 5-step beginner reading roadmap, 3 traditions, and 6 FAQs", () => {
    expect(BEGINNER_READING_ROADMAP).toHaveLength(5);
    for (const step of BEGINNER_READING_ROADMAP) {
      expect(NODE_BY_ID[step.nodeId], `Missing roadmap node: ${step.nodeId}`).toBeDefined();
      expect(step.ka.whyFirst.length).toBeGreaterThan(20);
      expect(step.en.whyFirst.length).toBeGreaterThan(20);
    }

    expect(CHRISTIAN_TRADITIONS).toHaveLength(3);
    for (const tr of CHRISTIAN_TRADITIONS) {
      expect(tr.ka.coreEmphasis.length).toBeGreaterThan(20);
      expect(tr.en.coreEmphasis.length).toBeGreaterThan(20);
    }

    expect(BEGINNER_FAQS).toHaveLength(6);
    for (const faq of BEGINNER_FAQS) {
      expect(NODE_BY_ID[faq.relatedNodeId], `Missing FAQ node: ${faq.relatedNodeId}`).toBeDefined();
      expect(faq.ka.shortAnswer.length).toBeGreaterThan(10);
      expect(faq.en.shortAnswer.length).toBeGreaterThan(10);
    }
  });

  it("validates 7 parables, 10 phrases in context, 7 prayer lines, 5 Georgian masterpieces, and 8 reflection pairs", () => {
    expect(GOSPEL_PARABLES).toHaveLength(7);
    for (const p of GOSPEL_PARABLES) {
      expect(NODE_BY_ID[p.relatedNodeId], `Missing parable node: ${p.relatedNodeId}`).toBeDefined();
      expect(p.ka.shock.length).toBeGreaterThan(20);
      expect(p.en.shock.length).toBeGreaterThan(20);
    }

    expect(MISUNDERSTOOD_PHRASES).toHaveLength(10);
    for (const ph of MISUNDERSTOOD_PHRASES) {
      expect(ph.ka.context.length).toBeGreaterThan(20);
      expect(ph.en.context.length).toBeGreaterThan(20);
    }

    expect(LORDS_PRAYER_LINES).toHaveLength(7);
    for (const line of LORDS_PRAYER_LINES) {
      expect(line.ka.meaning.length).toBeGreaterThan(20);
      expect(line.en.meaning.length).toBeGreaterThan(20);
    }

    expect(GEORGIAN_MASTERPIECES).toHaveLength(5);
    for (const m of GEORGIAN_MASTERPIECES) {
      expect(NODE_BY_ID[m.relatedNodeId], `Missing Georgian node: ${m.relatedNodeId}`).toBeDefined();
      expect(m.ka.coreIdea.length).toBeGreaterThan(20);
    }

    expect(REFLECTION_PAIRS).toHaveLength(8);
    for (const pair of REFLECTION_PAIRS) {
      expect(pair.ka.bridge.length).toBeGreaterThan(20);
      expect(pair.en.bridge.length).toBeGreaterThan(20);
    }
  });
});
