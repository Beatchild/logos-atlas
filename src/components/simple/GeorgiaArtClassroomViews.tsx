"use client";

import React, { useEffect, useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import {
  AUTOCEPHALY_CHRONICLE,
  FAMILY_EVENING_STORIES,
  GEORGIAN_GOSPELS_MARGINALIA,
  HAGIOGRAPHY_GEO_DRAMAS,
  MASTERPIECE_XRAYS,
  PROPHETS_VS_EMPIRES,
  SACRED_MAP_PINS,
  TEACHER_LESSON_PLANS,
  type SacredMapPin,
} from "@/data/knowledge/georgia-art-classroom";
import { useAtlas } from "@/state/AtlasContext";

const DISCOVERY_KEY = "logos-atlas:discovery-fog-v1";

/**
 * #6 Interactive Sacred Map (20 Real Coordinates) + #9 Georgian Hagiography Geo-Dramas
 * Mounted inside ArtifactsView ("გეორუკა და გზები").
 */
export function SacredGeoMapSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [group, setGroup] = useState<"all" | SacredMapPin["group"]>("all");
  const [activePinId, setActivePinId] = useState<string>(SACRED_MAP_PINS[0].id);

  const pins = useMemo(
    () => (group === "all" ? SACRED_MAP_PINS : SACRED_MAP_PINS.filter((p) => p.group === group)),
    [group]
  );
  const activePin = pins.find((p) => p.id === activePinId) ?? pins[0];

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "საკრალური გეო-რუკა · 20 რეალური კოორდინატი" : "SACRED GEO-ATLAS · 20 REAL COORDINATES"}
            </div>
            <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "საქართველო, ასურელი მამები, კრებები და კერები საზღვარგარეთ" : "Georgia, Assyrian Fathers, Councils & Monastic Centers"}
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            {(
              [
                ["all", lang === "ka" ? "ყველა (20)" : "All (20)"],
                ["georgia", lang === "ka" ? "საქართველო" : "Georgia"],
                ["assyrian", lang === "ka" ? "ასურელი მამები" : "Assyrian Fathers"],
                ["councils", lang === "ka" ? "კრებები და ათენი" : "Councils"],
                ["abroad", lang === "ka" ? "საზღვარგარეთ" : "Abroad"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setGroup(k)}
                className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                  group === k
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.62fr_0.38fr]">
          {/* Interactive Archival Coordinate Canvas */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full opacity-25" aria-hidden="true">
              {[20, 40, 60, 80].map((v) => (
                <React.Fragment key={v}>
                  <line x1={v} y1={0} x2={v} y2={100} stroke="currentColor" strokeWidth="0.25" />
                  <line x1={0} y1={v} x2={100} y2={v} stroke="currentColor" strokeWidth="0.25" />
                </React.Fragment>
              ))}
              {/* Subtle Mediterranean -> Caucasus route arc */}
              <path
                d="M18,38 Q36,46 44,37 T76,31 M44,37 Q54,56 60,74 L58,86"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="0.6"
                strokeDasharray="1.5 1.5"
              />
            </svg>

            {pins.map((pin) => {
              const isSelected = activePin?.id === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActivePinId(pin.id)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  title={pin[lang].name}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border transition ${
                    isSelected
                      ? "z-20 h-4 w-4 border-[var(--bg-canvas)] bg-[var(--accent)] scale-125"
                      : "z-10 h-2.5 w-2.5 border-[var(--bg-canvas)] bg-[var(--text-primary)] opacity-75 hover:opacity-100"
                  }`}
                />
              );
            })}

            <div className="pointer-events-none absolute bottom-2 left-3 font-mono-num text-[10px] text-[var(--text-muted)]">
              {lang === "ka" ? "რომი · ათენი · ათონი · ნიკეა · იერუსალიმი · სინა · მცხეთა · გელათი" : "Rome · Athens · Athos · Nicaea · Jerusalem · Sinai · Mtskheta · Gelati"}
            </div>
          </div>

          {/* Active Pin Dossier */}
          {activePin && (
            <div className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div>
                <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                  {activePin.coords}
                </div>
                <h3 className="font-display mt-1 text-[20px] font-semibold text-[var(--text-primary)]">
                  {activePin[lang].name}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.65] text-[var(--text-secondary)]">
                  {activePin[lang].caption}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {pins.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePinId(p.id)}
                      className={`cursor-pointer rounded-[4px] border px-2 py-0.5 text-[10.5px] transition ${
                        p.id === activePin.id
                          ? "border-[var(--accent)] bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                          : "border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {p[lang].name.split("(")[0].trim()}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => jump(activePin.relatedNodeId)}
                className="mt-4 self-start cursor-pointer font-mono-num text-[11px] font-medium text-[var(--accent-bright)] hover:underline"
              >
                {lang === "ka" ? "გახსენი კვანძი ატლასში →" : "Open node in Atlas →"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* #9 Georgian Hagiography Geo-Dramas */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ქართული ჰაგიოგრაფიის ცოცხალი გეო-დრამა" : "GEORGIAN HAGIOGRAPHY GEO-DRAMAS"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "შუშანიკი, აბო თბილელი და გრიგოლ ხანძთელი" : "Shushanik, Abo of Tbilisi & Grigol Khandzteli"}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {HAGIOGRAPHY_GEO_DRAMAS.map((h) => {
            const loc = h[lang];
            return (
              <article key={h.id} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div>
                  <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                    {h.year} · {h.author}
                  </div>
                  <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">{loc.title}</h3>
                  <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">{loc.setting}</div>
                  <p className="mt-2 text-[12.5px] leading-[1.62] text-[var(--text-primary)]">{loc.drama}</p>
                  <p className="mt-2 border-l border-[var(--accent)] pl-2.5 text-[12px] text-[var(--text-secondary)]">
                    {loc.legacy}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jump(h.relatedNodeId)}
                  className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Open →"}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/**
 * #7 Georgian Illuminated Gospels & Scribe Marginalia
 * Mounted inside ArtifactsView ("ხელნაწერები და ქართული").
 */
export function GeorgianGospelsMarginaliaSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "897–XIII სს. · მინიატურები და გადამწერთა მინაწერები" : "897–13TH C. · ILLUMINATED GOSPELS & MARGINALIA"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "ქართული ოთხთავები და ბერების ცოცხალი მინაწერები" : "Georgian Gospel Books & Human Scribe Notes"}
        </h2>
      </div>

      <div className="divide-y divide-[var(--border-hairline)]">
        {GEORGIAN_GOSPELS_MARGINALIA.map((m) => {
          const loc = m[lang];
          return (
            <div key={m.id} className="grid gap-3 py-4 md:grid-cols-[0.34fr_0.66fr]">
              <div>
                <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">{m.year}</div>
                <h3 className="font-display mt-0.5 text-[18.5px] font-semibold text-[var(--text-primary)]">{loc.name}</h3>
                <div className="text-[11.5px] text-[var(--text-muted)]">{m.location}</div>
              </div>
              <div className="space-y-2">
                <p className="text-[13px] leading-[1.64] text-[var(--text-secondary)]">{loc.features}</p>
                <p className="font-serif-ed border-l-2 border-[var(--accent)] pl-3 text-[13px] italic text-[var(--text-primary)]">
                  {loc.marginalia}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(m.relatedNodeId);
                  }}
                  className="cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Open →"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/**
 * #8 Autocephaly Chronicle + #10 Prophets vs. Empires
 * Mounted inside DebatesAndEssaysView ("ისტორია და თხრობა").
 */
export function ProphetsAndAutocephalySection() {
  const { lang, setLens, selectNode } = useAtlas();

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="space-y-8">
      {/* #10 Prophets vs Empires */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "წინასწარმეტყველები იმპერიების წინააღმდეგ" : "PROPHETS AGAINST EMPIRES"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "სინდისის ხმა ასურეთის, ბაბილონისა და რომის წინაშე" : "Moral Courage Before Assyria, Babylon & Rome"}
          </h2>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {PROPHETS_VS_EMPIRES.map((p) => {
            const loc = p[lang];
            return (
              <article key={p.id} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div>
                  <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                    {p.century} · {loc.empire}
                  </div>
                  <h3 className="font-display mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">{loc.prophet}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">{loc.clash}</p>
                  <p className="mt-2 border-l border-[var(--accent)] pl-2.5 text-[12.5px] font-medium text-[var(--text-primary)]">
                    {loc.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jump(p.relatedNodeId)}
                  className="mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Open →"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* #8 Georgian Autocephaly Chronicle */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "486 – 1990 წწ. · ავტოკეფალიისა და გმირების ქრონიკა" : "486 – 1990 AD · GEORGIAN AUTOCEPHALY CHRONICLE"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "საქართველოს ეკლესიის დამოუკიდებლობის გზა" : "The Path of Georgian Church Autocephaly"}
          </h2>
        </div>

        <ol className="divide-y divide-[var(--border-hairline)]">
          {AUTOCEPHALY_CHRONICLE.map((m, idx) => {
            const loc = m[lang];
            return (
              <li key={idx} className="grid gap-2 py-3.5 md:grid-cols-[0.22fr_0.78fr]">
                <span className="font-mono-num text-[11.5px] font-semibold text-[var(--accent-bright)]">{m.year}</span>
                <div>
                  <h3 className="text-[14.5px] font-semibold text-[var(--text-primary)]">{loc.title}</h3>
                  <p className="mt-0.5 text-[13px] leading-[1.6] text-[var(--text-secondary)]">{loc.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/**
 * #11 Interactive Masterpiece X-Ray (4 World Masterpieces)
 * Mounted inside ArtifactsView ("ტაძარი და ლიტურგია").
 */
export function MasterpieceXRaySection() {
  const { lang } = useAtlas();
  const [activeId, setActiveId] = useState(MASTERPIECE_XRAYS[0].id);
  const active = MASTERPIECE_XRAYS.find((m) => m.id === activeId) ?? MASTERPIECE_XRAYS[0];
  const [spotId, setSpotId] = useState(active.hotspots[0].id);

  const activeSpot = active.hotspots.find((h) => h.id === spotId) ?? active.hotspots[0];

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "მსოფლიო შედევრების იკონოგრაფიული რენტგენი" : "INTERACTIVE MASTERPIECE X-RAY"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {active[lang].title} · <span className="text-[17px] font-normal text-[var(--text-muted)]">{active[lang].artist} ({active.year})</span>
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {MASTERPIECE_XRAYS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setActiveId(m.id);
                setSpotId(m.hotspots[0].id);
              }}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                m.id === active.id
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {m[lang].title.split("(")[0].trim()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.58fr_0.42fr]">
        <div className="relative overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          <img src={active.image} alt={active[lang].title} loading="lazy" className="h-[310px] w-full object-cover" />
          {active.hotspots.map((h, idx) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setSpotId(h.id)}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-white font-mono-num text-[11px] font-bold shadow transition ${
                activeSpot.id === h.id
                  ? "scale-115 bg-[var(--accent)] text-white"
                  : "bg-[#141311]/85 text-white hover:bg-[var(--accent)]"
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
          <div>
            <p className="text-[13px] leading-[1.6] text-[var(--text-secondary)]">{active[lang].intro}</p>
            <div className="mt-4 space-y-2">
              {active.hotspots.map((h, idx) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setSpotId(h.id)}
                  className={`block w-full cursor-pointer rounded-[6px] border p-3 text-left transition ${
                    activeSpot.id === h.id
                      ? "border-[var(--accent)] bg-[var(--bg-surface)]"
                      : "border-[var(--border-hairline)] hover:border-[var(--border-hover)]"
                  }`}
                >
                  <div className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">
                    0{idx + 1} · {h[lang].label}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">{h[lang].note}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * #16 Teacher & School Hub (6 Lesson Plans + A4 Print) + #17 Family Evening Stories (12)
 * Mounted inside SimpleAtlasView ("მარშრუტი").
 */
export function TeacherHubAndFamilyStoriesSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [activeLessonId, setActiveLessonId] = useState(TEACHER_LESSON_PLANS[0].id);
  const lesson = TEACHER_LESSON_PLANS.find((l) => l.id === activeLessonId) ?? TEACHER_LESSON_PLANS[0];

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="space-y-10">
      {/* #16 Teacher Hub */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "მასწავლებლებისა და სკოლების ჰაბი · 6 მზა გაკვეთილი" : "TEACHER & SCHOOL HUB · 6 LESSON PLANS"}
            </div>
            <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "45-წუთიანი გაკვეთილის გეგმები და A4 სამუშაო ფურცლები" : "45-Minute Lesson Plans & Printable Worksheets"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="cursor-pointer rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-num text-[11px] font-medium text-[var(--accent-bright)] hover:bg-[var(--bg-elevated)]"
          >
            {lang === "ka" ? "⎙ ამობეჭდე A4 გაკვეთილი" : "⎙ Print A4 Lesson"}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {TEACHER_LESSON_PLANS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setActiveLessonId(l.id)}
              className={`cursor-pointer rounded-[6px] border px-3 py-1.5 text-[12px] transition ${
                l.id === lesson.id
                  ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {l[lang].title.split("(")[0].trim()}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:p-5">
          <div className="font-mono-num text-[11px] text-[var(--accent-bright)]">
            {lesson.grade} · {lesson.duration}
          </div>
          <h3 className="font-display mt-1 text-[21px] font-semibold text-[var(--text-primary)]">
            {lesson[lang].title}
          </h3>
          <p className="mt-1.5 text-[13.5px] text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">{lang === "ka" ? "მიზანი: " : "Objective: "}</strong>
            {lesson[lang].objective}
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <div className="font-mono-num text-[10.5px] text-[var(--text-muted)] uppercase">
                {lang === "ka" ? "გაკვეთილის მსვლელობა" : "LESSON FLOW"}
              </div>
              <ol className="mt-1.5 space-y-1.5 text-[13px] text-[var(--text-primary)]">
                {lesson[lang].steps.map((st, idx) => (
                  <li key={idx} className="border-l border-[var(--accent)] pl-2.5">{st}</li>
                ))}
              </ol>
            </div>
            <div>
              <div className="font-mono-num text-[10.5px] text-[var(--text-muted)] uppercase">
                {lang === "ka" ? "სადისკუსიო კითხვები კლასისთვის" : "DISCUSSION QUESTIONS"}
              </div>
              <ul className="mt-1.5 space-y-1.5 text-[13px] text-[var(--text-primary)]">
                {lesson[lang].discussionQuestions.map((q, idx) => (
                  <li key={idx}>• {q}</li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => jump(lesson.relatedNodeId)}
                className="mt-3 cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
              >
                {lang === "ka" ? "გახსენი მთავარი კვანძი ატლასში →" : "Open main node in Atlas →"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* #17 Family & Kids Evening Stories (12) */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "საბავშვო და საოჯახო საკითხავი · 12 თბილი ამბავი (8–14 წ.)" : "FAMILY & YOUTH EVENING STORIES · 12 TALES"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "საღამოს ამბები ოჯახთან ერთად წასაკითხად" : "Evening Stories to Read Together"}
          </h2>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {FAMILY_EVENING_STORIES.map((s) => {
            const loc = s[lang];
            return (
              <article key={s.id} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div>
                  <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">{s.ageGroup}</div>
                  <h3 className="font-display mt-1 text-[17.5px] font-semibold text-[var(--text-primary)]">{loc.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-[1.64] text-[var(--text-primary)]">{loc.story}</p>
                </div>
                <div className="mt-3 border-t border-[var(--border-hairline)] pt-2 text-[12px] italic text-[var(--text-secondary)]">
                  <strong className="not-italic text-[var(--accent-bright)]">
                    {lang === "ka" ? "სასაუბრო კითხვა: " : "Ask together: "}
                  </strong>
                  {loc.bedtimeQuestion}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/**
 * #19 Personal Discovery Map (Fog of War + Bookmarks) + #20 Printable QR-Code Poster Generator
 * Mounted inside ArtifactsView ("არქეოლოგია და სამყაროები").
 */
export function DiscoveryMapAndQrPosterSection() {
  const { lang, setLens, selectNode, selectedNodeId } = useAtlas();
  const [discovered, setDiscovered] = useState<string[]>([]);
  const [posterNodeId, setPosterNodeId] = useState<string>(selectedNodeId ?? "john-1");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DISCOVERY_KEY);
      const saved: string[] = raw ? (JSON.parse(raw) as string[]) : [];
      if (selectedNodeId && !saved.includes(selectedNodeId)) {
        const next = [...saved, selectedNodeId];
        setDiscovered(next);
        localStorage.setItem(DISCOVERY_KEY, JSON.stringify(next));
      } else {
        setDiscovered(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, [selectedNodeId]);

  const toggleDiscovered = (id: string) => {
    setDiscovered((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(DISCOVERY_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const pct = Math.round((discovered.length / KNOWLEDGE_GRAPH.nodes.length) * 100);
  const posterNode = NODE_BY_ID[posterNodeId] ?? KNOWLEDGE_GRAPH.nodes[0];
  const nodeUrl = `https://logos-atlas.tbilisimap.workers.dev/node/${posterNode.id}`;
  const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(nodeUrl)}`;

  const printQrPoster = () => {
    const win = window.open("", "_blank", "width=820,height=960");
    if (!win) return;
    const loc = posterNode[lang];
    win.document.write(`<!doctype html><html><head><title>${loc.name} — Logos Atlas</title>
      <style>
        body{font-family:Georgia,serif;background:#f7f4ee;color:#141311;padding:48px;max-width:680px;margin:0 auto;}
        .eyebrow{font-family:monospace;font-size:12px;letter-spacing:0.12em;color:#8e6b32;text-transform:uppercase;}
        h1{font-size:38px;margin:10px 0 8px;}
        .sub{font-size:18px;color:#57534a;margin-bottom:24px;}
        .box{border-top:2px solid #141311;border-bottom:1px solid #d5cfc3;padding:24px 0;font-size:16px;line-height:1.7;}
        .footer{display:flex;align-items:center;justify-content:space-between;margin-top:32px;gap:24px;}
        img{border:1px solid #d5cfc3;padding:6px;background:#fff;}
      </style></head><body>
      <div class="eyebrow">LOGOS ATLAS · ${posterNode.year}</div>
      <h1>${loc.name}</h1>
      <div class="sub">${loc.subtitle}</div>
      <div class="box">${loc.essence}</div>
      <div class="footer">
        <div><strong>${lang === "ka" ? "დაასკანერე QR კოდი სრული ატლასისთვის" : "Scan QR for full interactive Atlas node"}</strong><br/><span style="font-family:monospace;font-size:12px;color:#57534a">${nodeUrl}</span></div>
        <img src="${qrImgUrl}" width="140" height="140" alt="QR" />
      </div>
      <script>window.onload=()=>setTimeout(()=>window.print(),400);</script>
    </body></html>`);
    win.document.close();
  };

  return (
    <div className="space-y-6">
      {/* #19 Personal Discovery Map (Fog of War) */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "პირადი აღმოჩენების რუკა (FOG OF WAR)" : "PERSONAL DISCOVERY MAP (FOG OF WAR)"}
            </div>
            <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
              {lang === "ka"
                ? `აღმოჩენილია ${discovered.length} / ${KNOWLEDGE_GRAPH.nodes.length} კვანძი (${pct}%)`
                : `Discovered ${discovered.length} / ${KNOWLEDGE_GRAPH.nodes.length} Nodes (${pct}%)`}
            </h2>
          </div>
          <span className="text-[12px] text-[var(--text-muted)]">
            {lang === "ka" ? "დააჭირე კვანძს მოსანიშნად ან გასახსნელად" : "Click to mark studied or open"}
          </span>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
          <div className="h-full bg-[var(--accent)] transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {KNOWLEDGE_GRAPH.nodes.map((n) => {
            const isLit = discovered.includes(n.id);
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => toggleDiscovered(n.id)}
                onDoubleClick={() => {
                  setLens("atlas");
                  selectNode(n.id);
                }}
                title={`${n[lang].name} (${n.year})`}
                className={`cursor-pointer rounded-[4px] border px-2 py-1 text-[11px] transition ${
                  isLit
                    ? "border-[var(--accent)] bg-[var(--chrome-active-bg)] font-medium text-[var(--chrome-active-ink)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] opacity-60 hover:opacity-100"
                }`}
              >
                {isLit ? "● " : "○ "}
                {n[lang].shortName}
              </button>
            );
          })}
        </div>
      </section>

      {/* #20 Printable QR-Code Poster Generator */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ფიზიკურ-ციფრული ხიდი · QR პოსტერების გენერატორი" : "PHYSICAL-DIGITAL BRIDGE · QR POSTER GENERATOR"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "დასაბეჭდი A4 პოსტერი QR კოდით (სკოლებისა და მუზეუმებისთვის)" : "Printable A4 QR Poster for Classrooms & Exhibits"}
          </h2>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={posterNodeId}
              onChange={(e) => setPosterNodeId(e.target.value)}
              className="h-[34px] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12.5px] text-[var(--text-primary)]"
            >
              {KNOWLEDGE_GRAPH.nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n[lang].shortName} ({n.year})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={printQrPoster}
              className="h-[34px] cursor-pointer rounded-[6px] bg-[var(--chrome-active-bg)] px-4 font-mono-num text-[11.5px] font-medium text-[var(--chrome-active-ink)] hover:opacity-90"
            >
              {lang === "ka" ? "⎙ შექმენი QR პოსტერი (A4)" : "⎙ Print QR Poster (A4)"}
            </button>
          </div>

          <div className="font-mono-num text-[11px] text-[var(--text-muted)]">
            {nodeUrl}
          </div>
        </div>
      </section>
    </div>
  );
}
