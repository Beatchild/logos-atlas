"use client";

import React, { useEffect, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface ChurchZone {
  id: "narthex" | "nave" | "dome" | "ambo" | "iconostasis" | "sanctuary";
  number: string;
  ka: { name: string; kidHint: string; meaning: string };
  en: { name: string; kidHint: string; meaning: string };
}

const CHURCH_ZONES: ChurchZone[] = [
  {
    id: "narthex",
    number: "01",
    ka: {
      name: "ნართექსი (შესასვლელი)",
      kidHint: "ხმაურიდან სიჩუმეში გადასვლის კარიბჭე",
      meaning: "ადრე აქ კათაკმევლები (ვინც ნათლობისთვის ემზადებოდა) იდგნენ. დღეს ეს არის ადგილი, სადაც ქალაქის აჩქარებას გარეთ ტოვებ.",
    },
    en: {
      name: "Narthex (Vestibule)",
      kidHint: "The threshold from city noise into stillness",
      meaning: "Historically where catechumens prepared for baptism; today the quiet decompression space before entering the nave.",
    },
  },
  {
    id: "nave",
    number: "02",
    ka: {
      name: "ნავი (მთავარი სივრცე)",
      kidHint: "სიტყვა „ნავი“ ლათინურად ხომალდს ნიშნავს",
      meaning: "მორწმუნეთა საერთო სივრცე — ტაძარი ხომალდია, რომელიც ადამიანებს ცხოვრების ქარიშხალში აღმოსავლეთისკენ მიაცილებს.",
    },
    en: {
      name: "Nave (Main Hall)",
      kidHint: "From Latin 'navis'—a ship sailing east",
      meaning: "The shared gathering vessel carrying the community together through life's storms toward the rising light.",
    },
  },
  {
    id: "dome",
    number: "03",
    ka: {
      name: "კონუსური გუმბათი და პანტოკრატორი",
      kidHint: "ქართული ტაძრის ცისკენ აწვდილი გვირგვინი",
      meaning: "გუმბათი ცას განასახიერებს; მის თაღში ქრისტე ყოვლისმპყრობელი (პანტოკრატორი) იხატება, სარკმლებიდან კი სინათლე ცენტრში ეშვება.",
    },
    en: {
      name: "Conical Dome & Pantocrator",
      kidHint: "Georgia's signature skyward crown of stone",
      meaning: "Symbolizes the vault of heaven; Christ Pantocrator looks down from the apex while light pours through the drum windows.",
    },
  },
  {
    id: "ambo",
    number: "04",
    ka: {
      name: "ამბიონი (შემაღლებული ადგილი)",
      kidHint: "აქედან იკითხება სახარება და ქადაგება",
      meaning: "საკურთხევლის წინ მდებარე ნახევარწრიული საფეხური — სიმბოლურად ის მთაა, საიდანაც იესო ხალხს ესაუბრებოდა.",
    },
    en: {
      name: "Ambo (Elevated Step)",
      kidHint: "Where the Gospel is proclaimed aloud",
      meaning: "The raised step before the iconostasis—symbolizing the hillside from which Jesus taught the crowd.",
    },
  },
  {
    id: "iconostasis",
    number: "05",
    ka: {
      name: "კანკელი (ხატების კედელი)",
      kidHint: "არა ბარიერი, არამედ ფანჯარა ცისკენ",
      meaning: "ქართულ ტაძრებში ხშირად დაბალი, ჩუქურთმებიანი ქვის კანკელია (მაგ. ატენი, სამთავისი) — იგი ხილულ და უხილავ სამყაროს აერთიანებს.",
    },
    en: {
      name: "Iconostasis (Carved Screen)",
      kidHint: "Not a wall that hides, but a window to heaven",
      meaning: "In medieval Georgia, low carved stone chancels united the nave and sanctuary, displaying Christ, Mary, and local saints.",
    },
  },
  {
    id: "sanctuary",
    number: "06",
    ka: {
      name: "საკურთხეველი და აღმოსავლეთის აფსიდა",
      kidHint: "ტაძრის გული — ყოველთვის აღმოსავლეთით",
      meaning: "აქ დგას წმინდა ტრაპეზი და აფსიდაზე იხატება ღვთისმშობელი „უვრცესი ცათა“. ტაძარი ყოველთვის მზის ამოსვლისკენაა მიმართული.",
    },
    en: {
      name: "Sanctuary & Eastern Apse",
      kidHint: "The heart of the church—always facing east",
      meaning: "Houses the Holy Altar beneath the apse mosaic of the Theotokos, oriented toward the rising sun of Pascha.",
    },
  },
];

/** 1. Interactive Animated SVG Cross-Section of a Georgian Cross-Dome Church */
export function AnimatedChurchCrossSection() {
  const { lang } = useAtlas();
  const [activeId, setActiveId] = useState<ChurchZone["id"]>("dome");
  const current = CHURCH_ZONES.find((z) => z.id === activeId) ?? CHURCH_ZONES[2];

  const zoneFill = (id: ChurchZone["id"]) =>
    activeId === id ? "var(--accent-soft)" : "var(--bg-canvas)";
  const zoneStroke = (id: ChurchZone["id"]) =>
    activeId === id ? "var(--accent)" : "var(--border-hover)";

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-3.5">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ინტერაქტიული არქიტექტურული ჭრილი · დააწექი ნებისმიერ სივრცეს"
            : "Interactive Architectural Cross-Section · Click Any Zone"}
        </div>
        <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "ქართული ჯვარ-გუმბათოვანი ტაძრის ანატომია"
            : "Anatomy of a Georgian Cross-Dome Church"}
        </h2>
      </div>

      <div className="grid items-center gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Architectural SVG Cross-Section */}
        <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 md:p-4">
          <svg
            viewBox="0 0 640 310"
            className="h-auto w-full"
            role="img"
            aria-label={lang === "ka" ? "ქართული ტაძრის ჭრილი" : "Georgian Church Cross-Section"}
          >
            {/* Ground baseline */}
            <line x1="24" y1="274" x2="616" y2="274" stroke="var(--border-hairline)" strokeWidth="1.5" />

            {/* 1. Narthex (Left entrance) */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId("narthex")}
              onMouseEnter={() => setActiveId("narthex")}
            >
              <rect
                x="44"
                y="164"
                width="96"
                height="110"
                fill={zoneFill("narthex")}
                stroke={zoneStroke("narthex")}
                strokeWidth={activeId === "narthex" ? "2" : "1.2"}
                style={{ transition: "fill 200ms var(--ease), stroke 200ms var(--ease)" }}
              />
              <path
                d="M 76 274 L 76 218 A 16 16 0 0 1 108 218 L 108 274"
                fill="none"
                stroke={zoneStroke("narthex")}
                strokeWidth="1.2"
              />
              <text x="92" y="192" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                01
              </text>
            </g>

            {/* 2. Nave (Central Hall) */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId("nave")}
              onMouseEnter={() => setActiveId("nave")}
            >
              <rect
                x="140"
                y="134"
                width="240"
                height="140"
                fill={zoneFill("nave")}
                stroke={zoneStroke("nave")}
                strokeWidth={activeId === "nave" ? "2" : "1.2"}
                style={{ transition: "fill 200ms var(--ease), stroke 200ms var(--ease)" }}
              />
              <text x="220" y="214" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                02 · {lang === "ka" ? "ნავი" : "NAVE"}
              </text>
            </g>

            {/* 3. Conical Georgian Dome & Drum */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId("dome")}
              onMouseEnter={() => setActiveId("dome")}
            >
              {/* Drum */}
              <rect
                x="220"
                y="76"
                width="80"
                height="58"
                fill={zoneFill("dome")}
                stroke={zoneStroke("dome")}
                strokeWidth={activeId === "dome" ? "2" : "1.2"}
                style={{ transition: "fill 200ms var(--ease), stroke 200ms var(--ease)" }}
              />
              {/* Conical roof */}
              <polygon
                points="214,76 260,26 306,76"
                fill={zoneFill("dome")}
                stroke={zoneStroke("dome")}
                strokeWidth={activeId === "dome" ? "2" : "1.2"}
                style={{ transition: "fill 200ms var(--ease), stroke 200ms var(--ease)" }}
              />
              {/* Cross finial */}
              <line x1="260" y1="8" x2="260" y2="26" stroke="var(--accent)" strokeWidth="1.8" />
              <line x1="254" y1="15" x2="266" y2="15" stroke="var(--accent)" strokeWidth="1.8" />
              {/* Narrow drum windows */}
              <rect x="236" y="92" width="7" height="24" rx="3" fill="none" stroke={zoneStroke("dome")} strokeWidth="1" />
              <rect x="256.5" y="92" width="7" height="24" rx="3" fill="none" stroke={zoneStroke("dome")} strokeWidth="1" />
              <rect x="277" y="92" width="7" height="24" rx="3" fill="none" stroke={zoneStroke("dome")} strokeWidth="1" />
              <text x="260" y="66" textAnchor="middle" fill="var(--accent-bright)" fontSize="10" fontFamily="var(--font-mono)">
                03
              </text>
            </g>

            {/* 4. Ambo (Step before Iconostasis) */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId("ambo")}
              onMouseEnter={() => setActiveId("ambo")}
            >
              <rect
                x="352"
                y="246"
                width="48"
                height="28"
                fill={zoneFill("ambo")}
                stroke={zoneStroke("ambo")}
                strokeWidth={activeId === "ambo" ? "2" : "1.2"}
                style={{ transition: "fill 200ms var(--ease), stroke 200ms var(--ease)" }}
              />
              <text x="376" y="264" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                04
              </text>
            </g>

            {/* 5. Iconostasis (Carved Stone Chancel Screen) */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId("iconostasis")}
              onMouseEnter={() => setActiveId("iconostasis")}
            >
              <rect
                x="400"
                y="168"
                width="26"
                height="106"
                fill={zoneFill("iconostasis")}
                stroke={zoneStroke("iconostasis")}
                strokeWidth={activeId === "iconostasis" ? "2" : "1.2"}
                style={{ transition: "fill 200ms var(--ease), stroke 200ms var(--ease)" }}
              />
              <text x="413" y="158" textAnchor="middle" fill="var(--accent-bright)" fontSize="10" fontFamily="var(--font-mono)">
                05
              </text>
            </g>

            {/* 6. Sanctuary & Eastern Apse */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId("sanctuary")}
              onMouseEnter={() => setActiveId("sanctuary")}
            >
              <path
                d="M 426 146 L 520 146 Q 586 146 586 210 L 586 274 L 426 274 Z"
                fill={zoneFill("sanctuary")}
                stroke={zoneStroke("sanctuary")}
                strokeWidth={activeId === "sanctuary" ? "2" : "1.2"}
                style={{ transition: "fill 200ms var(--ease), stroke 200ms var(--ease)" }}
              />
              {/* Holy Altar */}
              <rect x="484" y="232" width="44" height="42" fill="none" stroke={zoneStroke("sanctuary")} strokeWidth="1.2" />
              <text x="506" y="200" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                06 · {lang === "ka" ? "აღმოსავლეთი →" : "EAST →"}
              </text>
            </g>

            {/* Subtle compass legend */}
            <text x="44" y="295" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
              {lang === "ka" ? "← დასავლეთი (შესასვლელი)" : "← WEST (ENTRANCE)"}
            </text>
            <text x="586" y="295" textAnchor="end" fill="var(--accent-bright)" fontSize="9.5" fontFamily="var(--font-mono)">
              {lang === "ka" ? "აღმოსავლეთი (მზის ამოსვლა) →" : "EAST (SUNRISE) →"}
            </text>
          </svg>
        </div>

        {/* Zone Selector + Decoded Detail */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {CHURCH_ZONES.map((z) => {
              const active = z.id === activeId;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActiveId(z.id)}
                  className={`tactile-press cursor-pointer rounded-[5px] border px-2.5 py-1 text-[11.5px] ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]"
                  }`}
                >
                  {z.number} · {z[lang].name.split(" (")[0]}
                </button>
              );
            })}
          </div>

          <article
            key={current.id}
            className="editorial-enter rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:p-5"
          >
            <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
              {current.number} / 06
            </div>
            <h3 className="font-display mt-1 text-[19px] font-semibold text-[var(--text-primary)]">
              {current[lang].name}
            </h3>
            <p className="mt-1.5 text-[12.5px] font-medium text-[var(--accent-bright)]">
              {current[lang].kidHint}
            </p>
            <p className="mt-2.5 border-l-2 border-[var(--accent)] pl-3 text-[13.5px] leading-[1.66] text-[var(--text-primary)]">
              {current[lang].meaning}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

interface CorridorStop {
  id: string;
  year: string;
  x: number;
  y: number;
  nodeId: string;
  ka: { place: string; treasure: string };
  en: { place: string; treasure: string };
}

const CORRIDOR_STOPS: CorridorStop[] = [
  {
    id: "jerusalem",
    year: "430 წ.",
    x: 90,
    y: 165,
    nodeId: "peter-iberian",
    ka: { place: "იერუსალიმი", treasure: "ბირ ელ-ყუტის მოზაიკა და ჯვრის მონასტერი" },
    en: { place: "Jerusalem", treasure: "Bir el-Qutt mosaic & Monastery of the Cross" },
  },
  {
    id: "sinai",
    year: "864 წ.",
    x: 205,
    y: 190,
    nodeId: "ioane-zosime",
    ka: { place: "სინას მთა", treasure: "864 წლის სინური მრავალთავი და პალიმფსესტები" },
    en: { place: "Mount Sinai", treasure: "864 AD Sinai Mravaltavi & ancient palimpsests" },
  },
  {
    id: "black-mountain",
    year: "XI ს.",
    x: 335,
    y: 120,
    nodeId: "ephrem-mtsire",
    ka: { place: "შავი მთა", treasure: "ეფრემ მცირის ფილოლოგიური მთარგმნელობითი სკოლა" },
    en: { place: "Black Mountain", treasure: "Ephrem Mtsire's philological translation academy" },
  },
  {
    id: "athos",
    year: "980 წ.",
    x: 455,
    y: 92,
    nodeId: "giorgi-mtatsmindeli",
    ka: { place: "ათონი (ივირონი)", treasure: "ექვთიმე და გიორგი მთაწმინდელების ოქროს ბიბლიოთეკა" },
    en: { place: "Mt. Athos (Iviron)", treasure: "Ekvtime & Giorgi Mtatsmindeli's library" },
  },
  {
    id: "gelati",
    year: "1106 წ.",
    x: 615,
    y: 78,
    nodeId: "petritsi",
    ka: { place: "გელათი", treasure: "დავით აღმაშენებლის „ახალი ათენი“ და იოანე პეტრიწი" },
    en: { place: "Gelati Academy", treasure: "King David's 'New Athens' & Ioane Petritsi" },
  },
  {
    id: "ikalto",
    year: "XII ს.",
    x: 750,
    y: 105,
    nodeId: "arsen-ikaltoeli",
    ka: { place: "იყალთო", treasure: "არსენ იყალთოელის აკადემია და დოგმატიკონი" },
    en: { place: "Ikalto Academy", treasure: "Arsen Ikaltoeli's academy & Dogmatikon" },
  },
];

/** 2. Animated SVG Manuscript Corridor Map (Jerusalem -> Sinai -> Black Mountain -> Athos -> Gelati -> Ikalto) */
export function AnimatedManuscriptCorridorSvg() {
  const { lang, selectNode, setLens } = useAtlas();
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => {
        if (prev >= CORRIDOR_STOPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [playing]);

  const activeStop = CORRIDOR_STOPS[activeIdx] ?? CORRIDOR_STOPS[0];
  const polylinePoints = CORRIDOR_STOPS.map((s) => `${s.x},${s.y}`).join(" ");
  const totalLen = 780;
  const ratio = activeIdx / (CORRIDOR_STOPS.length - 1);

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-3.5 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? "ანიმირებული მარშრუტი · V–XII საუკუნეები"
              : "Animated Route · 5th–12th Centuries"}
          </div>
          <h2 className="font-display mt-1 text-[21px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka"
              ? "ქართული წიგნის ცოცხალი გზა: იერუსალიმიდან იყალთომდე"
              : "The Living Book Corridor: Jerusalem to Ikalto"}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            if (!playing && activeIdx >= CORRIDOR_STOPS.length - 1) setActiveIdx(0);
            setPlaying((p) => !p);
          }}
          className="tactile-press self-start cursor-pointer rounded-[5px] border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] md:self-auto"
        >
          {playing
            ? lang === "ka"
              ? "პაუზა"
              : "Pause"
            : lang === "ka"
              ? "▶ მარშრუტის გაშვება"
              : "▶ Animate Route"}
        </button>
      </div>

      <div className="overflow-x-auto rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
        <svg viewBox="0 0 840 230" className="h-auto w-full min-w-[600px]">
          {/* Subtle coordinate grid */}
          <line x1="20" y1="60" x2="820" y2="60" stroke="var(--border-hairline)" strokeDasharray="3 4" />
          <line x1="20" y1="130" x2="820" y2="130" stroke="var(--border-hairline)" strokeDasharray="3 4" />
          <line x1="20" y1="200" x2="820" y2="200" stroke="var(--border-hairline)" strokeDasharray="3 4" />

          {/* Full muted corridor */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="var(--border-hover)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Animated brass corridor drawn via stroke-dashoffset */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeDasharray={totalLen}
            strokeDashoffset={totalLen * (1 - ratio)}
            style={{ transition: "stroke-dashoffset 450ms var(--ease)" }}
          />

          {CORRIDOR_STOPS.map((stop, idx) => {
            const reached = idx <= activeIdx;
            const current = idx === activeIdx;
            return (
              <g
                key={stop.id}
                className="cursor-pointer"
                onClick={() => {
                  setPlaying(false);
                  setActiveIdx(idx);
                }}
              >
                {current && (
                  <circle
                    cx={stop.x}
                    cy={stop.y}
                    r={14}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={current ? 6.5 : 5}
                  fill={reached ? "var(--accent)" : "var(--bg-elevated)"}
                  stroke={reached ? "var(--accent-bright)" : "var(--border-hover)"}
                  strokeWidth="1.5"
                />
                <text
                  x={stop.x}
                  y={stop.y - 16}
                  textAnchor="middle"
                  fill={current ? "var(--accent-bright)" : "var(--text-muted)"}
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {stop.year}
                </text>
                <text
                  x={stop.x}
                  y={stop.y + 24}
                  textAnchor="middle"
                  fill={current ? "var(--text-primary)" : "var(--text-secondary)"}
                  fontSize="11.5"
                  fontWeight={current ? "600" : "400"}
                >
                  {stop[lang].place}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        key={activeStop.id}
        className="editorial-enter mt-3 flex flex-col justify-between gap-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 md:flex-row md:items-center"
      >
        <div>
          <span className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
            {activeIdx + 1} / {CORRIDOR_STOPS.length} · {activeStop.year} · {activeStop[lang].place}
          </span>
          <p className="mt-0.5 text-[13.5px] text-[var(--text-primary)]">
            {activeStop[lang].treasure}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setLens("atlas");
            selectNode(activeStop.nodeId);
          }}
          className="tactile-press shrink-0 self-start cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline md:self-center"
        >
          {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
        </button>
      </div>
    </section>
  );
}
