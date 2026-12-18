"use client";

import React from "react";
import { PATRISTIC_ANTHOLOGY_60 } from "@/data/knowledge/patristic-anthology-60";
import { WOMEN_OF_FAITH_30 } from "@/data/knowledge/women-of-faith-30";
import { RUSTAVELI_40_STANZAS } from "@/data/knowledge/rustaveli-40-atlas";
import { BIBLICAL_CITIES_50 } from "@/data/knowledge/biblical-cities-50";
import { GEORGIAN_THOUGHT_50 } from "@/data/knowledge/georgian-thought-50";
import { HISTORICAL_JOURNEYS_5 } from "@/data/knowledge/historical-journeys-5";
import { LESSON_PLANS_20 } from "@/data/knowledge/lesson-plans-20";
import { HISTORIC_COUNCILS_19, PROPHETS_AND_APOSTLES_32 } from "@/data/knowledge/councils-and-prophets-corpus";
import { GEORGIAN_GOSPEL_MANUSCRIPTS } from "@/data/knowledge/georgian-gospel-manuscripts";
import { useAtlas } from "@/state/AtlasContext";

function downloadJson(filename: string, data: unknown) {
  if (typeof document === "undefined") return;
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const OPEN_DATASETS = [
  { id: "patristic-60", ka: "პატრისტიკის 60 პირველწყარო", en: "60 Patristic Primary Sources", count: PATRISTIC_ANTHOLOGY_60.length, data: PATRISTIC_ANTHOLOGY_60 },
  { id: "georgian-thought-50", ka: "ქართული აზროვნების 50 წყარო", en: "50 Georgian Thought Texts", count: GEORGIAN_THOUGHT_50.length, data: GEORGIAN_THOUGHT_50 },
  { id: "biblical-cities-50", ka: "50 ბიბლიური ქალაქი", en: "50 Biblical Cities & Places", count: BIBLICAL_CITIES_50.length, data: BIBLICAL_CITIES_50 },
  { id: "rustaveli-40", ka: "ვეფხისტყაოსნის 40 სტროფი", en: "40 Rustaveli Philosophical Stanzas", count: RUSTAVELI_40_STANZAS.length, data: RUSTAVELI_40_STANZAS },
  { id: "women-30", ka: "30 დიდი ქალი მოღვაწე", en: "30 Women of Scripture, Church & Georgia", count: WOMEN_OF_FAITH_30.length, data: WOMEN_OF_FAITH_30 },
  { id: "prophets-apostles-32", ka: "32 წინასწარმეტყველი და მოციქული", en: "32 Prophets, Evangelists & Apostles", count: PROPHETS_AND_APOSTLES_32.length, data: PROPHETS_AND_APOSTLES_32 },
  { id: "councils-19", ka: "19 მსოფლიო და ქართული კრება", en: "19 Ecumenical & Georgian Councils", count: HISTORIC_COUNCILS_19.length, data: HISTORIC_COUNCILS_19 },
  { id: "manuscripts-16", ka: "16 მოხატული ხელნაწერი", en: "16 Illuminated Manuscripts", count: GEORGIAN_GOSPEL_MANUSCRIPTS.length, data: GEORGIAN_GOSPEL_MANUSCRIPTS },
  { id: "journeys-5", ka: "5 ისტორიული SVG მარშრუტი (32 გაჩერება)", en: "5 Historical Journeys (32 Stops)", count: HISTORICAL_JOURNEYS_5.length, data: HISTORICAL_JOURNEYS_5 },
  { id: "lessons-20", ka: "20 მზა გაკვეთილის გეგმა", en: "20 Classroom Lesson Plans", count: LESSON_PLANS_20.length, data: LESSON_PLANS_20 },
];

export function OpenKnowledgeDataPortal() {
  const { lang } = useAtlas();

  function downloadMasterBundle() {
    downloadJson("logos-atlas-open-archive-v7.json", {
      project: "LOGOS ATLAS",
      license: "CC BY-SA 4.0 (Educational & Research Open Data)",
      exportedAt: new Date().toISOString(),
      datasets: Object.fromEntries(OPEN_DATASETS.map((d) => [d.id, d.data])),
    });
  }

  return (
    <section
      id="artifacts-open-data-portal"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ღია მონაცემთა პორტალი · v7.0 · CC BY-SA 4.0"
              : "Open Knowledge Data Portal · v7.0 · CC BY-SA 4.0"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "სტრუქტურირებული ქართული და ბიბლიური მონაცემთა ბაზები (JSON)"
              : "Downloadable Open Research Datasets (UTF-8 JSON)"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "მკვლევრებისთვის, სტუდენტებისთვის და დეველოპერებისთვის — თავისუფალი წვდომა LOGOS ATLAS-ის 10 სტრუქტურირებულ კორპუსზე."
              : "Free, structured UTF-8 JSON datasets for scholars, students, and developers covering Georgia’s cultural and scriptural heritage."}
          </p>
        </div>

        <button type="button" onClick={downloadMasterBundle} className="btn-ed-primary">
          {lang === "ka" ? "სრული არქივი (Master JSON) ↓" : "Download Master Archive (JSON) ↓"}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {OPEN_DATASETS.map((ds) => (
          <div
            key={ds.id}
            className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
          >
            <div>
              <div className="font-mono-num text-[11px] font-semibold text-[var(--accent)]">
                {ds.count} {lang === "ka" ? "ჩანაწერი" : "records"}
              </div>
              <div className="mt-1 text-[13.5px] font-medium leading-snug text-[var(--text-primary)]">
                {lang === "ka" ? ds.ka : ds.en}
              </div>
            </div>
            <button
              type="button"
              onClick={() => downloadJson(`logos-atlas-${ds.id}.json`, ds.data)}
              className="btn-ed-ghost w-fit !px-2.5 !py-1 !text-[11.5px]"
            >
              JSON ↓
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
