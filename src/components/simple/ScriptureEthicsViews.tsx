"use client";

import React, { useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import {
  AI_ERA_ANTHROPOLOGY,
  BIBLICAL_NATURE_PLACES,
  CHAPTER_READER_PACKS,
  ETHICAL_DILEMMAS_MAP,
  GEORGIAN_LIT_BIBLE,
  LORDS_PRAYER_ANATOMY,
  TEN_COMMANDMENTS,
  TENSION_LAYER_ENTRIES,
} from "@/data/knowledge/scripture-ethics-depth";
import {
  COMPASS_RESULTS,
  INTELLECTUAL_COMPASS_QUESTIONS,
  type CompassResult,
} from "@/data/knowledge/georgia-art-classroom";
import { useAtlas } from "@/state/AtlasContext";

/**
 * #1 Ten Commandments + #2 Lord's Prayer 7 Petitions
 * Mounted inside ChristianTraditionSection.
 */
export function CommandmentsAndLordsPrayerSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [sub, setSub] = useState<"commandments" | "lords-prayer">("commandments");

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="space-y-5">
      <div className="inline-flex gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
        <button
          type="button"
          onClick={() => setSub("commandments")}
          className={`cursor-pointer rounded-[5px] px-3 py-1 text-[12px] transition ${
            sub === "commandments"
              ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {lang === "ka" ? "10 მცნება (ძვ. აღთქმა ↔ სახარება)" : "10 Commandments (OT ↔ Gospel)"}
        </button>
        <button
          type="button"
          onClick={() => setSub("lords-prayer")}
          className={`cursor-pointer rounded-[5px] px-3 py-1 text-[12px] transition ${
            sub === "lords-prayer"
              ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {lang === "ka" ? "„მამაო ჩვენო“ — 7 თხოვნის ანატომია" : "Lord's Prayer — 7 Petitions"}
        </button>
      </div>

      {sub === "commandments" && (
        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {TEN_COMMANDMENTS.map((c) => {
            const loc = c[lang];
            const node = NODE_BY_ID[c.relatedNodeId];
            return (
              <li key={c.number} className="grid gap-3 p-4 md:grid-cols-[0.34fr_0.66fr] md:p-5">
                <div>
                  <span className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                    {c.number} / 10
                  </span>
                  <h4 className="font-display mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">
                    {loc.otText}
                  </h4>
                  {node && (
                    <button
                      type="button"
                      onClick={() => jump(c.relatedNodeId)}
                      className="mt-1.5 cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                    >
                      {node[lang].shortName} →
                    </button>
                  )}
                </div>
                <div className="space-y-1.5">
                  <p className="text-[13px] leading-[1.64] text-[var(--text-secondary)]">
                    <strong className="font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? "სახარებაში: " : "In the Gospel: "}
                    </strong>
                    {loc.gospelFulfillment}
                  </p>
                  <p className="border-l-2 border-[var(--accent)] pl-3 text-[13px] leading-[1.62] text-[var(--text-primary)]">
                    {loc.modernMeaning}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {sub === "lords-prayer" && (
        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {LORDS_PRAYER_ANATOMY.map((p) => {
            const loc = p[lang];
            const node = NODE_BY_ID[p.relatedNodeId];
            return (
              <li key={p.number} className="grid gap-3 p-4 md:grid-cols-[0.42fr_0.58fr] md:p-5">
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {p.number} / 07 · {p.greekRoot}
                  </div>
                  <p className="font-serif-ed mt-1 text-[15.5px] leading-snug italic text-[var(--text-primary)]">
                    „{loc.oldGeo}“
                  </p>
                  <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">{loc.modern}</p>
                </div>
                <div className="flex flex-col justify-between">
                  <p className="border-l-2 border-[var(--accent)] pl-3 text-[13.5px] leading-[1.65] text-[var(--text-primary)]">
                    {loc.patristicNote}
                  </p>
                  {node && (
                    <button
                      type="button"
                      onClick={() => jump(p.relatedNodeId)}
                      className="mt-2 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                    >
                      {node[lang].shortName} →
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

/**
 * #3 Verse-by-Verse Chapter Reader + #4 Biblical Nature & Places + #5 Tension Layer
 * Mounted inside ReadingPrismView.
 */
export function ChapterReaderTensionNatureSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [packId, setPackId] = useState(CHAPTER_READER_PACKS[0].id);
  const [natureKind, setNatureKind] = useState<"all" | "plant" | "place">("all");

  const activePack = CHAPTER_READER_PACKS.find((p) => p.id === packId) ?? CHAPTER_READER_PACKS[0];
  const natureList =
    natureKind === "all"
      ? BIBLICAL_NATURE_PLACES
      : BIBLICAL_NATURE_PLACES.filter((n) => n.kind === natureKind);

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="space-y-6">
      {/* #3 Verse-by-Verse Chapter Reader */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "მუხლ-მუხლ წამკითხველი · ძვ. ქართული ↔ თანამედროვე ↔ კომენტარი" : "VERSE-BY-VERSE READER"}
            </div>
            <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
              {activePack[lang].title}
            </h2>
          </div>
          <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            {CHAPTER_READER_PACKS.map((pk) => (
              <button
                key={pk.id}
                type="button"
                onClick={() => setPackId(pk.id)}
                className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                  pk.id === activePack.id
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {pk[lang].title.split("—")[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <ol className="divide-y divide-[var(--border-hairline)]">
          {activePack.verses.map((v) => (
            <li key={v.verse} className="grid gap-3 py-4 md:grid-cols-[0.55fr_0.45fr]">
              <div className="space-y-1.5">
                <span className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                  {lang === "ka" ? `მუხლი ${v.verse}` : `Verse ${v.verse}`}
                </span>
                <p className="font-serif-ed text-[14.5px] leading-[1.66] italic text-[var(--text-primary)]">
                  „{v.kaOld}“
                </p>
                <p className="text-[13px] leading-[1.62] text-[var(--text-secondary)]">
                  {lang === "ka" ? v.kaModern : v.en}
                </p>
              </div>
              <p className="self-center border-l-2 border-[var(--accent)] pl-3 text-[12.5px] leading-[1.62] text-[var(--text-primary)]">
                {lang === "ka" ? v.noteKa : v.noteEn}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* #5 Honest Scriptural Tensions (Tension Layer) */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "პატიოსანი ანალიზი · რთული და საკამათო ადგილები" : "TENSION LAYER · HONEST BIBLICAL QUESTIONS"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "როცა ორი ტექსტი ერთი შეხედვით ეწინააღმდეგება" : "Apparent Contradictions Unpacked Honestly"}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {TENSION_LAYER_ENTRIES.map((t) => {
            const loc = t[lang];
            return (
              <article key={t.id} className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">{t.refs}</div>
                <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">{loc.title}</h3>
                <p className="mt-1.5 text-[12.5px] text-[var(--text-secondary)]">{loc.tension}</p>
                <p className="mt-2 border-l-2 border-[var(--accent)] pl-2.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                  <strong>{lang === "ka" ? "საეკლესიო ხედვა: " : "Church Tradition: "}</strong>
                  {loc.churchView}
                </p>
                <p className="mt-1.5 text-[12px] leading-[1.58] text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">{lang === "ka" ? "ისტორიულ-აკადემიური: " : "Historical Context: "}</strong>
                  {loc.academicView}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* #4 Biblical Nature, Plants & Sacred Places */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "ბიბლიური სამყაროს ცნობარი · 12 სიმბოლო და ადგილი" : "BIBLICAL NATURE & PLACES · 12 ENTRIES"}
            </div>
            <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "მცენარეები და წმინდა ადგილები" : "Plants & Sacred Geography"}
            </h2>
          </div>
          <div className="inline-flex gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            {(
              [
                ["all", lang === "ka" ? "ყველა (12)" : "All (12)"],
                ["plant", lang === "ka" ? "მცენარეები" : "Plants"],
                ["place", lang === "ka" ? "ადგილები" : "Places"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setNatureKind(k)}
                className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                  natureKind === k
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {natureList.map((n) => {
            const loc = n[lang];
            const node = NODE_BY_ID[n.relatedNodeId];
            return (
              <article key={n.id} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <div>
                  <div className="flex items-center justify-between font-mono-num text-[10px] text-[var(--accent-bright)]">
                    <span>{loc.symbol}</span>
                    <span className="text-[var(--text-muted)]">{n.ref}</span>
                  </div>
                  <h3 className="font-display mt-1 text-[17px] font-semibold text-[var(--text-primary)]">{loc.name}</h3>
                  <p className="mt-1 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">{loc.fact}</p>
                </div>
                {node && (
                  <button
                    type="button"
                    onClick={() => jump(n.relatedNodeId)}
                    className="mt-2 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                  >
                    {node[lang].shortName} →
                  </button>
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
 * #12 AI Era Anthropology + #13 Ethical Dilemmas + #14 Georgian Literature + #18 Intellectual Compass
 * Mounted inside DebatesAndEssaysView ("ცნებები და ფსიქოლოგია").
 */
export function AiEthicsGeorgianLitCompassSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [answers, setAnswers] = useState<Record<string, CompassResult["archetype"]>>({});

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  const answeredCount = Object.keys(answers).length;
  const computedResult: CompassResult | null = (() => {
    if (answeredCount < INTELLECTUAL_COMPASS_QUESTIONS.length) return null;
    const tally: Record<CompassResult["archetype"], number> = { logos: 0, mercy: 0, stillness: 0, courage: 0 };
    Object.values(answers).forEach((a) => {
      tally[a] += 1;
    });
    const best = (Object.keys(tally) as Array<CompassResult["archetype"]>).sort((a, b) => tally[b] - tally[a])[0];
    return COMPASS_RESULTS[best];
  })();

  return (
    <div className="space-y-8">
      {/* #18 Intellectual Compass */}
      <section className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "ინტელექტუალური კომპასი · 5 ფილოსოფიური დილემა" : "INTELLECTUAL COMPASS · 5 DILEMMAS"}
            </div>
            <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "რომელი მოაზროვნე და წიგნია შენთან ყველაზე ახლოს?" : "Which Thinker & Book Resonates Most With You?"}
            </h2>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="cursor-pointer font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
            >
              {lang === "ka" ? "თავიდან დაწყება" : "Reset"}
            </button>
          )}
        </div>

        <div className="space-y-4">
          {INTELLECTUAL_COMPASS_QUESTIONS.map((q) => (
            <div key={q.id} className="space-y-2">
              <div className="text-[13.5px] font-medium text-[var(--text-primary)]">{q[lang].prompt}</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {q[lang].options.map((opt, idx) => {
                  const active = answers[q.id] === opt.archetype;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.archetype }))}
                      className={`cursor-pointer rounded-[6px] border px-3 py-2 text-left text-[12.5px] transition ${
                        active
                          ? "border-[var(--accent)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {computedResult && (
          <div className="mt-5 rounded-[6px] border border-[var(--accent)] bg-[var(--bg-canvas)] p-4">
            <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "შენი პროფილი" : "YOUR PROFILE"}
            </div>
            <h3 className="font-display mt-1 text-[21px] font-semibold text-[var(--text-primary)]">
              {computedResult[lang].title}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--text-primary)]">
              {computedResult[lang].summary}
            </p>
            <p className="mt-1.5 text-[12.5px] text-[var(--text-secondary)]">{computedResult[lang].book}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {computedResult.recommendedNodes.map((nid) => {
                const n = NODE_BY_ID[nid];
                if (!n) return null;
                return (
                  <button
                    key={nid}
                    type="button"
                    onClick={() => jump(nid)}
                    className="cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono-num text-[11.5px] text-[var(--accent-bright)] hover:border-[var(--accent)]"
                  >
                    {n[lang].shortName} →
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* #12 Christian Anthropology in the AI Era */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ქრისტიანული ანთროპოლოგია AI-ს ეპოქაში" : "CHRISTIAN ANTHROPOLOGY IN THE AGE OF AI"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "პიროვნება, ყურადღება და სიმართლე ციფრულ სამყაროში" : "Personhood, Attention & Truth in a Digital World"}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {AI_ERA_ANTHROPOLOGY.map((a) => {
            const loc = a[lang];
            return (
              <article key={a.id} className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">{loc.thinkers}</div>
                <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">{loc.title}</h3>
                <p className="mt-1.5 text-[12.5px] text-[var(--text-secondary)]">{loc.challenge}</p>
                <p className="mt-2 border-l-2 border-[var(--accent)] pl-2.5 text-[13px] leading-[1.62] text-[var(--text-primary)]">
                  {loc.patristicAnswer}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* #13 Ethical Dilemmas Cartography */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ეთიკური დილემების კარტოგრაფია" : "CARTOGRAPHY OF ETHICAL DILEMMAS"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "როგორ პასუხობდნენ მამები და ფილოსოფოსები 5 დიდ გამოწვევას" : "Five Enduring Ethical Questions Across History"}
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]">
          {ETHICAL_DILEMMAS_MAP.map((d) => {
            const loc = d[lang];
            return (
              <div key={d.id} className="grid gap-3 py-4 md:grid-cols-[0.28fr_0.72fr]">
                <h3 className="font-display text-[18px] font-semibold text-[var(--text-primary)]">{loc.topic}</h3>
                <div className="space-y-1.5 text-[13px]">
                  <p className="text-[var(--text-primary)]">{loc.ancientFathers}</p>
                  <p className="text-[var(--text-secondary)]">{loc.modernPhilosophy}</p>
                  <p className="border-l border-[var(--accent)] pl-2.5 font-medium text-[var(--accent-bright)]">{loc.takeaway}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* #14 Georgian Literature & Biblical Roots */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ქართული ლიტერატურის ბიბლიური ფენა" : "BIBLICAL ROOTS OF GEORGIAN LITERATURE"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "რუსთაველიდან ვაჟამდე, ილიამდე და მამარდაშვილამდე" : "From Rustaveli to Vazha-Pshavela, Ilia & Mamardashvili"}
          </h2>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {GEORGIAN_LIT_BIBLE.map((g) => {
            const loc = g[lang];
            return (
              <article key={g.id} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div>
                  <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">{g.century} · {loc.work}</div>
                  <h3 className="font-display mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">{loc.author}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">{loc.biblicalRoot}</p>
                  <p className="font-serif-ed mt-2 border-l border-[var(--accent)] pl-2.5 text-[12.5px] italic text-[var(--text-primary)]">
                    {loc.quote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jump(g.relatedNodeId)}
                  className="mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
