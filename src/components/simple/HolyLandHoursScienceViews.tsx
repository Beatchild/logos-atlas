"use client";

import React, { useEffect, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  FAITH_AND_SCIENCE_PIONEERS,
  GEORGIANS_IN_HOLY_LAND,
  LITURGY_OF_THE_HOURS,
} from "@/data/knowledge/holyland-hours-science";

/** 1. Georgians in the Holy Land (5th–17th c.) — for ArtifactsView -> map */
export function GeorgiansInHolyLandSection() {
  const { lang, selectNode, setLens } = useAtlas();

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "იერუსალიმი და წმინდა მიწა · V–XVII საუკუნეები"
            : "Jerusalem & the Holy Land · 5th–17th Centuries"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka" ? "ქართველთა კვალი წმინდა მიწაზე" : "Georgian Heritage in the Holy Land"}
        </h2>
        <p className="max-w-[68ch] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ბირ ელ-ყუტის 430 წლის მოზაიკიდან იერუსალიმის ჯვრის მონასტრამდე და გოლგოთამდე — 6 ისტორიული კერა, სადაც ქართული წიგნიერება და დიპლომატია მსოფლიო ისტორიას ხვდებოდა."
            : "From the 430 AD Bir el-Qutt mosaic to the Monastery of the Cross and Golgotha—six historic sites where Georgian scholarship and diplomacy met world history."}
        </p>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {GEORGIANS_IN_HOLY_LAND.map((site) => {
          const loc = site[lang];
          return (
            <article
              key={site.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="font-semibold text-[var(--accent-bright)]">{site.era}</span>
                  <span className="text-[var(--text-muted)]">{site.coords}</span>
                </div>
                <h3 className="font-display mt-1.5 text-[17.5px] leading-snug font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <div className="mt-1 text-[11.5px] font-medium text-[var(--text-muted)]">
                  {loc.keyFigures}
                </div>
                <p className="mt-2 text-[13px] leading-[1.62] text-[var(--text-primary)]">
                  {loc.significance}
                </p>
                <p className="mt-2 border-l border-[var(--border-hover)] pl-2.5 text-[12px] leading-[1.58] text-[var(--text-secondary)]">
                  {loc.historicalFact}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(site.relatedNodeId);
                }}
                className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
              >
                {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** 2. The Liturgy of the Hours — 7 Sacred Anchors of a Day — for ChristianTraditionSection -> liturgy */
export function LiturgyOfTheHoursSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [currentHour, setCurrentHour] = useState<number | null>(null);

  useEffect(() => {
    setCurrentHour(new Date().getHours());
  }, []);

  const isHourActive = (start: number, end: number) => {
    if (currentHour === null) return false;
    if (start < end) return currentHour >= start && currentHour < end;
    return currentHour >= start || currentHour < end;
  };

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ლიტურგიკული დღე-ღამე · დროის 7 საყრდენი"
            : "The Liturgy of the Hours · 7 Daily Anchors"}
        </div>
        <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "როგორ ანაწილებდა ძველი ეკლესია დღე-ღამეს?"
            : "How Ancient Christian Rhythm Structured the Day"}
        </h3>
        <p className="max-w-[68ch] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ბიბლიურ-ქრისტიანულ ტრადიციაში დღე მზის ჩასვლისას იწყება. ნახე დღე-ღამის 7 უძველესი საათი და რა 1-წუთიანი პაუზა შეგიძლია აიღო თითოეულიდან თანამედროვე ცხოვრებაში."
            : "In biblical time, the day begins at sunset. Explore the seven ancient hours—and one practical 1-minute pause you can borrow for modern life."}
        </p>
      </div>

      <ol className="divide-y divide-[var(--border-hairline)] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {LITURGY_OF_THE_HOURS.map((h) => {
          const loc = h[lang];
          const liveNow = isHourActive(h.startHour, h.endHour);
          return (
            <li
              key={h.id}
              className={`grid gap-3 p-4 md:grid-cols-[0.30fr_0.40fr_0.30fr] ${
                liveNow ? "bg-[var(--accent-soft)]/50" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-2 font-mono-num text-[10.5px]">
                  <span className="font-semibold text-[var(--accent-bright)]">{h.number}</span>
                  <span className="text-[var(--text-muted)]">{h.timeLabel}</span>
                  {liveNow && (
                    <span className="rounded-[4px] border border-[var(--accent)] px-1.5 py-0.5 text-[9.5px] font-semibold text-[var(--accent-bright)]">
                      {lang === "ka" ? "ახლა" : "NOW"}
                    </span>
                  )}
                </div>
                <h4 className="font-display mt-1 text-[17px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h4>
              </div>

              <p className="text-[13px] leading-[1.62] text-[var(--text-secondary)]">
                {loc.ancientTheme}
              </p>

              <div className="flex flex-col justify-between border-l border-[var(--border-hairline)] pl-3">
                <div>
                  <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                    {lang === "ka" ? "თანამედროვე პაუზა" : "Modern Pause"}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">
                    {loc.modernPause}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(h.relatedNodeId);
                  }}
                  className="mt-2 self-start cursor-pointer font-mono-num text-[10px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Atlas →"}
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** 3. Faith & Science: 8 Pioneers Who Read Both Books — for DebatesAndEssaysView */
export function FaithAndSciencePioneersSection() {
  const { lang, selectNode, setLens } = useAtlas();

  return (
    <section className="space-y-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ორი წიგნი: ბუნება და წერილი · 8 დიდი მეცნიერი"
            : "Two Books: Nature & Scripture · 8 Scientific Pioneers"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "რწმენა და მეცნიერება: ვინ აღმოაჩინა სამყაროს კანონები?"
            : "Faith & Science: Pioneers Who Discovered the Laws of Nature"}
        </h2>
        <p className="mt-1 max-w-[68ch] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ასტრონომიიდან და გენეტიკიდან „დიდ აფეთქებამდე“ — მეცნიერები, რომელთათვისაც რწმენა და ზუსტი კვლევა ერთმანეთს აძლიერებდა."
            : "From planetary orbits and genetics to the Big Bang—scientists for whom Christian faith and rigorous inquiry deepened each other."}
        </p>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {FAITH_AND_SCIENCE_PIONEERS.map((p) => {
          const loc = p[lang];
          return (
            <article
              key={p.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="font-semibold text-[var(--accent-bright)]">{p.field}</span>
                  <span className="text-[var(--text-muted)]">{p.years}</span>
                </div>
                <h3 className="font-display mt-1 text-[18.5px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--text-primary)]">
                  {loc.breakthrough}
                </p>
                <blockquote className="font-serif-ed mt-2 border-l-2 border-[var(--accent)] pl-3 text-[12.5px] italic leading-[1.6] text-[var(--text-secondary)]">
                  {loc.quote}
                </blockquote>
                <p className="mt-2 text-[12px] leading-[1.58] text-[var(--text-muted)]">
                  {loc.whyItMatters}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(p.relatedNodeId);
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
