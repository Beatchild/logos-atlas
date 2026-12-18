"use client";

import React, { useState } from "react";
import {
  EXISTENTIAL_QUESTIONS_20,
  GREAT_DEBATES_12,
} from "@/data/knowledge/great-debates-and-questions";
import { useAtlas } from "@/state/AtlasContext";

export function GreatDebatesAndQuestionsView() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [mode, setMode] = useState<"debates" | "questions">("debates");
  const [activeDebateId, setActiveDebateId] = useState<string>(GREAT_DEBATES_12[0].id);
  const [activeQuestionId, setActiveQuestionId] = useState<string>(EXISTENTIAL_QUESTIONS_20[0].id);

  const debate =
    GREAT_DEBATES_12.find((d) => d.id === activeDebateId) ?? GREAT_DEBATES_12[0];
  const question =
    EXISTENTIAL_QUESTIONS_20.find((q) => q.id === activeQuestionId) ??
    EXISTENTIAL_QUESTIONS_20[0];

  const openAtlasNode = (nodeId: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(nodeId);
  };

  return (
    <section
      id="great-debates-and-questions"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      {/* Editorial Header + Mode Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "იდეათა დიალოგი · 12 დიდი დებატი · 20 მარადიული კითხვა"
              : "Dialogue of Ideas · 12 Great Debates · 20 Existential Questions"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "დიდი დებატები და მარადიული კითხვების გზამკვლევი"
              : "Great Debates & 20 Timeless Human Questions"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "შეადარე კაცობრიობის 12 უმთავრესი ინტელექტუალური კამათი ან ნახე 4 ხმის პასუხი (ბიბლია, მამა, ფილოსოფოსი, ქართველი მოაზროვნე) 20 მარადიულ კითხვაზე."
              : "Compare 12 pivotal intellectual debates or explore four distinct voices (Scripture, Church Father, Philosopher, Georgian Thinker) on 20 eternal questions."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            data-active={mode === "debates" ? "true" : "false"}
            onClick={() => setMode("debates")}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "12 დიდი დებატი" : "12 Great Debates"}
          </button>
          <button
            type="button"
            data-active={mode === "questions" ? "true" : "false"}
            onClick={() => setMode("questions")}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "20 მარადიული კითხვა" : "20 Existential Questions"}
          </button>
        </div>
      </div>

      {/* MODE 1: 12 Great Debates */}
      {mode === "debates" && (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Selector List */}
          <div className="max-h-[480px] divide-y divide-[var(--border-hairline)] overflow-y-auto pr-2 lg:col-span-4">
            {GREAT_DEBATES_12.map((d, idx) => {
              const isActive = d.id === debate.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveDebateId(d.id)}
                  className={`block w-full py-3 text-left transition-colors ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                  }`}
                >
                  <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                    {String(idx + 1).padStart(2, "0")} · {d.era}
                  </div>
                  <div className={`mt-0.5 text-[14px] ${isActive ? "font-semibold" : "font-medium"}`}>
                    {lang === "ka" ? d.titleKa : d.titleEn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Comparative Debate Spread */}
          <div className="border-t border-[var(--border-hairline)] pt-6 lg:col-span-8 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <div className="font-mono-num text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
              {debate.era}
            </div>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--text-primary)] md:text-[28px]">
              {lang === "ka" ? debate.titleKa : debate.titleEn}
            </h3>
            <p className="mt-1.5 text-[14.5px] text-[var(--text-secondary)]">
              {lang === "ka" ? debate.questionKa : debate.questionEn}
            </p>

            {/* Two-Side Comparison Split */}
            <div className="mt-6 grid grid-cols-1 gap-6 border-y border-[var(--border-hairline)] py-5 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[var(--border-hairline)]">
              <div className="md:pr-6">
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {lang === "ka" ? "პოზიცია A" : "Position A"}
                </div>
                <h4 className="mt-1 font-serif text-[17px] font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? debate.sideAKa : debate.sideAEn}
                </h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? debate.argAKa : debate.argAEn}
                </p>
                <button
                  type="button"
                  onClick={() => openAtlasNode(debate.nodeAId)}
                  className="btn-ed-ghost -ml-2 mt-3 h-7 px-2 text-xs text-[var(--accent)]"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>

              <div className="md:pl-6">
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {lang === "ka" ? "პოზიცია B" : "Position B"}
                </div>
                <h4 className="mt-1 font-serif text-[17px] font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? debate.sideBKa : debate.sideBEn}
                </h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? debate.argBKa : debate.argBEn}
                </p>
                <button
                  type="button"
                  onClick={() => openAtlasNode(debate.nodeBId)}
                  className="btn-ed-ghost -ml-2 mt-3 h-7 px-2 text-xs text-[var(--accent)]"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>
            </div>

            {/* Synthesis */}
            <div className="mt-5">
              <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                {lang === "ka" ? "სინთეზი და დასკვნა" : "Synthesis & Takeaway"}
              </div>
              <p className="mt-1.5 border-l-2 border-[var(--accent-border)] pl-4 font-serif text-[15.5px] leading-relaxed text-[var(--text-primary)]">
                {lang === "ka" ? debate.synthesisKa : debate.synthesisEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: 20 Existential Questions (4 Voices on One Spread) */}
      {mode === "questions" && (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Questions Index */}
          <div className="max-h-[500px] divide-y divide-[var(--border-hairline)] overflow-y-auto pr-2 lg:col-span-4">
            {EXISTENTIAL_QUESTIONS_20.map((q) => {
              const isActive = q.id === question.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveQuestionId(q.id)}
                  className={`block w-full py-3 text-left transition-colors ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                  }`}
                >
                  <span className="font-mono-num mr-2 text-[11px] text-[var(--text-muted)]">
                    {q.num}
                  </span>
                  <span className={`text-[13.5px] ${isActive ? "font-semibold" : "font-medium"}`}>
                    {lang === "ka" ? q.questionKa : q.questionEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 4-Voice Synthesis Spread */}
          <div className="border-t border-[var(--border-hairline)] pt-6 lg:col-span-8 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <div className="font-mono-num text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
              {lang === "ka" ? `კითხვა ${question.num} / 20 · 4 ხმა` : `Question ${question.num} / 20 · 4 Voices`}
            </div>
            <h3 className="mt-1.5 font-serif text-2xl font-medium text-[var(--text-primary)] md:text-[28px]">
              {lang === "ka" ? question.questionKa : question.questionEn}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* 1. Bible */}
              <div className="border-t border-[var(--border-hairline)] pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                    {lang === "ka" ? "01 · ბიბლია" : "01 · Scripture"}
                  </span>
                  <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                    {lang === "ka" ? question.bibleRefKa : question.bibleRefEn}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                  {lang === "ka" ? question.bibleVoiceKa : question.bibleVoiceEn}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSimpleMode(false);
                    setLens("reading");
                  }}
                  className="btn-ed-ghost -ml-2 mt-2 h-7 px-2 text-xs"
                >
                  {lang === "ka" ? "გახსენი ბიბლიაში" : "Read in Bible"}
                </button>
              </div>

              {/* 2. Church Father */}
              <div className="border-t border-[var(--border-hairline)] pt-4">
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                  {lang === "ka" ? "02 · ეკლესიის მამა" : "02 · Church Father"}
                </div>
                <div className="mt-0.5 font-serif text-[15px] font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? question.fatherKa : question.fatherEn}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? question.fatherVoiceKa : question.fatherVoiceEn}
                </p>
                <button
                  type="button"
                  onClick={() => openAtlasNode(question.fatherNodeId)}
                  className="btn-ed-ghost -ml-2 mt-2 h-7 px-2 text-xs"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>

              {/* 3. Philosopher */}
              <div className="border-t border-[var(--border-hairline)] pt-4">
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                  {lang === "ka" ? "03 · ფილოსოფია და ხელოვნება" : "03 · Philosophy & Art"}
                </div>
                <div className="mt-0.5 font-serif text-[15px] font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? question.philosopherKa : question.philosopherEn}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? question.philosopherVoiceKa : question.philosopherVoiceEn}
                </p>
                <button
                  type="button"
                  onClick={() => openAtlasNode(question.philosopherNodeId)}
                  className="btn-ed-ghost -ml-2 mt-2 h-7 px-2 text-xs"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>

              {/* 4. Georgian Thinker */}
              <div className="border-t border-[var(--border-hairline)] pt-4">
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                  {lang === "ka" ? "04 · ქართული აზროვნება" : "04 · Georgian Voice"}
                </div>
                <div className="mt-0.5 font-serif text-[15px] font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? question.georgianKa : question.georgianEn}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? question.georgianVoiceKa : question.georgianVoiceEn}
                </p>
                <button
                  type="button"
                  onClick={() => openAtlasNode(question.georgianNodeId)}
                  className="btn-ed-ghost -ml-2 mt-2 h-7 px-2 text-xs"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
