"use client";

import React, { useState } from "react";
import { polarToXY } from "@/domain/circosLayout";
import { useAtlas } from "@/state/AtlasContext";

interface FeastStop {
  id: string;
  angle: number;
  season: "spring" | "summer" | "autumn" | "winter";
  ka: {
    christian: string;
    hebrew: string;
    month: string;
    otRoot: string;
    meaning: string;
  };
  en: {
    christian: string;
    hebrew: string;
    month: string;
    otRoot: string;
    meaning: string;
  };
}

const FEASTS: FeastStop[] = [
  {
    id: "pascha",
    angle: 0,
    season: "spring",
    ka: {
      christian: "აღდგომა (პასექი)",
      hebrew: "პესახი (Pesach · პასექი)",
      month: "გაზაფხული · ნისანი",
      otRoot: "გამოსვლა 12 — ეგვიპტის მონობიდან გათავისუფლება და გაზაფხულის პირველი სავსემთვარეობა.",
      meaning: "დროის ცენტრი: ისტორიული განთავისუფლება იქცა სიკვდილისა და დროის დაძლევის დღესასწაულად.",
    },
    en: {
      christian: "Pascha / Easter",
      hebrew: "Pesach (Passover)",
      month: "Spring · Nisan",
      otRoot: "Exodus 12 — liberation from Egypt, anchored to the first full moon after the spring equinox.",
      meaning: "Pivot of the liturgical year: historical liberation expands into triumph over death itself.",
    },
  },
  {
    id: "pentecost",
    angle: 60,
    season: "spring",
    ka: {
      christian: "სულთმოფენობა (ორმოცდაათობა)",
      hebrew: "შავუოთი (Shavuot · 50-ე დღე)",
      month: "გაზაფხული/ზაფხული · სივანი",
      otRoot: "სინას მთაზე ათი მცნების (თორას) მიცემა პასექიდან ზუსტად 50-ე დღეს.",
      meaning: "ქვის ფილებზე დაწერილი რჯული სულთმოფენობაზე ადამიანის გულში დაწერილ ენებად და ერთობად იქცევა.",
    },
    en: {
      christian: "Pentecost (50th Day)",
      hebrew: "Shavuot (Feast of Weeks)",
      month: "Late Spring · Sivan",
      otRoot: "Giving of the Torah on Mount Sinai exactly 50 days after Passover.",
      meaning: "Law written on stone tablets becomes the living Spirit spoken in every human language (Acts 2).",
    },
  },
  {
    id: "transfiguration",
    angle: 130,
    season: "summer",
    ka: {
      christian: "ფერისცვალება (თაბორის ნათელი)",
      hebrew: "სუქოთი (Sukkot · კარვობა)",
      month: "აგვისტო · თიშრეის ექო",
      otRoot: "უდაბნოს კარვები და ღრუბლის სვეტი („გავაკეთოთ სამი კარავი“ — მათე 17:4).",
      meaning: "შეუქმნელი ნათლისა და მთელი მატერიალური ბუნების (პირველნაყოფის) კურთხევა.",
    },
    en: {
      christian: "Transfiguration (Mount Tabor)",
      hebrew: "Sukkot (Feast of Booths)",
      month: "August · Harvest",
      otRoot: "Wilderness Tabernacles & Shekinah cloud ('Let us make three booths', Matt 17:4).",
      meaning: "Blessing of firstfruits and revelation of uncreated light transfiguring material creation.",
    },
  },
  {
    id: "indiction",
    angle: 190,
    season: "autumn",
    ka: {
      christian: "საეკლესიო ახალი წელი და ჯვართამაღლება",
      hebrew: "როშ ჰაშანა და იომ ქიფური",
      month: "სექტემბერი · თიშრეი",
      otRoot: "ძველი აღთქმის სამოქალაქო ახალი წელი, მიტევების დღე და იუბილეს წელი (ლევიანნი 25).",
      meaning: "ბიზანტიურ-ქართული საეკლესიო წელი სწორედ სექტემბერში იწყება — სინანულისა და განახლების ნიშნით.",
    },
    en: {
      christian: "Ecclesiastical New Year & Exaltation of the Cross",
      hebrew: "Rosh Hashanah & Yom Kippur",
      month: "September · Tishrei",
      otRoot: "Biblical New Year, Day of Atonement, and the Jubilee year of release (Leviticus 25).",
      meaning: "The Byzantine and Georgian liturgical calendar opens in September with renewal and repentance.",
    },
  },
  {
    id: "nativity",
    angle: 265,
    season: "winter",
    ka: {
      christian: "შობა და ნათლისღება (განცხადება)",
      hebrew: "ხანუქა (სინათლის განახლება)",
      month: "ზამთრის ნაბუნიობა · დეკ.–იან.",
      otRoot: "მაკაბელთა ტაძრის განახლება და წელიწადის ყველაზე ბნელ ღამეში სინათლის ანთება (იოანე 10:22).",
      meaning: "მზის მობრუნების წერტილზე იოანე 1:5-ის კოსმოსური ექო: „ნათელი ბნელსა შინა ჩანს“.",
    },
    en: {
      christian: "Nativity & Theophany (Epiphany)",
      hebrew: "Hanukkah (Feast of Lights)",
      month: "Winter Solstice · Dec–Jan",
      otRoot: "Rededication of the Temple during the darkest season of the year (John 10:22).",
      meaning: "Cosmic echo of John 1:5 at the winter solstice: 'The light shines in the darkness.'",
    },
  },
  {
    id: "lent",
    angle: 318,
    season: "winter",
    ka: {
      christian: "დიდი მარხვა (40 დღე)",
      hebrew: "40 დღე სინაზე · 40 წელი უდაბნოში",
      month: "გვიანი ზამთარი",
      otRoot: "მოსეს 40-დღიანი მარხვა სინას მთაზე და ისრაელის 40-წლიანი გზა აღთქმული მიწისკენ.",
      meaning: "შინაგანი გაწმენდისა და აკედიის დაძლევის ყოველწლიური სულიერი ლაბორატორია.",
    },
    en: {
      christian: "Great Lent (40 Days)",
      hebrew: "40 Days on Sinai · 40 Years in Wilderness",
      month: "Late Winter",
      otRoot: "Moses's 40-day fast on Mount Sinai and Israel's 40-year pilgrimage toward renewal.",
      meaning: "An annual 40-day school of watchfulness, fasting, and interior freedom before spring.",
    },
  },
];

export function LiturgicalWheel() {
  const { lang, eraColors } = useAtlas();
  const [selectedId, setSelectedId] = useState<string>("pascha");

  const active = FEASTS.find((f) => f.id === selectedId) ?? FEASTS[0];
  const loc = active[lang];

  const seasonColor = (s: FeastStop["season"]) => {
    if (s === "spring") return eraColors.ot;
    if (s === "summer") return eraColors.nt;
    if (s === "autumn") return eraColors.modern;
    return eraColors.patristic;
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "დროის წრე · ებრაული დღესასწაულები → ქრისტიანული კალენდარი"
            : "THE WHEEL OF TIME · HEBREW FEASTS → CHRISTIAN LITURGICAL YEAR"}
        </div>
        <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "როგორ გადაიზარდა ძველი აღთქმის რიტმი ლიტურგიულ წრეში"
            : "How Old Testament Sacred Time Shaped the Liturgical Cycle"}
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-[340px_1fr] md:items-center">
        <div className="mx-auto w-full max-w-[340px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
          <svg viewBox="0 0 340 340" className="h-auto w-full select-none">
            <circle cx="170" cy="170" r="118" fill="none" stroke="var(--ring-guide)" strokeWidth="1.2" />
            <circle
              cx="170"
              cy="170"
              r="76"
              fill="none"
              stroke="var(--ring-guide)"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <text
              x="170"
              y="164"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              {lang === "ka" ? "მზე · მთვარე" : "SOLAR · LUNAR"}
            </text>
            <text
              x="170"
              y="182"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="15"
              fontWeight="600"
              fontFamily="var(--font-display)"
            >
              {lang === "ka" ? "დროის წრე" : "Sacred Year"}
            </text>

            {FEASTS.map((f) => {
              const pt = polarToXY(170, 170, 118, f.angle);
              const lbl = polarToXY(170, 170, 146, f.angle);
              const isSel = f.id === selectedId;
              const col = seasonColor(f.season);
              return (
                <g
                  key={f.id}
                  onClick={() => setSelectedId(f.id)}
                  className="cursor-pointer"
                >
                  <circle cx={pt.x} cy={pt.y} r="18" fill="transparent" />
                  {isSel && (
                    <circle cx={pt.x} cy={pt.y} r="13" fill="none" stroke={col} strokeWidth="1.4" />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSel ? 8 : 6}
                    fill={isSel ? col : "var(--bg-surface)"}
                    stroke={col}
                    strokeWidth="1.8"
                  />
                  <text
                    x={lbl.x}
                    y={lbl.y + 3}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight={isSel ? "700" : "500"}
                    fontFamily="var(--font-sans)"
                    fill={isSel ? "var(--text-primary)" : "var(--text-secondary)"}
                  >
                    {f[lang].christian.split(" ")[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
          <div className="font-mono-num text-[11px] text-[var(--accent-bright)]">
            {loc.month}
          </div>
          <h3 className="font-display mt-0.5 text-[24px] font-semibold text-[var(--text-primary)]">
            {loc.christian}
          </h3>
          <div className="mt-1 font-mono-num text-[12px] text-[var(--era-antiquity)]">
            ← {loc.hebrew}
          </div>

          <div className="mt-4 space-y-3 border-t border-[var(--border-hairline)] pt-4 text-[13.5px]">
            <div>
              <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--era-ot)] uppercase">
                {lang === "ka" ? "ძველი აღთქმის სათავე" : "OLD TESTAMENT PROTOTYPE"}
              </div>
              <p className="mt-0.5 text-[var(--text-primary)]">{loc.otRoot}</p>
            </div>
            <div>
              <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--era-patristic)] uppercase">
                {lang === "ka" ? "ქრისტიანული გარდასახვა" : "LITURGICAL TRANSFORMATION"}
              </div>
              <p className="mt-0.5 text-[var(--text-secondary)]">{loc.meaning}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
