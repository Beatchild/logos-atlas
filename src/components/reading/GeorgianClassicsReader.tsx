"use client";

import React, { useState } from "react";
import { GEORGIAN_SACRED_CLASSICS } from "@/data/knowledge/georgian-hagiography-reader";
import { useAtlas } from "@/state/AtlasContext";

const CLASSIC_PLATES: Record<string, string> = {
  shushanik: "/plates/st-nino-icon.jpg",
  "abo-tbileli": "/plates/svetitskhoveli.jpg",
  "grigol-khandzteli": "/plates/alaverdi-monastery.jpg",
  "ioane-zosime": "/plates/sinai-monastery.jpg",
  "galobani-sinanulisani": "/plates/gelati-monastery.jpg",
  vepkhistqaosani: "/plates/rustaveli-fresco.jpg",
  "evstati-mtskheteli": "/plates/bolnisi-sioni.jpg",
  "serapion-zarzmeli": "/plates/alaverdi-monastery.jpg",
  "sulkhan-saba": "/plates/sulkhan-saba.jpg",
  "davit-guramishvili": "/plates/gelati-gospels.jpg",
  "ilia-gandegili": "/plates/ilia-chavchavadze.jpg",
  "vazha-stumar-maspindzeli": "/plates/kintsvisi-archangel.jpg",
};

export function GeorgianClassicsReader() {
  const { lang, setLens, selectNode } = useAtlas();
  const [activeId, setActiveId] = useState<string>(GEORGIAN_SACRED_CLASSICS[0].id);

  const activeWork =
    GEORGIAN_SACRED_CLASSICS.find((w) => w.id === activeId) ?? GEORGIAN_SACRED_CLASSICS[0];

  return (
    <section
      id="reading-georgian-classics"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
          {lang === "ka"
            ? "ქართული სასულიერო ლიტერატურა · V–XX სს. · 24 საეტაპო ძეგლი"
            : "Georgian Sacred Classics · 5th–20th c. · 24 Landmark Texts"}
        </p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
          {lang === "ka"
            ? "ქართული ჰაგიოგრაფიისა და პოეზიის მკითხველი"
            : "Georgian Hagiography & Sacred Classics Reader"}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ძველი ქართული დედანი, თანამედროვე განმარტება და ბიბლიური ექო — შუშანიკის წამებიდან ვეფხისტყაოსნამდე და XX საუკუნემდე."
            : "Classical Old Georgian originals alongside modern commentary and biblical echoes—from Shushanik to Rustaveli and the 20th century."}
        </p>
      </div>

      {/* Work Selector Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {GEORGIAN_SACRED_CLASSICS.map((work) => {
          const isActive = work.id === activeWork.id;
          return (
            <button
              key={work.id}
              type="button"
              data-active={isActive ? "true" : "false"}
              onClick={() => setActiveId(work.id)}
              className="btn-ed-chip"
            >
              <span>
                {lang === "ka" ? work.titleKa.split(" · ")[0] : work.titleEn.split(" · ")[0]}
              </span>
              <span className="font-mono-num ml-1.5 text-[10.5px] opacity-70">{work.year}</span>
            </button>
          );
        })}
      </div>

      {/* Active Classic Reading Plate */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Original Old Georgian Text */}
        <div className="space-y-5 lg:col-span-7">
          {CLASSIC_PLATES[activeWork.id] && (
            <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)]">
              <img
                src={CLASSIC_PLATES[activeWork.id]}
                alt={lang === "ka" ? activeWork.titleKa : activeWork.titleEn}
                className="h-44 w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
            </div>
          )}

          <div className="border-b border-[var(--border-hairline)] pb-3">
            <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
              {lang === "ka" ? activeWork.titleKa : activeWork.titleEn}
            </h3>
            <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
              {lang === "ka" ? activeWork.authorKa : activeWork.authorEn} · {activeWork.year} ·{" "}
              {lang === "ka" ? activeWork.placeKa : activeWork.placeEn}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
              {lang === "ka" ? "ძველი ქართული დედანი" : "Classical Old Georgian Original"}
            </p>
            <blockquote className="mt-2 border-l-2 border-[var(--accent)] pl-4 font-serif text-base leading-relaxed text-[var(--text-primary)] md:text-lg">
              {activeWork.originalOldKa}
            </blockquote>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
              {lang === "ka" ? "თანამედროვე შინაარსი (მარტივად)" : "English Translation & Context"}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {lang === "ka" ? activeWork.modernKa : activeWork.english}
            </p>
          </div>
        </div>

        {/* Right: Theological & Cultural Significance + Atlas Jump */}
        <div className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
              {lang === "ka" ? "რატომ არის გარდამტეხი?" : "Why This Text Matters"}
            </p>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--text-primary)]">
              {lang === "ka" ? activeWork.insightKa : activeWork.insightEn}
            </p>

            <div className="mt-4 border-t border-[var(--border-hairline)] pt-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                {lang === "ka" ? "ინგლისური პარალელი" : "Georgian Summary"}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {lang === "ka" ? activeWork.english : activeWork.modernKa}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
            <span className="font-mono-num text-[11.5px] text-[var(--text-muted)]">
              {lang === "ka" ? "ბიბლიური ექო:" : "Biblical echo:"}{" "}
              <strong className="text-[var(--accent)]">{activeWork.bibleEchoRef}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(activeWork.relatedNodeId);
              }}
              className="btn-ed-primary"
            >
              {lang === "ka" ? "ატლასზე გახსნა →" : "Open in Atlas →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
