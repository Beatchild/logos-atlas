"use client";

import React from "react";
import { useAtlas } from "@/state/AtlasContext";

interface ScriptCard {
  id: string;
  century: string;
  sample: string;
  highlight?: boolean;
  ka: {
    name: string;
    creator: string;
    note: string;
  };
  en: {
    name: string;
    creator: string;
    note: string;
  };
}

const SCRIPTS: ScriptCard[] = [
  {
    id: "georgian",
    century: "IV–V სს. / 4th–5th c.",
    sample: "ႮႨႰႥႤႪႨႧႢႠႬ ႨႷႭ ႱႨႲႷႳႠჂ",
    highlight: true,
    ka: {
      name: "ქართული ასომთავრული",
      creator: "პალესტინის ბირ ელ-ყუტისა (430 წ.) და ბოლნისის (494 წ.) წარწერები",
      note: "მსოფლიოს ერთ-ერთი უძველესი ბიბლიური თარგმანი — IV–V საუკუნის ხანმეტი სახარებები და ფსალმუნები.",
    },
    en: {
      name: "Georgian Asomtavruli",
      creator: "Bir el-Qutt (430 AD) & Bolnisi Sioni (494 AD) inscriptions",
      note: "Among the earliest Bible translations in history—5th-century Khanmeti Gospels and Psalms.",
    },
  },
  {
    id: "armenian",
    century: "405 AD",
    sample: "Ի սկզբանէ էր Բանն",
    ka: {
      name: "სომხური დამწერლობა",
      creator: "მესროპ მაშტოცი (405 წ.)",
      note: "შეიქმნა უშუალოდ წმინდა წერილის სომხურად თარგმნისთვის; პირველი ნათარგმნი წინადადება იგავთა წიგნიდან იყო.",
    },
    en: {
      name: "Armenian Alphabet",
      creator: "Mesrop Mashtots (405 AD)",
      note: "Created expressly to translate Scripture into Armenian; its first translated sentence came from Proverbs.",
    },
  },
  {
    id: "coptic",
    century: "III–IV სს. / 3rd–4th c.",
    sample: "Ϩⲛ̄ ⲧⲉϩⲟⲩⲉⲓⲧⲉ ⲛⲉϥϣⲟⲟⲡ ⲛ̄ϭⲓ ⲡϣⲁϫⲉ",
    ka: {
      name: "კოპტური დამწერლობა (ეგვიპტე)",
      creator: "ალექსანდრიისა და ზემო ეგვიპტის ბერები",
      note: "ბერძნული ანბანი + 7 დემოტური ეგვიპტური ნიშანი — შემოინახა უძველესი ქრისტიანული და ნაგ-ჰამადის ტექსტები.",
    },
    en: {
      name: "Coptic Script (Egypt)",
      creator: "Alexandrian & Upper Egyptian monastic circles",
      note: "Greek alphabet fused with 7 Demotic signs—preserving early Egyptian Bibles and desert wisdom.",
    },
  },
  {
    id: "gothic",
    century: "350 AD",
    sample: "𐌹𐌽 𐌰𐌽𐌰𐍃𐍄𐍉𐌳𐌴𐌹𐌽𐌰𐌹 𐍅𐌰𐍃 𐍅𐌰𐌿𐍂𐌳",
    ka: {
      name: "გოთური ანბანი",
      creator: "ეპისკოპოსი ულფილა (IV ს.)",
      note: "გერმანიკული ენების უძველესი წერილობითი ძეგლი (ვერცხლის კოდექსი — Codex Argenteus).",
    },
    en: {
      name: "Gothic Alphabet",
      creator: "Bishop Ulfilas (4th c.)",
      note: "Earliest substantial written monument of any Germanic language (Codex Argenteus).",
    },
  },
  {
    id: "cyrillic",
    century: "863 AD",
    sample: "Въ начѧлѣ бѣ Слово",
    ka: {
      name: "გლაგოლიცა და კირილიცა",
      creator: "წმ. კირილე და მეთოდე (IX ს.)",
      note: "შეიქმნა სლავური ხალხებისთვის სახარებისა და ლიტურგიის მშობლიურ ენაზე წასაკითხად.",
    },
    en: {
      name: "Glagolitic & Cyrillic",
      creator: "Sts. Cyril and Methodius (863 AD)",
      note: "Devised so Slavic peoples could read the Gospels and celebrate liturgy in their own tongue.",
    },
  },
  {
    id: "geez",
    century: "IV–V სს. / 4th–5th c.",
    sample: "ቀዳሚሁ ቃል ውእቱ",
    ka: {
      name: "ეთიოპიური გეეზი (Ge'ez)",
      creator: "აქსუმის სამეფო · ცხრა წმინდა მამა",
      note: "ეთიოპიის 81-წიგნიან ბიბლიაში შემოინახა ენოქისა და იუბილეთა წიგნების სრული ტექსტი.",
    },
    en: {
      name: "Ethiopic Ge'ez",
      creator: "Kingdom of Aksum · The Nine Saints",
      note: "Preserved the complete texts of 1 Enoch and Jubilees inside Ethiopia's 81-book canon.",
    },
  },
];

export function AlphabetsLab() {
  const { lang } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "იოანე 1:1 · 6 ცივილიზაციის დამწერლობა"
            : "JOHN 1:1 · 6 SCRIPTS CATALYZED BY SCRIPTURE"}
        </div>
        <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "როგორ გააჩინა ბიბლიის თარგმანმა მსოფლიოს ანბანები"
            : "How Bible Translation Gave Birth to World Alphabets"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ერთი და იგივე მუხლი („პირველითგან იყო სიტყუაჲ“) ექვს უძველეს დამწერლობაში, რომლებიც წმინდა წერილის თარგმნამ შექმნა ან გააცოცხლა."
            : "The exact same opening phrase ('In the beginning was the Word') rendered across six historic scripts catalyzed or preserved by biblical translation."}
        </p>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {SCRIPTS.map((s) => {
          const loc = s[lang];
          return (
            <article
              key={s.id}
              className={[
                "flex flex-col rounded-xl border p-4",
                s.highlight
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]",
              ].join(" ")}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <span className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                  {s.century}
                </span>
              </div>

              <div className="my-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 text-center font-serif-ed text-[15.5px] tracking-[0.03em] text-[var(--text-primary)]">
                {s.sample}
              </div>

              <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                {loc.creator}
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                {loc.note}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
