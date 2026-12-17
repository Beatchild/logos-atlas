"use client";

import React, { useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import {
  CULTURE_ECHOES,
  EMOTION_GUIDES,
  EVERYDAY_IDIOMS,
  FAMILY_DIALOGUES,
  HARD_QUESTIONS,
} from "@/data/knowledge/living-culture-content";
import { useAtlas } from "@/state/AtlasContext";

export function EverydayIdiomsGrid() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {EVERYDAY_IDIOMS.map((item) => {
        const loc = item[lang];
        return (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
          >
            <div>
              <div className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                {item.ref}
              </div>
              <h3 className="font-display mt-1 text-[19px] font-semibold text-[var(--text-primary)]">
                {loc.phrase}
              </h3>
              <p className="mt-2.5 text-[13px] leading-[1.64] text-[var(--text-secondary)]">
                {loc.origin}
              </p>
              <p className="mt-2 border-l-2 border-[var(--accent)] pl-3 text-[13px] leading-[1.6] text-[var(--text-primary)]">
                {loc.today}
              </p>
            </div>
            {NODE_BY_ID[item.relatedNodeId] && (
              <div className="mt-4 pt-2">
                <button
                  type="button"
                  onClick={() => jump(item.relatedNodeId)}
                  className="cursor-pointer font-mono-num text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {NODE_BY_ID[item.relatedNodeId][lang].shortName} →
                </button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

export function HardQuestionsSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [openId, setOpenId] = useState<string>(HARD_QUESTIONS[0].id);

  const active = HARD_QUESTIONS.find((q) => q.id === openId) ?? HARD_QUESTIONS[0];
  const loc = active[lang];
  const art = NODE_ARTWORKS[active.relatedNodeId];

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="border-t border-[var(--border-hairline)] pt-8">
      <div className="mb-5">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "8 ყველაზე გულწრფელი და რთული კითხვა · ტაბუების გარეშე"
            : "8 HONEST HARD QUESTIONS · WITHOUT TABOOS"}
        </div>
        <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "კითხვები, რომლებსაც ყველა მოაზროვნე ადამიანი სვამს"
            : "Questions Every Thinking Reader Asks"}
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:self-start">
          {HARD_QUESTIONS.map((q) => {
            const selected = q.id === active.id;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setOpenId(q.id)}
                className={`group flex w-full cursor-pointer items-baseline gap-3 px-4 py-3 text-left transition ${
                  selected
                    ? "bg-[var(--bg-canvas)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]/60 hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  className={`font-mono-num text-[11px] font-semibold ${
                    selected ? "text-[var(--accent-bright)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {q.number}
                </span>
                <span className={`text-[13.5px] leading-snug ${selected ? "font-semibold" : ""}`}>
                  {q[lang].question}
                </span>
              </button>
            );
          })}
        </div>

        <article
          key={active.id}
          className="anim-drawer-reveal space-y-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
        >
          {art && (
            <div className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
              <img
                src={art.src}
                alt={lang === "ka" ? art.titleKa : art.titleEn}
                style={{ objectPosition: art.objectPosition ?? "center 24%" }}
                className="aspect-[16/8] w-full object-cover"
              />
            </div>
          )}
          <h3 className="font-display text-[23px] leading-snug font-semibold text-[var(--text-primary)]">
            {loc.question}
          </h3>
          <p className="border-l-2 border-[var(--accent)] pl-3.5 text-[15px] leading-[1.72] text-[var(--text-primary)]">
            {loc.essence}
          </p>
          <div className="grid gap-4 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
            <div>
              <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                {lang === "ka" ? "წმინდა მამების ხედვა" : "CHURCH FATHERS"}
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.66] text-[var(--text-secondary)]">
                {loc.fathersView}
              </p>
            </div>
            <div>
              <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                {lang === "ka" ? "ფილოსოფია და მეცნიერება" : "PHILOSOPHY & SCIENCE"}
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.66] text-[var(--text-secondary)]">
                {loc.philosophyView}
              </p>
            </div>
          </div>
          {NODE_BY_ID[active.relatedNodeId] && (
            <div className="flex justify-end border-t border-[var(--border-hairline)] pt-3">
              <button
                type="button"
                onClick={() => jump(active.relatedNodeId)}
                className="btn-outline h-[28px] px-3 text-[11.5px]"
              >
                {NODE_BY_ID[active.relatedNodeId][lang].shortName} →
              </button>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}

export function FamilyDialoguesSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="border-t border-[var(--border-hairline)] pt-8">
      <div className="mb-5">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "ბავშვებისა და მშობლებისთვის · 2-წუთიანი სასაუბრო ამბები"
            : "FOR KIDS, PARENTS & CLASSROOMS · 2-MINUTE DIALOGUES"}
        </div>
        <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "წაიკითხე ერთად და იმსჯელე"
            : "Read Together & Spark a Conversation"}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {FAMILY_DIALOGUES.map((d) => {
          const loc = d[lang];
          const art = NODE_ARTWORKS[d.relatedNodeId];
          return (
            <article
              key={d.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div>
                <div className="flex items-center gap-3">
                  {art && (
                    <img
                      src={art.src}
                      alt={loc.title}
                      style={{ objectPosition: art.objectPosition ?? "center 20%" }}
                      className="h-12 w-12 shrink-0 rounded-[6px] border border-[var(--border-hairline)] object-cover"
                    />
                  )}
                  <div>
                    <div className="font-mono-num text-[10px] font-semibold text-[var(--accent-bright)]">
                      {d.number}
                    </div>
                    <h3 className="font-display text-[17.5px] leading-snug font-semibold text-[var(--text-primary)]">
                      {loc.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-[13.5px] leading-[1.68] text-[var(--text-secondary)]">
                  {loc.story}
                </p>
                <div className="mt-3.5 space-y-1.5 border-t border-[var(--border-hairline)] pt-3 text-[12.5px] text-[var(--text-primary)]">
                  <div className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "სასაუბრო კითხვები:" : "TALK ABOUT IT:"}
                  </div>
                  <p>• {loc.q1}</p>
                  <p>• {loc.q2}</p>
                </div>
              </div>
              {NODE_BY_ID[d.relatedNodeId] && (
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => jump(d.relatedNodeId)}
                    className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                  >
                    {NODE_BY_ID[d.relatedNodeId][lang].shortName} →
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function EmotionsPsychologySection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="mb-5 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "უდაბნოს მამების პრაქტიკული ფსიქოლოგია · 6 ემოცია"
            : "PRACTICAL PSYCHOLOGY OF THE DESERT FATHERS · 6 EMOTIONS"}
        </div>
        <h2 className="font-display mt-1 text-[25px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "როგორ მართავდნენ IV საუკუნის მოაზროვნეები შფოთვას, გადაღლას და ბრაზს"
            : "How 4th-Century Thinkers Handled Anxiety, Burnout & Anger"}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {EMOTION_GUIDES.map((g) => {
          const loc = g[lang];
          return (
            <article
              key={g.id}
              className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-[19px] font-semibold text-[var(--text-primary)]">
                  {loc.emotion}
                </h3>
                <span className="font-serif-ed text-[12px] italic text-[var(--accent-bright)]">
                  {g.greekTerm}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.64] text-[var(--text-primary)]">
                {loc.fathers}
              </p>
              <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                {loc.psychology}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5">
                <p className="text-[12px] font-medium text-[var(--text-primary)]">{loc.practice}</p>
                {NODE_BY_ID[g.relatedNodeId] && (
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(g.relatedNodeId);
                    }}
                    className="shrink-0 cursor-pointer font-mono-num text-[10.5px] text-[var(--accent-bright)] hover:underline"
                  >
                    →
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function CultureEchoesSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="mb-5 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "კინო და ლიტერატურა · სად იმალება ეს იდეები დღეს"
            : "CINEMA & LITERATURE · WHERE THESE IDEAS LIVE TODAY"}
        </div>
        <h2 className="font-display mt-1 text-[25px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "ტოლკინი, მატრიცა, ტარკოვსკი, დოსტოევსკი და მამარდაშვილი"
            : "Tolkien, The Matrix, Tarkovsky, Dostoevsky & Mamardashvili"}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CULTURE_ECHOES.map((c) => {
          const loc = c[lang];
          const art = NODE_ARTWORKS[c.relatedNodeId];
          return (
            <article
              key={c.id}
              className="flex flex-col overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
            >
              {art && (
                <img
                  src={art.src}
                  alt={loc.work}
                  style={{ objectPosition: art.objectPosition ?? "center 24%" }}
                  className="aspect-[16/9] w-full object-cover"
                />
              )}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                    {c.year} · {loc.creator}
                  </div>
                  <h3 className="font-display mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">
                    {loc.work}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.64] text-[var(--text-secondary)]">
                    {loc.hiddenCode}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5">
                  <span className="font-mono-num text-[10px] text-[var(--text-muted)]">
                    {loc.root}
                  </span>
                  {NODE_BY_ID[c.relatedNodeId] && (
                    <button
                      type="button"
                      onClick={() => {
                        setLens("atlas");
                        selectNode(c.relatedNodeId);
                      }}
                      className="shrink-0 cursor-pointer font-mono-num text-[10.5px] font-medium text-[var(--accent-bright)] hover:underline"
                    >
                      →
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
