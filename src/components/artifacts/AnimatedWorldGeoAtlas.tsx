"use client";

import React, { useEffect, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

export interface GeoAtlasCenter {
  id: string;
  sinceYear: number;
  x: number;
  y: number;
  nodeId: string;
  ka: { name: string; role: string; milestone: string };
  en: { name: string; role: string; milestone: string };
}

export const WORLD_GEO_CENTERS: GeoAtlasCenter[] = [
  {
    id: "sinai",
    sinceYear: -1250,
    x: 525,
    y: 356,
    nodeId: "exodus",
    ka: { name: "სინას მთა", role: "10 მცნება · სინური მრავალთავი", milestone: "ძვ.წ. 1250 — აღთქმა; IX ს. — ქართული პალიმფსესტების ცენტრი." },
    en: { name: "Mount Sinai", role: "Ten Commandments · Georgian Codices", milestone: "1250 BC Covenant; 9th c. Georgian palimpsest treasury." },
  },
  {
    id: "jerusalem",
    sinceYear: -1000,
    x: 562,
    y: 306,
    nodeId: "peter-iberian",
    ka: { name: "იერუსალიმი", role: "ტაძარი · გოლგოთა · ჯვრის მონასტერი", milestone: "ძვ.წ. 1000 — დავითის ქალაქი; 430 წ. — ბირ ელ-ყუტის ქართული მოზაიკა." },
    en: { name: "Jerusalem", role: "Temple · Golgotha · Monastery of the Cross", milestone: "1000 BC City of David; 430 AD Bir el-Qutt Georgian mosaic." },
  },
  {
    id: "athens",
    sinceYear: -450,
    x: 345,
    y: 238,
    nodeId: "plato",
    ka: { name: "ათენი", role: "ფილოსოფია · პავლეს არეოპაგი", milestone: "ძვ.წ. 450 — სოკრატე და პლატონი; 50 წ. — პავლეს დიალოგი." },
    en: { name: "Athens", role: "Philosophy · Paul's Areopagus", milestone: "450 BC Socrates & Plato; 50 AD Paul's Areopagus dialogue." },
  },
  {
    id: "alexandria",
    sinceYear: -250,
    x: 452,
    y: 332,
    nodeId: "septuagint",
    ka: { name: "ალექსანდრია", role: "სეპტუაგინტა · ალექსანდრიის ბიბლიოთეკა", milestone: "ძვ.წ. 250 — ბიბლიის პირველი ბერძნული თარგმანი (70 მთარგმნელი)." },
    en: { name: "Alexandria", role: "Septuagint · Great Library", milestone: "250 BC First Greek translation of the Hebrew Bible (LXX)." },
  },
  {
    id: "rome",
    sinceYear: 60,
    x: 165,
    y: 185,
    nodeId: "augustine",
    ka: { name: "რომი", role: "პეტრე და პავლე · დასავლური ეკლესია", milestone: "I ს. — მოციქულთა მოწამეობა და ხმელთაშუა ზღვის ქრისტიანული ქსელი." },
    en: { name: "Rome", role: "Peter & Paul · Western Christendom", milestone: "1st c. Apostolic witness and Mediterranean church network." },
  },
  {
    id: "constantinople",
    sinceYear: 330,
    x: 446,
    y: 175,
    nodeId: "chrysostom",
    ka: { name: "კონსტანტინოპოლი", role: "აია-სოფია · მსოფლიო კრებები", milestone: "330 წ. — აღმოსავლეთ რომის დედაქალაქი და წმ. იოანე ოქროპირი." },
    en: { name: "Constantinople", role: "Hagia Sophia · Ecumenical Councils", milestone: "330 AD Imperial capital and home of St. John Chrysostom." },
  },
  {
    id: "mtskheta",
    sinceYear: 337,
    x: 752,
    y: 138,
    nodeId: "st-nino",
    ka: { name: "მცხეთა (ქართლი)", role: "სვეტიცხოველი · ჯვარი · წმ. ნინო", milestone: "337 წ. — საქართველოს გაქრისტიანება და ვაზის ჯვარი." },
    en: { name: "Mtskheta (Georgia)", role: "Svetitskhoveli · Jvari · St. Nino", milestone: "337 AD Baptism of Kartli and the Grapevine Cross." },
  },
  {
    id: "cappadocia",
    sinceYear: 370,
    x: 562,
    y: 214,
    nodeId: "basil-great",
    ka: { name: "კაპადოკია", role: "ბასილიადა · კაპადოკიელი მამები", milestone: "372 წ. — პირველი საჯარო საავადმყოფო და სამების თეოლოგია." },
    en: { name: "Cappadocia", role: "Basiliad Hospital · Cappadocian Fathers", milestone: "372 AD First public hospital and Trinitarian philosophy." },
  },
  {
    id: "tao-klarjeti",
    sinceYear: 780,
    x: 682,
    y: 162,
    nodeId: "grigol-khandzteli",
    ka: { name: "ტაო-კლარჯეთი", role: "ხანძთა · ოშკი · შატბერდი", milestone: "VIII–X სს. — გრიგოლ ხანძთელის სამონასტრო და საგანმანათლებლო აღორძინება." },
    en: { name: "Tao-Klarjeti", role: "Khandzta · Oshki · Shatberdi", milestone: "8th–10th c. St. Grigol Khandzteli's monastic renaissance." },
  },
  {
    id: "athos",
    sinceYear: 980,
    x: 386,
    y: 196,
    nodeId: "giorgi-mtatsmindeli",
    ka: { name: "ათონი (ივირონი)", role: "ექვთიმე და გიორგი მთაწმინდელები", milestone: "980 წ. — ქართული ლიტერატურისა და თარგმანის ოქროს კერა." },
    en: { name: "Mt. Athos (Iviron)", role: "Ekvtime & Giorgi Mtatsmindeli", milestone: "980 AD Premier Georgian translation and manuscript hub." },
  },
  {
    id: "black-mountain",
    sinceYear: 1050,
    x: 586,
    y: 256,
    nodeId: "ephrem-mtsire",
    ka: { name: "შავი მთა (ანტიოქია)", role: "ეფრემ მცირის ფილოლოგიური სკოლა", milestone: "XI ს. — სამეცნიერო თარგმანისა და ფილოსოფიური ტერმინოლოგიის სკოლა." },
    en: { name: "Black Mountain", role: "Ephrem Mtsire's Philological School", milestone: "11th c. Critical translation and philosophical terminology school." },
  },
  {
    id: "gelati",
    sinceYear: 1106,
    x: 718,
    y: 120,
    nodeId: "petritsi",
    ka: { name: "გელათის აკადემია", role: "„ახალი ათენი“ · დავით IV · პეტრიწი", milestone: "1106 წ. — ქართული ოქროს ხანის უნივერსიტეტი." },
    en: { name: "Gelati Academy", role: "'The New Athens' · David IV · Petritsi", milestone: "1106 AD Golden Age Georgian academy of sciences & theology." },
  },
];

const GEO_ROUTES: Array<{ from: string; to: string; sinceYear: number }> = [
  { from: "sinai", to: "jerusalem", sinceYear: -1000 },
  { from: "jerusalem", to: "alexandria", sinceYear: -250 },
  { from: "jerusalem", to: "athens", sinceYear: 50 },
  { from: "athens", to: "rome", sinceYear: 60 },
  { from: "jerusalem", to: "mtskheta", sinceYear: 337 },
  { from: "cappadocia", to: "constantinople", sinceYear: 370 },
  { from: "cappadocia", to: "mtskheta", sinceYear: 370 },
  { from: "mtskheta", to: "tao-klarjeti", sinceYear: 780 },
  { from: "jerusalem", to: "sinai", sinceYear: 864 },
  { from: "sinai", to: "athos", sinceYear: 980 },
  { from: "athos", to: "black-mountain", sinceYear: 1050 },
  { from: "tao-klarjeti", to: "gelati", sinceYear: 1106 },
  { from: "athos", to: "gelati", sinceYear: 1106 },
];

const CENTER_BY_ID = Object.fromEntries(WORLD_GEO_CENTERS.map((c) => [c.id, c]));

const ERA_PRESETS = [
  { year: -1000, ka: "ძვ. აღთქმა", en: "Old Test." },
  { year: -250, ka: "ათენი & LXX", en: "Athens & LXX" },
  { year: 65, ka: "მოციქულები", en: "Apostles" },
  { year: 380, ka: "მამები & მცხეთა", en: "Fathers & Kartli" },
  { year: 1150, ka: "გელათის ხანა", en: "Golden Age" },
];

function formatGeoYear(y: number, lang: "ka" | "en"): string {
  if (y < 0) return lang === "ka" ? `${Math.abs(y)} ძვ.წ.` : `${Math.abs(y)} BC`;
  return lang === "ka" ? `${y} ახ.წ.` : `${y} AD`;
}

/**
 * 3,500-Year Animated Geo-Historical Atlas (1400 BC -> 1200 AD) with Time Slider.
 */
export function AnimatedWorldGeoAtlas() {
  const { lang, selectNode, setLens } = useAtlas();
  const [year, setYear] = useState<number>(1150);
  const [playing, setPlaying] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string>("gelati");

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setYear((prev) => {
        if (prev >= 1200) {
          setPlaying(false);
          return 1200;
        }
        return Math.min(1200, prev + 85);
      });
    }, 220);
    return () => window.clearInterval(timer);
  }, [playing]);

  const activeCenters = WORLD_GEO_CENTERS.filter((c) => c.sinceYear <= year);
  const selected =
    CENTER_BY_ID[selectedId] && CENTER_BY_ID[selectedId].sinceYear <= year
      ? CENTER_BY_ID[selectedId]
      : activeCenters[activeCenters.length - 1] ?? WORLD_GEO_CENTERS[0];

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? "3,500-წლიანი ანიმირებული გეო-ატლასი · ხმელთაშუაზღვისპირეთი და კავკასია"
              : "3,500-Year Animated Geo-Atlas · Mediterranean & Caucasus"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka"
              ? "სულიერი ცენტრების მოძრაობა დროში (1400 ძვ.წ. — 1200 ახ.წ.)"
              : "How Spiritual Centers Shifted Across Time (1400 BC – 1200 AD)"}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono-num rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[13px] font-semibold tabular-nums text-[var(--accent-bright)]">
            {formatGeoYear(year, lang)}
          </span>
          <button
            type="button"
            onClick={() => {
              if (!playing && year >= 1200) setYear(-1350);
              setPlaying((p) => !p);
            }}
            className="tactile-press cursor-pointer rounded-[5px] border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]"
          >
            {playing
              ? lang === "ka"
                ? "პაუზა"
                : "Pause"
              : lang === "ka"
                ? "▶ დროის გაშვება"
                : "▶ Play Timeline"}
          </button>
        </div>
      </div>

      {/* Time Slider + 5 Era Quick-Jumps */}
      <div className="mt-4 space-y-2.5">
        <input
          type="range"
          min={-1400}
          max={1200}
          step={10}
          value={year}
          onChange={(e) => {
            setPlaying(false);
            setYear(Number(e.target.value));
          }}
          aria-label={lang === "ka" ? "ისტორიული წლის სლაიდერი" : "Historical year slider"}
          className="h-1.5 w-full cursor-pointer accent-[var(--accent)]"
        />
        <div className="flex flex-wrap gap-1.5">
          {ERA_PRESETS.map((p) => (
            <button
              key={p.year}
              type="button"
              onClick={() => {
                setPlaying(false);
                setYear(p.year);
              }}
              className={`tactile-press cursor-pointer rounded-[5px] border px-2.5 py-1 text-[11px] ${
                Math.abs(year - p.year) < 120
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {p[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Stylized Architectural SVG Geo-Map */}
      <div className="mt-4 overflow-x-auto rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
        <svg viewBox="0 0 880 410" className="h-auto w-full min-w-[640px]">
          {/* Latitude / Longitude hairlines */}
          {[90, 180, 270, 360].map((yPos) => (
            <line key={yPos} x1="20" y1={yPos} x2="860" y2={yPos} stroke="var(--border-hairline)" strokeDasharray="2 5" />
          ))}
          {[160, 340, 520, 700].map((xPos) => (
            <line key={xPos} x1={xPos} y1="20" x2={xPos} y2="390" stroke="var(--border-hairline)" strokeDasharray="2 5" />
          ))}

          {/* Regional water & landmass labels */}
          <text x="270" y="305" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" opacity="0.55">
            {lang === "ka" ? "ხმელთაშუა ზღვა" : "MEDITERRANEAN SEA"}
          </text>
          <text x="580" y="102" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" opacity="0.55">
            {lang === "ka" ? "შავი ზღვა" : "BLACK SEA"}
          </text>
          <text x="720" y="92" fill="var(--accent-bright)" fontSize="10" fontFamily="var(--font-mono)" opacity="0.8">
            {lang === "ka" ? "საქართველო · კავკასია" : "GEORGIA · CAUCASUS"}
          </text>

          {/* Animated Active Knowledge Routes */}
          {GEO_ROUTES.map((rt) => {
            const a = CENTER_BY_ID[rt.from];
            const b = CENTER_BY_ID[rt.to];
            if (!a || !b) return null;
            const visible = rt.sinceYear <= year;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2 - 26;
            return (
              <path
                key={`${rt.from}-${rt.to}`}
                d={`M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={visible ? 1.8 : 0.8}
                strokeOpacity={visible ? 0.65 : 0.08}
                style={{ transition: "stroke-opacity 260ms var(--ease)" }}
              />
            );
          })}

          {/* 12 Spiritual Centers */}
          {WORLD_GEO_CENTERS.map((c) => {
            const active = c.sinceYear <= year;
            const isSelected = selected?.id === c.id;
            const isGeorgia = c.id === "mtskheta" || c.id === "gelati" || c.id === "tao-klarjeti";
            return (
              <g
                key={c.id}
                className={active ? "cursor-pointer" : "pointer-events-none"}
                onClick={() => active && setSelectedId(c.id)}
                opacity={active ? 1 : 0.22}
                style={{ transition: "opacity 240ms var(--ease)" }}
              >
                {isSelected && active && (
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={14}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="1.2"
                  />
                )}
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isSelected ? 6.5 : isGeorgia ? 5.5 : 4.8}
                  fill={isGeorgia ? "var(--accent-bright)" : "var(--text-primary)"}
                  stroke="var(--bg-canvas)"
                  strokeWidth="1.5"
                />
                <text
                  x={c.x}
                  y={c.y - 12}
                  textAnchor="middle"
                  fill={isSelected ? "var(--accent-bright)" : "var(--text-primary)"}
                  fontSize="10.5"
                  fontWeight={isSelected ? "600" : "400"}
                >
                  {c[lang].name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Focused Center Detail Card */}
      {selected && (
        <div
          key={selected.id}
          className="editorial-enter mt-3.5 flex flex-col justify-between gap-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:flex-row md:items-center"
        >
          <div>
            <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
              {formatGeoYear(selected.sinceYear, lang)} · {selected[lang].name} · {selected[lang].role}
            </div>
            <p className="mt-1 text-[13.5px] leading-[1.6] text-[var(--text-primary)]">
              {selected[lang].milestone}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setLens("atlas");
              selectNode(selected.nodeId);
            }}
            className="tactile-press shrink-0 self-start cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline md:self-center"
          >
            {lang === "ka" ? "ატლასში გახსნა →" : "Open in Atlas →"}
          </button>
        </div>
      )}
    </section>
  );
}
