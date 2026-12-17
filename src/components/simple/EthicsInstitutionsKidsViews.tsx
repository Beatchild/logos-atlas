"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  CHRISTIAN_INSTITUTIONS_BIRTH,
  KIDS_5MIN_STORIES,
  LIFE_ETHICS_GUIDE,
} from "@/data/knowledge/ethics-institutions-kids-stories";

/** 4. Eight Real-Life Ethical Guides — for DebatesAndEssaysView -> concepts */
export function LifeEthicsGuideSection() {
  const { lang, selectNode, setLens } = useAtlas();

  return (
    <section className="space-y-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "პრაქტიკული ქრისტიანული ეთიკა · 8 ყოველდღიური თემა"
            : "Practical Christian Ethics · 8 Everyday Themes"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "ფული, შრომა, დასვენება, საზღვრები და ტექნოლოგია"
            : "Money, Work, Rest, Boundaries & Attention"}
        </h2>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {LIFE_ETHICS_GUIDE.map((item) => {
          const loc = item[lang];
          return (
            <article
              key={item.id}
              className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="font-semibold text-[var(--accent-bright)]">{item.number}</span>
                  <span className="text-[var(--text-muted)]">{loc.keySource}</span>
                </div>
                <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                  {loc.topic}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {loc.ancientWisdom}
                </p>
                <p className="mt-2 border-l-2 border-[var(--accent)] pl-2.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                  {loc.modernApplication}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(item.relatedNodeId);
                }}
                className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
              >
                {lang === "ka" ? "ატლასში →" : "Open in Atlas →"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** 5. Six World Institutions Born from Christian Monasteries & Churches — for ArtifactsView -> archaeology */
export function ChristianInstitutionsSection() {
  const { lang, selectNode, setLens } = useAtlas();

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ცივილიზაციის ინსტიტუტები · IV–XVI საუკუნეები"
            : "Institutions of Civilization · 4th–16th Centuries"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "საავადმყოფოები, უნივერსიტეტები და ბიბლიოთეკები: საიდან დაიწყო?"
            : "Hospitals, Libraries & Universities: Where Modern Institutions Began"}
        </h2>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {CHRISTIAN_INSTITUTIONS_BIRTH.map((inst) => {
          const loc = inst[lang];
          return (
            <article
              key={inst.id}
              className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="font-semibold text-[var(--accent-bright)]">{inst.year}</span>
                  <span className="truncate text-[var(--text-muted)]">{inst.place}</span>
                </div>
                <h3 className="font-display mt-1.5 text-[17.5px] leading-snug font-semibold text-[var(--text-primary)]">
                  {loc.institution}
                </h3>
                <div className="mt-1 text-[11.5px] font-medium text-[var(--text-muted)]">
                  {loc.founder}
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.62] text-[var(--text-primary)]">
                  {loc.whatChanged}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(inst.relatedNodeId);
                }}
                className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
              >
                {lang === "ka" ? "ატლასში →" : "Open in Atlas →"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** 6. Ten 5-Minute Evening Stories for Children & Families — for SimpleAtlasView */
export function KidsFiveMinStoriesSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [selectedId, setSelectedId] = useState<string>(KIDS_5MIN_STORIES[0].id);
  const current = KIDS_5MIN_STORIES.find((s) => s.id === selectedId) ?? KIDS_5MIN_STORIES[0];
  const loc = current[lang];

  return (
    <section className="space-y-4 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="space-y-1 border-b border-[var(--border-hairline)] pb-3.5">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ბავშვებისა და ოჯახებისთვის · 10 საღამოს ამბავი (5 წთ)"
            : "For Children & Families · 10 Five-Minute Evening Stories"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka" ? "10 დიდი ამბავი 5 წუთში — კითხვებით ოჯახისთვის" : "10 Great Stories in 5 Minutes"}
        </h2>
      </div>

      {/* 10 Story Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {KIDS_5MIN_STORIES.map((s) => {
          const active = s.id === current.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={`tactile-press cursor-pointer rounded-[6px] border px-2.5 py-1.5 text-[11.5px] ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="font-mono-num mr-1 text-[10px] text-[var(--accent-bright)]">
                {s.number}
              </span>
              {s[lang].title.split(" — ")[0]}
            </button>
          );
        })}
      </div>

      <article
        key={current.id}
        className="editorial-enter rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
            {current.number} / 10 · {current.readTime}
          </span>
          <button
            type="button"
            onClick={() => {
              setLens("atlas");
              selectNode(current.relatedNodeId);
            }}
            className="tactile-press cursor-pointer font-mono-num text-[10.5px] text-[var(--accent-bright)] hover:underline"
          >
            {lang === "ka" ? "ატლასში →" : "Open in Atlas →"}
          </button>
        </div>

        <h3 className="font-display mt-1.5 text-[20px] font-semibold text-[var(--text-primary)]">
          {loc.title}
        </h3>
        <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[var(--text-primary)]">
          {loc.story}
        </p>

        <div className="mt-4 grid gap-3 border-t border-[var(--border-hairline)] pt-3.5 md:grid-cols-2">
          <div className="rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
              {lang === "ka" ? "სასაუბრო კითხვა #1" : "Family Question #1"}
            </div>
            <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">
              {loc.question1}
            </p>
          </div>
          <div className="rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
              {lang === "ka" ? "სასაუბრო კითხვა #2" : "Family Question #2"}
            </div>
            <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">
              {loc.question2}
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
