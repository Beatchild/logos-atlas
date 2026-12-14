"use client";

import React, { useState } from "react";
import {
  BEGINNER_FAQS,
  BEGINNER_READING_ROADMAP,
  CHRISTIAN_TRADITIONS,
} from "@/data/knowledge/beginner-guide";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

export function BeginnerRoadmapAndFaq({
  section = "all",
}: {
  section?: "all" | "roadmap" | "faq";
}) {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [openFaqId, setOpenFaqId] = useState<string>(BEGINNER_FAQS[0].id);

  const jumpToNode = (nodeId: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(nodeId);
  };

  return (
    <div className="space-y-12">
      {/* 1. Where to Start Reading? (5-Step Practical Roadmap) */}
      {(section === "all" || section === "roadmap") && (
      <>
      <section id="simple-roadmap" className="scroll-mt-8 border-b border-[var(--border-hairline)] pb-10">
        <div className="mb-5">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "პრაქტიკული მარშრუტი · 5 ნაბიჯი" : "PRACTICAL ROADMAP · 5 STEPS"}
          </div>
          <h2 className="font-display mt-1 text-[26px] leading-tight font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "საიდან დავიწყო ბიბლიისა და მამების კითხვა?"
              : "Where Should a Beginner Start Reading?"}
          </h2>
          <p className="mt-1 max-w-[62ch] text-[13.5px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "ბევრი ადამიანი პირველ გვერდზე ჩერდება — ეს 5 ნაბიჯი ყველაზე ბუნებრივ და საინტერესო გზას გაჩვენებს."
              : "Many readers get stuck trying to read cover-to-cover. These five steps offer the clearest path in."}
          </p>
        </div>

        <ol className="grid divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] md:grid-cols-5 md:divide-x md:divide-y-0">
          {BEGINNER_READING_ROADMAP.map((item) => {
            const loc = item[lang];
            const hasNode = Boolean(NODE_BY_ID[item.nodeId]);
            return (
              <li key={item.step} className="flex flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between font-mono-num text-[10.5px]">
                    <span className="font-semibold text-[var(--accent-bright)]">{item.step}</span>
                    <span className="text-[var(--text-muted)]">
                      {lang === "ka" ? item.durationKa : item.durationEn}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[14.5px] leading-snug font-semibold text-[var(--text-primary)]">
                    {loc.title}
                  </h3>
                  <div className="font-mono-num mt-1 text-[11px] text-[var(--accent-bright)]">
                    {loc.whereToStart}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                    {loc.whyFirst}
                  </p>
                </div>

                {hasNode && (
                  <button
                    type="button"
                    onClick={() => jumpToNode(item.nodeId)}
                    className="mt-4 cursor-pointer self-start border-b border-[var(--border-hover)] pb-0.5 font-mono-num text-[11px] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
                  >
                    {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* 2. Three Great Traditions in 60 Seconds */}
      <section className="border-b border-[var(--border-hairline)] pb-10">
        <div className="mb-5">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "60 წამში · ისტორიული რუკა" : "IN 60 SECONDS · HISTORIC MAP"}
          </div>
          <h2 className="font-display mt-1 text-[26px] leading-tight font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "სამი დიდი ქრისტიანული ტრადიცია — რა აერთიანებს და რით განსხვავდებიან"
              : "Three Historic Christian Traditions — Shared Core & Emphases"}
          </h2>
          <p className="mt-1 max-w-[66ch] text-[13.5px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "სამივე იზიარებს ერთ ბიბლიას, ნიკეის მრწამსს და ქრისტეს ცენტრალურობას — განსხვავება ისტორიულ აქცენტებსა და ლიტურგიულ ენაშია."
              : "All three share Scripture, the Nicene Creed, and the centrality of Christ — differing mainly in historical emphasis and worship language."}
          </p>
        </div>

        <div className="grid divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {CHRISTIAN_TRADITIONS.map((tr) => {
            const loc = tr[lang];
            return (
              <div key={tr.id} className="p-5">
                <div className="font-mono-num text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                  {loc.anchor}
                </div>
                <h3 className="font-display mt-1 text-[21px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>

                <dl className="mt-4 space-y-3 text-[13px]">
                  <div>
                    <dt className="font-mono-num text-[10px] text-[var(--accent-bright)] uppercase">
                      {lang === "ka" ? "მთავარი აქცენტი" : "CORE EMPHASIS"}
                    </dt>
                    <dd className="mt-0.5 leading-[1.6] text-[var(--text-primary)]">
                      {loc.coreEmphasis}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                      {lang === "ka" ? "ღვთისმსახურება და ხელოვნება" : "WORSHIP & ART"}
                    </dt>
                    <dd className="mt-0.5 leading-[1.6] text-[var(--text-secondary)]">
                      {loc.worshipStyle}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                      {lang === "ka" ? "საკვანძო მოაზროვნეები" : "KEY THINKERS"}
                    </dt>
                    <dd className="mt-0.5 leading-[1.55] text-[var(--text-secondary)]">
                      {loc.keyThinkers}
                    </dd>
                  </div>
                </dl>
              </div>
            );
          })}
        </div>
      </section>
      </>
      )}

      {/* 3. Six Honest Questions for Beginners & Skeptics */}
      {(section === "all" || section === "faq") && (
      <section id="simple-faq" className="scroll-mt-8">
        <div className="mb-5">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "გულწრფელი კითხვები · ტაბუს გარეშე" : "HONEST QUESTIONS · NO TABOOS"}
          </div>
          <h2 className="font-display mt-1 text-[26px] leading-tight font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "6 კითხვა, რომელსაც დამწყები ყველაზე ხშირად სვამს"
              : "6 Questions Beginners & Skeptics Ask Most"}
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {BEGINNER_FAQS.map((faq, idx) => {
            const open = openFaqId === faq.id;
            const loc = faq[lang];
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(open ? "" : faq.id)}
                  aria-expanded={open}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[var(--bg-canvas)]/70"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">
                      0{idx + 1}
                    </span>
                    <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                      {loc.question}
                    </span>
                  </div>
                  <span className="font-mono-num shrink-0 text-[16px] text-[var(--text-muted)]">
                    {open ? "−" : "+"}
                  </span>
                </button>

                {open && (
                  <div className="anim-drawer-reveal border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 pl-12">
                    <p className="text-[14.5px] font-medium text-[var(--text-primary)]">
                      {loc.shortAnswer}
                    </p>
                    <p className="mt-2 max-w-[74ch] text-[13.5px] leading-[1.7] text-[var(--text-secondary)]">
                      {loc.detail}
                    </p>
                    {NODE_BY_ID[faq.relatedNodeId] && (
                      <button
                        type="button"
                        onClick={() => jumpToNode(faq.relatedNodeId)}
                        className="mt-3 cursor-pointer border-b border-[var(--border-hover)] pb-0.5 font-mono-num text-[11.5px] text-[var(--accent-bright)] hover:border-[var(--accent)]"
                      >
                        {lang === "ka" ? "იხილე წყარო ატლასში →" : "Inspect source in Atlas →"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      )}
    </div>
  );
}
