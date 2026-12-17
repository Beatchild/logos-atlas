"use client";

import React, { useState } from "react";
import {
  GEORGIAN_MASTERPIECES,
  GOSPEL_PARABLES,
  LORDS_PRAYER_LINES,
  MISUNDERSTOOD_PHRASES,
  REFLECTION_PAIRS,
} from "@/data/knowledge/gospel-living-guide";
import { NODE_BY_ID } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import { EverydayIdiomsGrid } from "./LivingCultureSection";
import { useAtlas } from "@/state/AtlasContext";

const PARABLE_PLATES: Record<string, { src: string; pos: string; captionKa: string; captionEn: string }> = {
  "prodigal-son": {
    src: "/plates/rembrandt-prodigal.jpg",
    pos: "center 26%",
    captionKa: "რემბრანდტი — „უძღები შვილის დაბრუნება“ (1669)",
    captionEn: "Rembrandt — Return of the Prodigal Son (1669)",
  },
  "good-samaritan": {
    src: "/plates/sermon-mount.jpg",
    pos: "center 28%",
    captionKa: "კარლ ბლოხი — „მთაზე ქადაგება“ (1877)",
    captionEn: "Carl Bloch — Sermon on the Mount (1877)",
  },
  sower: {
    src: "/plates/sower-painting.jpg",
    pos: "center 26%",
    captionKa: "ჟან-ფრანსუა მილე — „მთესველი“ (1850)",
    captionEn: "Jean-François Millet — The Sower (1850)",
  },
  "lost-sheep": {
    src: "/plates/kintsvisi-archangel.jpg",
    pos: "center 24%",
    captionKa: "ყინწვისის მთავარანგელოზი (XIII ს.)",
    captionEn: "Archangel of Kintsvisi (13th c.)",
  },
  "mustard-seed": {
    src: "/plates/sower-painting.jpg",
    pos: "center 38%",
    captionKa: "ჟან-ფრანსუა მილე — „მთესველი“ (1850)",
    captionEn: "Jean-François Millet — The Sower (1850)",
  },
  talents: {
    src: "/plates/gelati-gospels.jpg",
    pos: "center 30%",
    captionKa: "გელათის ოთხთავის მინიატურა (XII ს.)",
    captionEn: "Gelati Gospels Illuminated Leaf (12th c.)",
  },
  "pharisee-tax": {
    src: "/plates/rublev-trinity.jpg",
    pos: "center 26%",
    captionKa: "ანდრეი რუბლიოვი — „წმინდა სამება“ (XV ს.)",
    captionEn: "Andrei Rublev — The Holy Trinity (15th c.)",
  },
};

export function GospelLivingExplorer() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [sub, setSub] = useState<"parables" | "phrases" | "idioms" | "prayer">("parables");
  const [activeParableId, setActiveParableId] = useState<string>(GOSPEL_PARABLES[0].id);

  const activeParable =
    GOSPEL_PARABLES.find((p) => p.id === activeParableId) ?? GOSPEL_PARABLES[0];

  const jumpToNode = (nodeId: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(nodeId);
  };

  return (
    <section className="space-y-6">
      {/* Clean 3-Part Sub-Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13.5px] text-[var(--text-secondary)]">
          {sub === "parables"
            ? lang === "ka"
              ? "სახარების 7 ყველაზე ცნობილი იგავი — მოკლე ამბავი, ისტორიული სიურპრიზი და დღევანდელი აზრი."
              : "Seven iconic Gospel parables — the story, its 1st-century surprise, and what it means today."
            : sub === "phrases"
              ? lang === "ka"
                ? "10 ცნობილი ფრაზა, რომელსაც ხშირად კონტექსტის გარეშე და არასწორად ვიგებთ."
                : "Ten famous biblical phrases frequently misunderstood out of context."
              : sub === "idioms"
                ? lang === "ka"
                  ? "ყოველდღიური გამოთქმები, რომლებიც ბიბლიიდან მოდის და მსოფლიო ენის ნაწილად იქცა."
                  : "Everyday phrases we use constantly that originated in Scripture."
                : lang === "ka"
                  ? "„მამაო ჩვენო“ — 7 ფრაზის სიღრმე ორიგინალი ბერძნული სიტყვებითა და მამების ხედვით."
                  : "The Lord's Prayer — seven lines unpacked through Greek roots and the Church Fathers."}
        </p>

        <div className="inline-flex shrink-0 flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {(
            [
              ["parables", lang === "ka" ? "7 იგავი" : "7 Parables"],
              ["phrases", lang === "ka" ? "კონტექსტში" : "In Context"],
              ["idioms", lang === "ka" ? "ყოველდღიური ფრაზები" : "Everyday Idioms"],
              ["prayer", lang === "ka" ? "მამაო ჩვენო" : "Lord's Prayer"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSub(id)}
              className={`cursor-pointer whitespace-nowrap rounded-[5px] px-3 py-1 text-[12px] transition ${
                sub === id
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Seven Gospel Parables */}
      {sub === "parables" && (
        <div className="grid gap-6 lg:grid-cols-[0.38fr_0.62fr]">
          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:self-start">
            {GOSPEL_PARABLES.map((p) => {
              const selected = p.id === activeParable.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveParableId(p.id)}
                  className={`group flex w-full cursor-pointer items-baseline gap-3 px-4 py-3 text-left transition ${
                    selected
                      ? "bg-[var(--bg-canvas)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]/60 hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span
                    className={`font-mono-num text-[11px] font-semibold transition-transform duration-200 group-hover:translate-x-0.5 ${
                      selected ? "text-[var(--accent-bright)]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {p.number}
                  </span>
                  <span className={`text-[13.5px] transition-transform duration-200 group-hover:translate-x-1 ${selected ? "font-semibold" : ""}`}>
                    {p[lang].title}
                  </span>
                </button>
              );
            })}
          </div>

          <article
            key={activeParable.id}
            className="anim-drawer-reveal space-y-5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
          >
            {PARABLE_PLATES[activeParable.id] && (
              <figure className="mb-1">
                <div className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <img
                    src={PARABLE_PLATES[activeParable.id].src}
                    alt={lang === "ka" ? PARABLE_PLATES[activeParable.id].captionKa : PARABLE_PLATES[activeParable.id].captionEn}
                    style={{ objectPosition: PARABLE_PLATES[activeParable.id].pos }}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-1.5 flex items-baseline justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                  <span>
                    {lang === "ka" ? PARABLE_PLATES[activeParable.id].captionKa : PARABLE_PLATES[activeParable.id].captionEn}
                  </span>
                  <span className="font-mono-num text-[10px]">Public Domain</span>
                </figcaption>
              </figure>
            )}
            <div className="flex items-center justify-between gap-2 font-mono-num text-[11px] text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--accent-bright)]">
                {lang === "ka" ? `იგავი ${activeParable.number} / 07` : `PARABLE ${activeParable.number} / 07`}
              </span>
              <span>{activeParable.ref}</span>
            </div>

            <h3 className="font-display text-[25px] leading-tight font-semibold text-[var(--text-primary)]">
              {activeParable[lang].title}
            </h3>

            <p className="text-[15px] leading-[1.72] text-[var(--text-primary)]">
              {activeParable[lang].story}
            </p>

            <div className="grid gap-5 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2">
              <div className="border-l-2 border-[var(--accent)] pl-3.5">
                <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                  {lang === "ka" ? "რით გააოცა I საუკუნის მსმენელი" : "1ST-CENTURY SURPRISE"}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.64] text-[var(--text-secondary)]">
                  {activeParable[lang].shock}
                </p>
              </div>
              <div className="border-l border-[var(--border-hover)] pl-3.5">
                <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  {lang === "ka" ? "მამებისა და ხელოვნების ეხო" : "FATHERS & ART ECHO"}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.64] text-[var(--text-secondary)]">
                  {activeParable[lang].echo}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
              <p className="max-w-[54ch] text-[13.5px] font-medium text-[var(--text-primary)]">
                {activeParable[lang].today}
              </p>
              {NODE_BY_ID[activeParable.relatedNodeId] && (
                <button
                  type="button"
                  onClick={() => jumpToNode(activeParable.relatedNodeId)}
                  className="btn-outline h-[28px] px-2.5 text-[11.5px]"
                >
                  {NODE_BY_ID[activeParable.relatedNodeId][lang].shortName} →
                </button>
              )}
            </div>
          </article>
        </div>
      )}

      {/* 2. Ten Often-Misunderstood Phrases in Context */}
      {sub === "phrases" && (
        <div className="grid gap-4 md:grid-cols-2">
          {MISUNDERSTOOD_PHRASES.map((item) => {
            const loc = item[lang];
            return (
              <article
                key={item.id}
                className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                  <span className="font-semibold text-[var(--accent-bright)]">
                    {item.number} · {item.ref}
                  </span>
                  {item.originalTerm && <span>{item.originalTerm}</span>}
                </div>
                <h3 className="font-display mt-1.5 text-[19px] font-semibold text-[var(--text-primary)]">
                  {loc.phrase}
                </h3>

                <div className="mt-3.5 space-y-3">
                  <div className="border-l border-[var(--border-hover)] pl-3">
                    <div className="font-mono-num text-[9.5px] text-[var(--text-muted)] uppercase">
                      {lang === "ka" ? "ხშირი არასწორი გაგება" : "COMMON MISREADING"}
                    </div>
                    <p className="mt-0.5 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                      {loc.misreading}
                    </p>
                  </div>
                  <div className="border-l-2 border-[var(--accent)] pl-3">
                    <div className="font-mono-num text-[9.5px] text-[var(--accent-bright)] uppercase">
                      {lang === "ka" ? "რეალური კონტექსტი" : "ORIGINAL CONTEXT"}
                    </div>
                    <p className="mt-0.5 text-[13px] leading-[1.64] text-[var(--text-primary)]">
                      {loc.context}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 2b. Everyday Biblical Idioms */}
      {sub === "idioms" && <EverydayIdiomsGrid />}

      {/* 3. The Lord's Prayer — 7 Lines Unpacked */}
      {sub === "prayer" && (
        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {LORDS_PRAYER_LINES.map((item) => {
            const loc = item[lang];
            return (
              <li key={item.number} className="grid gap-4 p-5 md:grid-cols-[0.42fr_0.58fr]">
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {item.number} · {item.greekTerm}
                  </div>
                  <h3 className="font-serif-ed mt-1 text-[18px] leading-snug font-medium text-[var(--text-primary)]">
                    {loc.line}
                  </h3>
                </div>
                <div className="space-y-2">
                  <p className="text-[13.5px] leading-[1.68] text-[var(--text-primary)]">
                    {loc.meaning}
                  </p>
                  <p className="border-l border-[var(--border-hover)] pl-3 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                    {loc.fatherEcho}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

export function GeorgianMasterpiecesSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();

  const jumpToNode = (nodeId: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(nodeId);
  };

  return (
    <section className="border-t border-[var(--border-hairline)] pt-8">
      <div className="mb-5">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "ქართული მემკვიდრეობა · 5 შედევრი ახლოდან" : "GEORGIAN HERITAGE · 5 MASTERPIECES UP CLOSE"}
        </div>
        <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "როგორ საუბრობს ქართული კულტურა მსოფლიო აზროვნებასთან"
            : "How Georgian Culture Converses With World Thought"}
        </h2>
      </div>

      <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {GEORGIAN_MASTERPIECES.map((m, idx) => {
          const loc = m[lang];
          const plate = NODE_ARTWORKS[m.relatedNodeId];
          return (
            <article key={m.id} className="grid gap-5 p-5 md:grid-cols-[120px_0.34fr_0.66fr] md:items-start">
              {plate && (
                <div className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <img
                    src={plate.src}
                    alt={loc.title}
                    style={{ objectPosition: plate.objectPosition ?? "center 25%" }}
                    className="aspect-[4/3] w-full object-cover md:aspect-[4/5]"
                  />
                </div>
              )}
              <div>
                <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                  0{idx + 1} · {m.century}
                </div>
                <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                  {loc.title}
                </h3>
                <div className="mt-0.5 text-[12px] text-[var(--text-muted)]">{loc.author}</div>
              </div>
              <div className="space-y-2.5">
                <p className="text-[13.5px] leading-[1.68] text-[var(--text-primary)]">
                  {loc.coreIdea}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="max-w-[56ch] text-[12.5px] text-[var(--text-secondary)]">
                    {loc.whyGlobal}
                  </p>
                  {NODE_BY_ID[m.relatedNodeId] && (
                    <button
                      type="button"
                      onClick={() => jumpToNode(m.relatedNodeId)}
                      className="btn-outline h-[28px] shrink-0 px-2.5 text-[11.5px]"
                    >
                      {lang === "ka" ? "ატლასში →" : "In Atlas →"}
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function DailyReflectionStrip() {
  const { lang } = useAtlas();
  const [idx, setIdx] = useState(0);
  const pair = REFLECTION_PAIRS[idx] ?? REFLECTION_PAIRS[0];
  const loc = pair[lang];

  return (
    <section className="mt-8 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? `2-წუთიანი ფიქრის წყვილი · 0${idx + 1} / 0${REFLECTION_PAIRS.length} · ${loc.theme}`
            : `2-MINUTE REFLECTION · 0${idx + 1} / 0${REFLECTION_PAIRS.length} · ${loc.theme}`}
        </div>
        <button
          type="button"
          onClick={() => setIdx((prev) => (prev + 1) % REFLECTION_PAIRS.length)}
          className="btn-outline h-[28px] px-2.5 text-[11.5px]"
        >
          {lang === "ka" ? "შემდეგი წყვილი →" : "Next Pair →"}
        </button>
      </div>

      <div key={pair.id} className="anim-drawer-reveal mt-4 grid gap-5 md:grid-cols-2">
        <blockquote className="border-l-2 border-[var(--accent)] pl-3.5">
          <p className="font-serif-ed text-[15px] leading-[1.65] italic text-[var(--text-primary)]">
            {loc.scriptureQuote}
          </p>
          <footer className="font-mono-num mt-1.5 text-[11px] text-[var(--text-muted)]">
            — {loc.scriptureRef}
          </footer>
        </blockquote>

        <blockquote className="border-l border-[var(--border-hover)] pl-3.5">
          <p className="font-serif-ed text-[15px] leading-[1.65] italic text-[var(--text-primary)]">
            {loc.thinkerQuote}
          </p>
          <footer className="font-mono-num mt-1.5 text-[11px] text-[var(--text-muted)]">
            — {loc.thinkerName}
          </footer>
        </blockquote>
      </div>

      <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
        {loc.bridge}
      </p>
    </section>
  );
}
