"use client";

import React, { useEffect, useMemo, useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import {
  ANNOTATED_PRAYERS,
  ASSYRIAN_FATHERS,
  CHRISTIAN_GLOSSARY,
  CURATED_STUDY_TRACKS,
  ECUMENICAL_COUNCILS,
  HOLY_WEEK_GUIDE,
  type AnnotatedPrayer,
  type AssyrianFather,
  type GlossaryEntry,
} from "@/data/knowledge/christian-grand-expansion";
import { useAtlas } from "@/state/AtlasContext";

const STUDY_STORAGE_KEY = "logos-atlas:study-progress-v1";

/**
 * 1. Annotated Prayers (Old Georgian <-> Modern <-> Plain Meaning) + 7-Day Holy Week Guide
 *    Mounted inside ChristianTraditionSection as the 7th sub-tab.
 */
export function PrayersAndHolyWeekSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [occasion, setOccasion] = useState<"all" | AnnotatedPrayer["occasion"]>("all");

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  const prayers = useMemo(
    () => (occasion === "all" ? ANNOTATED_PRAYERS : ANNOTATED_PRAYERS.filter((p) => p.occasion === occasion)),
    [occasion]
  );

  return (
    <div className="space-y-8">
      {/* Annotated Prayers */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "ძველი ქართული ↔ თანამედროვე ↔ არსი" : "CLASSICAL ↔ MODERN ↔ PLAIN MEANING"}
            </div>
            <h3 className="font-display mt-1 text-[22px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ლოცვების განმარტებითი ბიბლიოთეკა" : "Annotated Prayer Library"}
            </h3>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            {(
              [
                ["all", lang === "ka" ? "ყველა (8)" : "All (8)"],
                ["daily", lang === "ka" ? "ყოველდღიური" : "Daily"],
                ["lent", lang === "ka" ? "დიდი მარხვა" : "Great Lent"],
                ["pascha", lang === "ka" ? "აღდგომა" : "Pascha"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setOccasion(key)}
                className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11.5px] transition ${
                  occasion === key
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {prayers.map((p) => {
            const node = NODE_BY_ID[p.relatedNodeId];
            return (
              <article key={p.id} className="space-y-3 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                      {lang === "ka" ? p.ka.origin : p.en.origin}
                    </div>
                    <h4 className="font-display mt-0.5 text-[20px] font-semibold text-[var(--text-primary)]">
                      {lang === "ka" ? p.ka.title : p.en.title}
                    </h4>
                  </div>
                  {node && (
                    <button
                      type="button"
                      onClick={() => jump(p.relatedNodeId)}
                      className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] underline-offset-4 hover:text-[var(--accent-bright)] hover:underline"
                    >
                      {node[lang].shortName} →
                    </button>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                    <div className="font-mono-num text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                      {lang === "ka" ? "ძველი ქართული (ტრადიციული)" : "CLASSICAL GEORGIAN"}
                    </div>
                    <p className="font-serif-ed mt-1.5 text-[14px] leading-[1.68] italic text-[var(--text-primary)]">
                      „{lang === "ka" ? p.ka.oldGeorgian : p.en.oldGeorgian}“
                    </p>
                  </div>
                  <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                    <div className="font-mono-num text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                      {lang === "ka" ? "თანამედროვე ქართული" : "MODERN ENGLISH"}
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-[1.68] text-[var(--text-primary)]">
                      {lang === "ka" ? p.ka.modernGeorgian : p.en.modernEnglish}
                    </p>
                  </div>
                </div>

                <p className="border-l-2 border-[var(--accent)] pl-3 text-[13.5px] leading-[1.66] text-[var(--text-secondary)]">
                  <strong className="font-medium text-[var(--text-primary)]">
                    {lang === "ka" ? "რას ნიშნავს: " : "Why it matters: "}
                  </strong>
                  {lang === "ka" ? p.ka.meaning : p.en.meaning}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Holy Week 7-Day Guide */}
      <div className="space-y-4">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ბზობიდან აღდგომამდე · 7 დღე" : "PALM SUNDAY TO PASCHA · 7 DAYS"}
          </div>
          <h3 className="font-display mt-1 text-[22px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "ვნების შვიდეულის გზამკვლევი" : "Holy Week Day-by-Day Guide"}
          </h3>
        </div>

        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {HOLY_WEEK_GUIDE.map((item) => {
            const loc = item[lang];
            return (
              <li key={item.dayNumber} className="grid gap-3 p-4 md:grid-cols-[0.34fr_0.66fr] md:p-5">
                <div>
                  <div className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                    {item.dayNumber} / 07 · {loc.theme}
                  </div>
                  <h4 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                    {loc.day}
                  </h4>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[13.5px] leading-[1.64] text-[var(--text-secondary)]">{loc.gospelEvent}</p>
                  <p className="border-l border-[var(--accent)] pl-3 text-[13px] leading-[1.6] text-[var(--text-primary)]">
                    {loc.meaning}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/**
 * 2. Curated 7/10/14-Day Study Tracks (with localStorage progress) + Searchable 28-Term Glossary
 *    Mounted inside SimpleAtlasView under Chapter 4 ("მარშრუტი" / Roadmap).
 */
export function StudyTracksAndGlossarySection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [activeTrackId, setActiveTrackId] = useState<string>(CURATED_STUDY_TRACKS[0].id);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [glossaryQuery, setGlossaryQuery] = useState("");
  const [glossaryCat, setGlossaryCat] = useState<"all" | GlossaryEntry["category"]>("all");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STUDY_STORAGE_KEY);
      if (raw) setCompleted(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleDay = (trackId: string, day: number) => {
    const key = `${trackId}:${day}`;
    setCompleted((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(STUDY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const jump = (nodeId: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(nodeId);
  };

  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const exportAnkiGlossary = () => {
    const rows = CHRISTIAN_GLOSSARY.map((g) => {
      const loc = g[lang];
      const front = `${loc.term} (${g.original})`.replace(/\t|\n/g, " ");
      const back = `${loc.plain} — ${loc.example}`.replace(/\t|\n/g, " ");
      return `${front}\t${back}\tlogos-atlas`;
    });
    downloadFile(
      `logos-atlas-glossary-anki-${lang}.tsv`,
      rows.join("\n"),
      "text/tab-separated-values;charset=utf-8"
    );
  };

  const exportMarkdownTrack = () => {
    const loc = activeTrack[lang];
    const lines = [
      `# ${loc.title}`,
      `> ${loc.audience}`,
      "",
      loc.summary,
      "",
      ...activeTrack.steps.map((s) => {
        const sl = s[lang];
        const checked = completed[`${activeTrack.id}:${s.day}`] ? "x" : " ";
        return `- [${checked}] **${sl.title}** (${sl.focus}) — ${sl.reflection}`;
      }),
      "",
      "---",
      "Exported from Logos Atlas (https://logos-atlas.tbilisimap.workers.dev)",
    ];
    downloadFile(
      `logos-atlas-${activeTrack.id}-${lang}.md`,
      lines.join("\n"),
      "text/markdown;charset=utf-8"
    );
  };

  const activeTrack = CURATED_STUDY_TRACKS.find((t) => t.id === activeTrackId) ?? CURATED_STUDY_TRACKS[0];
  const doneCount = activeTrack.steps.filter((s) => completed[`${activeTrack.id}:${s.day}`]).length;
  const pct = Math.round((doneCount / activeTrack.steps.length) * 100);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return CHRISTIAN_GLOSSARY.filter((g) => {
      if (glossaryCat !== "all" && g.category !== glossaryCat) return false;
      if (!q) return true;
      return (
        g.ka.term.toLowerCase().includes(q) ||
        g.ka.plain.toLowerCase().includes(q) ||
        g.en.term.toLowerCase().includes(q) ||
        g.en.plain.toLowerCase().includes(q) ||
        g.original.toLowerCase().includes(q)
      );
    });
  }, [glossaryQuery, glossaryCat]);

  return (
    <div className="space-y-10">
      {/* Guided Multi-Day Study Tracks */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "კურატორული სასწავლო მარშრუტები" : "GUIDED MULTI-DAY STUDY TRACKS"}
            </div>
            <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "აირჩიე 7, 10 ან 14-დღიანი გზა" : "Choose a 7-, 10-, or 14-Day Reading Path"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-num text-[11.5px] text-[var(--text-secondary)]">
              {lang === "ka" ? `პროგრესი: ${doneCount}/${activeTrack.steps.length} (${pct}%)` : `Progress: ${doneCount}/${activeTrack.steps.length} (${pct}%)`}
            </span>
            <button
              type="button"
              onClick={exportMarkdownTrack}
              className="cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-num text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
            >
              {lang === "ka" ? "↓ Markdown / Obsidian" : "↓ Markdown / Obsidian"}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {CURATED_STUDY_TRACKS.map((tr) => (
            <button
              key={tr.id}
              type="button"
              onClick={() => setActiveTrackId(tr.id)}
              className={`cursor-pointer rounded-[6px] border px-3 py-1.5 text-[12px] font-medium transition ${
                tr.id === activeTrack.id
                  ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tr[lang].title}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-1 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[11px] text-[var(--accent-bright)]">
            {activeTrack[lang].audience}
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
            {activeTrack[lang].summary}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <ol className="divide-y divide-[var(--border-hairline)]">
          {activeTrack.steps.map((step) => {
            const key = `${activeTrack.id}:${step.day}`;
            const isDone = Boolean(completed[key]);
            const loc = step[lang];
            const node = NODE_BY_ID[step.nodeId];
            return (
              <li key={step.day} className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleDay(activeTrack.id, step.day)}
                    aria-label={loc.title}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border text-[11px] transition ${
                      isDone
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--chrome-active-ink)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-transparent hover:border-[var(--accent)]"
                    }`}
                  >
                    ✓
                  </button>
                  <div>
                    <div className={`text-[14px] font-medium ${isDone ? "line-through text-[var(--text-muted)]" : "text-[var(--text-primary)]"}`}>
                      {loc.title}{" "}
                      <span className="font-mono-num text-[11px] font-normal text-[var(--accent-bright)]">
                        · {loc.focus}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] leading-[1.58] text-[var(--text-secondary)]">
                      {loc.reflection}
                    </p>
                  </div>
                </div>

                {node && (
                  <button
                    type="button"
                    onClick={() => jump(step.nodeId)}
                    className="shrink-0 self-start cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-num text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)] sm:self-center"
                  >
                    {lang === "ka" ? "ატლასში →" : "Open →"}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Searchable Christian & Patristic Glossary */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? `ქრისტიანული და ფილოსოფიური ლექსიკონი · ${CHRISTIAN_GLOSSARY.length} ტერმინი` : `CHRISTIAN & PATRISTIC GLOSSARY · ${CHRISTIAN_GLOSSARY.length} TERMS`}
            </div>
            <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "რთული ტერმინები — მარტივი ქართულით" : "Core Terms in Plain Language"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={lang === "ka" ? "მოძებნე ტერმინი (მაგ. თეოსისი, ლოგოსი)..." : "Search term (e.g. Theosis, Logos)..."}
              className="h-[32px] w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:w-[240px]"
            />
            <button
              type="button"
              onClick={exportAnkiGlossary}
              className="h-[32px] cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 font-mono-num text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
            >
              {lang === "ka" ? "↓ Anki ბარათები (.tsv)" : "↓ Anki Deck (.tsv)"}
            </button>
            <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
              {(
                [
                  ["all", lang === "ka" ? "ყველა" : "All"],
                  ["theology", lang === "ka" ? "თეოლოგია" : "Theology"],
                  ["practice", lang === "ka" ? "პრაქტიკა" : "Practice"],
                  ["scripture", lang === "ka" ? "წერილი" : "Scripture"],
                  ["georgian", lang === "ka" ? "ქართული" : "Georgian"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setGlossaryCat(key)}
                  className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                    glossaryCat === key
                      ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {filteredGlossary.map((g) => {
            const loc = g[lang];
            const node = NODE_BY_ID[g.relatedNodeId];
            return (
              <article
                key={g.id}
                className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[17.5px] font-semibold text-[var(--text-primary)]">
                      {loc.term}
                    </h3>
                    <span className="shrink-0 font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                      {g.original}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.64] text-[var(--text-primary)]">
                    {loc.plain}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-[1.55] text-[var(--text-secondary)]">
                    {loc.example}
                  </p>
                </div>

                {node && (
                  <div className="mt-2.5 border-t border-[var(--border-hairline)] pt-2">
                    <button
                      type="button"
                      onClick={() => jump(g.relatedNodeId)}
                      className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                    >
                      {node[lang].shortName} →
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/**
 * 3. All 7 Ecumenical Councils Dossier (325–787 AD)
 *    Mounted inside DebatesAndEssaysView ("ისტორია და თხრობა") beside ChurchRiverTree.
 */
export function EcumenicalCouncilsSection() {
  const { lang, setLens, selectNode } = useAtlas();

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "325 – 787 ახ.წ. · სრული დოსიე" : "325 – 787 AD · COMPLETE DOSSIER"}
        </div>
        <h2 className="font-display mt-1 text-[25px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "შვიდი მსოფლიო კრება" : "The Seven Ecumenical Councils"}
        </h2>
        <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
          {lang === "ka"
            ? "რა საკითხი იდგა დღის წესრიგში, ვინ კამათობდა, რა გადაწყდა და რატომ ეხება ეს ადამიანის თავისუფლებას დღესაც."
            : "What question was at stake, who debated, what was decided, and why each council still shapes human dignity today."}
        </p>
      </div>

      <ol className="divide-y divide-[var(--border-hairline)]">
        {ECUMENICAL_COUNCILS.map((c) => {
          const loc = c[lang];
          const node = NODE_BY_ID[c.relatedNodeId];
          return (
            <li key={c.number} className="grid gap-4 py-5 md:grid-cols-[0.34fr_0.66fr]">
              <div>
                <div className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">
                  {c.number} · {c.year} · {loc.city}
                </div>
                <h3 className="font-display mt-1 text-[20px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-muted)]">
                  {loc.keyFigures}
                </p>
                {node && (
                  <button
                    type="button"
                    onClick={() => jump(c.relatedNodeId)}
                    className="mt-2.5 cursor-pointer font-mono-num text-[11px] text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--accent-bright)] hover:underline"
                  >
                    {node[lang].shortName} →
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                <p className="text-[13.5px] leading-[1.64] text-[var(--text-primary)]">
                  <strong className="font-semibold">
                    {lang === "ka" ? "დავის საგანი: " : "Core Question: "}
                  </strong>
                  {loc.question}
                </p>
                <p className="text-[13.5px] leading-[1.64] text-[var(--text-secondary)]">
                  <strong className="font-medium text-[var(--text-primary)]">
                    {lang === "ka" ? "გადაწყვეტილება: " : "Decision: "}
                  </strong>
                  {loc.decision}
                </p>
                <p className="border-l-2 border-[var(--accent)] pl-3 text-[13px] leading-[1.62] text-[var(--text-primary)]">
                  {loc.whyToday}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/**
 * 4. All 13 Assyrian Fathers of Georgia (6th Century)
 *    Mounted inside ArtifactsView under "ხელნაწერები და ქართული" (Manuscripts & Georgia).
 */
export function AssyrianFathersSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [region, setRegion] = useState<"all" | AssyrianFather["regionTag"]>("all");

  const list = useMemo(
    () => (region === "all" ? ASSYRIAN_FATHERS : ASSYRIAN_FATHERS.filter((f) => f.regionTag === region)),
    [region]
  );

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "VI საუკუნე · ქართული ბერმონაზვნობის დამფუძნებლები" : "6TH CENTURY · FOUNDERS OF GEORGIAN MONASTICISM"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "ცამეტი ასურელი მამა და მათი მონასტრები" : "The Thirteen Assyrian Fathers of Georgia"}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {(
            [
              ["all", lang === "ka" ? "ყველა (13)" : "All (13)"],
              ["kartli", lang === "ka" ? "ქართლი" : "Kartli"],
              ["kakheti", lang === "ka" ? "კახეთი" : "Kakheti"],
              ["gareja", lang === "ka" ? "გარეჯი" : "Gareja"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setRegion(key)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11.5px] transition ${
                region === key
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {list.map((f) => {
          const loc = f[lang];
          const node = NODE_BY_ID[f.relatedNodeId];
          return (
            <article
              key={f.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                    {f.number} · {loc.region}
                  </span>
                </div>
                <h3 className="font-display mt-1 text-[18.5px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <div className="font-serif-ed mt-0.5 text-[12.5px] italic text-[var(--text-muted)]">
                  {loc.monastery}
                </div>
                <p className="mt-2 text-[13px] leading-[1.64] text-[var(--text-primary)]">
                  {loc.story}
                </p>
                <p className="mt-2 border-l border-[var(--accent)] pl-2.5 text-[12.5px] leading-[1.58] text-[var(--text-secondary)]">
                  {loc.legacy}
                </p>
              </div>

              {node && (
                <div className="mt-3 border-t border-[var(--border-hairline)] pt-2">
                  <button
                    type="button"
                    onClick={() => jump(f.relatedNodeId)}
                    className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                  >
                    {node[lang].shortName} →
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
