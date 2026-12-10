"use client";

import React, { useMemo, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface HubCity {
  id: string;
  ka: string;
  en: string;
  x: number;
  y: number;
  century: string;
}

const HUBS: HubCity[] = [
  { id: "rome", ka: "რომი", en: "Rome", x: 18, y: 36, century: "I–XV ს." },
  { id: "athens", ka: "ათენი", en: "Athens", x: 43, y: 50, century: "V ძვ.წ.–VI ს." },
  { id: "athos", ka: "ათონის ივერთა", en: "Athos Iviron", x: 48, y: 40, century: "X–XII ს." },
  { id: "constantinople", ka: "კონსტანტინოპოლი", en: "Constantinople", x: 56, y: 37, century: "IV–XV ს." },
  { id: "alexandria", ka: "ალექსანდრია", en: "Alexandria", x: 54, y: 76, century: "III ძვ.წ.–VII ს." },
  { id: "sinai", ka: "სინას მთა", en: "Mount Sinai", x: 64, y: 84, century: "V–XI ს." },
  { id: "jerusalem", ka: "იერუსალიმი (ჯვარი)", en: "Jerusalem (Cross)", x: 67, y: 70, century: "I–XII ს." },
  { id: "antioch", ka: "შავი მთა / ანტიოქია", en: "Black Mtn / Antioch", x: 69, y: 54, century: "I–XI ს." },
  { id: "gelati", ka: "გელათი / ტაო-კლარჯეთი", en: "Gelati / Tao-Klarjeti", x: 82, y: 30, century: "IX–XII ს." },
];

type TravelMode = "summer-sea" | "winter-sea" | "overland";

const HISTORICAL_CORRIDORS: Record<string, { ka: string; en: string }> = {
  "athos->gelati": {
    ka: "გიორგი მთაწმინდელის ათონური რედაქციის ხელნაწერები შავი ზღვის გავლით ათონიდან საქართველოს მონასტრებში ჩადიოდა.",
    en: "Giorgi Mtatsmindeli's Athonite biblical recensions traveled across the Black Sea directly to Georgian monasteries.",
  },
  "antioch->gelati": {
    ka: "ეფრემ მცირის არეოპაგიტიკა და არსენ იყალთოელის „დოგმატიკონი“ შავი მთიდან გელათისა და იყალთოს აკადემიებში ჩამოვიდა.",
    en: "Ephrem Mtsire's Areopagitica and Arsen's Dogmatikon traveled from the Black Mountain to Ikalto and Gelati.",
  },
  "sinai->jerusalem": {
    ka: "იოანე ზოსიმეს სინას ქართული ხანმეტი პალიმფსესტები და იერუსალიმის ჯვრის მონასტრის წიგნთსაცავი ერთ უდაბნოს ხაზზე იყო.",
    en: "Ioane Zosime's Sinai Georgian palimpsests and Jerusalem's Monastery of the Cross formed a single desert scriptorium corridor.",
  },
  "alexandria->athens": {
    ka: "სეპტუაგინტის, ფილონისა და პლოტინის იდეები ალექსანდრიასა და ათენს შორის ხმელთაშუა ზღვის სწრაფი საზაფხულო გემებით მოძრაობდა.",
    en: "Septuagint, Philo, and Neoplatonic texts moved rapidly between Alexandria and Athens on summer Mediterranean grain ships.",
  },
  "constantinople->gelati": {
    ka: "იოანე პეტრიწი მანგანის აკადემიიდან (კონსტანტინოპოლი) და პეტრიწონიდან გელათში პროკლესა და პლატონის კომენტარებით დაბრუნდა.",
    en: "Ioane Petritsi brought Proclus and Mangana Academy scholarship from Constantinople directly to Gelati.",
  },
};

export function ManuscriptRoutesLab() {
  const { lang } = useAtlas();
  const [fromId, setFromId] = useState<string>("athos");
  const [toId, setToId] = useState<string>("gelati");
  const [mode, setMode] = useState<TravelMode>("summer-sea");

  const fromHub = HUBS.find((h) => h.id === fromId) ?? HUBS[2];
  const toHub = HUBS.find((h) => h.id === toId) ?? HUBS[8];

  const stats = useMemo(() => {
    const dx = toHub.x - fromHub.x;
    const dy = toHub.y - fromHub.y;
    const rawUnits = Math.sqrt(dx * dx + dy * dy);
    const km = Math.max(120, Math.round(rawUnits * 38));
    // Ancient & medieval realistic speeds (ORBIS benchmark: ~110 km/day summer sea, ~65 km/day winter sea, ~32 km/day overland mule/caravan)
    const speed = mode === "summer-sea" ? 110 : mode === "winter-sea" ? 62 : 32;
    const days = Math.max(2, Math.round(km / speed));
    const corridorNote =
      HISTORICAL_CORRIDORS[`${fromHub.id}->${toHub.id}`] ??
      HISTORICAL_CORRIDORS[`${toHub.id}->${fromHub.id}`] ?? {
        ka: `${fromHub.ka} ↔ ${toHub.ka} — ანტიკური და შუა საუკუნეების სამონასტრო-სავაჭრო დერეფანი, რომლითაც წერილები, კოდექსები და მთარგმნელები მოგზაურობდნენ.`,
        en: `${fromHub.en} ↔ ${toHub.en} — ancient Mediterranean-Caucasus scholarly corridor carrying codices, letters, and translators.`,
      };
    return { km, days, corridorNote };
  }, [fromHub, toHub, mode]);

  const ctrlX = (fromHub.x + toHub.x) / 2;
  const ctrlY = Math.max(8, (fromHub.y + toHub.y) / 2 - (mode === "overland" ? 12 : -8));
  const routePath = `M ${fromHub.x} ${fromHub.y} Q ${ctrlX} ${ctrlY} ${toHub.x} ${toHub.y}`;

  return (
    <section className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "STANFORD ORBIS მოდელი · ხელნაწერთა მოგზაურობის სიმულატორი"
              : "STANFORD ORBIS MODEL · MANUSCRIPT TRAVEL SIMULATOR"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "რამდენ დღეში მოგზაურობდა იდეა და ხელნაწერი?"
              : "How Many Days Did an Idea Take to Travel?"}
          </h2>
        </div>

        <div className="inline-flex rounded-[6px] bg-[var(--bg-elevated)] p-0.5">
          {(
            [
              ["summer-sea", lang === "ka" ? "ზაფხულის ზღვა" : "Summer Sea"],
              ["winter-sea", lang === "ka" ? "ზამთრის ზღვა" : "Winter Sea"],
              ["overland", lang === "ka" ? "სახმელეთო გზა" : "Overland"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11.5px] font-medium transition ${
                mode === id
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(20,19,17,0.1)]"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        {/* Interactive Map */}
        <div className="relative overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          <svg viewBox="0 0 100 100" className="h-[260px] w-full" preserveAspectRatio="xMidYMid meet">
            {/* Coordinate grid */}
            <g stroke="var(--ring-guide)" strokeWidth="0.35">
              {[20, 40, 60, 80].map((v) => (
                <React.Fragment key={v}>
                  <line x1={v} y1="0" x2={v} y2="100" />
                  <line x1="0" y1={v} x2="100" y2={v} />
                </React.Fragment>
              ))}
            </g>
            {/* Coastlines */}
            <path
              d="M 0 16 L 14 22 L 24 34 L 31 44 L 37 37 L 45 48 L 53 45 L 55 37 L 64 36 L 74 30 L 86 35 L 100 32 L 100 0 L 0 0 Z"
              fill="var(--bg-subtle)"
              stroke="var(--border-hairline)"
              strokeWidth="0.45"
            />
            <path
              d="M 55 43 L 66 44 L 74 52 L 69 68 L 65 77 L 54 78 L 42 74 L 28 73 L 16 70 L 0 74 L 0 100 L 100 100 L 100 42 L 82 40 L 72 41 Z"
              fill="var(--bg-subtle)"
              stroke="var(--border-hairline)"
              strokeWidth="0.45"
            />

            {/* Animated Manuscript Corridor */}
            <path
              key={`${fromHub.id}-${toHub.id}-${mode}`}
              d={routePath}
              pathLength={1}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.4"
              strokeDasharray={mode === "overland" ? "2 1.5" : undefined}
              className="anim-chord-ink"
            />

            {/* Hub Cities */}
            {HUBS.map((hub) => {
              const isEnd = hub.id === fromHub.id || hub.id === toHub.id;
              return (
                <g
                  key={hub.id}
                  className="cursor-pointer"
                  onClick={() => {
                    if (hub.id !== fromHub.id) setToId(hub.id);
                  }}
                >
                  {isEnd && (
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="3.8"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="0.6"
                      className="anim-ripple"
                    />
                  )}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isEnd ? 2.1 : 1.3}
                    fill={isEnd ? "var(--accent)" : "var(--text-secondary)"}
                  />
                  <text
                    x={hub.x}
                    y={hub.id === "athos" ? hub.y + 5.2 : hub.id === "constantinople" ? hub.y - 3.6 : hub.y - 3}
                    textAnchor="middle"
                    fontSize="2.5"
                    fontWeight={isEnd ? "700" : "500"}
                    fill={isEnd ? "var(--text-primary)" : "var(--text-muted)"}
                    fontFamily="var(--font-sans)"
                  >
                    {hub[lang]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Route Telemetry & Historical Note */}
        <div className="flex flex-col justify-between space-y-3">
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <select
                aria-label="Origin hub"
                value={fromId}
                onChange={(e) => setFromId(e.target.value)}
                className="h-[34px] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 text-[12px] text-[var(--text-primary)]"
              >
                {HUBS.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h[lang]}
                  </option>
                ))}
              </select>
              <select
                aria-label="Destination hub"
                value={toId}
                onChange={(e) => setToId(e.target.value)}
                className="h-[34px] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 text-[12px] text-[var(--text-primary)]"
              >
                {HUBS.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                <div className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                  {lang === "ka" ? "სავარაუდო დრო" : "EST. TRAVEL TIME"}
                </div>
                <div className="font-display mt-0.5 text-[28px] font-semibold text-[var(--accent-bright)]">
                  ~{stats.days} {lang === "ka" ? "დღე" : "days"}
                </div>
              </div>
              <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                <div className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                  {lang === "ka" ? "მანძილი" : "DISTANCE"}
                </div>
                <div className="font-display mt-0.5 text-[28px] font-semibold text-[var(--text-primary)]">
                  {stats.km.toLocaleString()} {lang === "ka" ? "კმ" : "km"}
                </div>
              </div>
            </div>

            <p className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-[12.5px] leading-[1.65] text-[var(--text-secondary)]">
              {stats.corridorNote[lang]}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["athos", "gelati", lang === "ka" ? "ათონი → გელათი" : "Athos → Gelati"],
                ["antioch", "gelati", lang === "ka" ? "შავი მთა → გელათი" : "Black Mtn → Gelati"],
                ["sinai", "jerusalem", lang === "ka" ? "სინა → იერუსალიმი" : "Sinai → Jerusalem"],
                ["alexandria", "athens", lang === "ka" ? "ალექსანდრია → ათენი" : "Alexandria → Athens"],
              ] as const
            ).map(([a, b, label]) => (
              <button
                key={`${a}-${b}`}
                type="button"
                onClick={() => {
                  setFromId(a);
                  setToId(b);
                }}
                className="cursor-pointer rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-1 font-mono-num text-[10.5px] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
