"use client";

import React from "react";
import { useAtlas } from "@/state/AtlasContext";

const FORGOTTEN_WORLDS = [
  {
    id: "xian",
    year: "781 AD",
    region: "Xi'an, Tang China",
    ka: {
      title: "სიანის სტელა — ქრისტიანობა ტანის დინასტიის ჩინეთში",
      desc: "VII–VIII საუკუნეებში სირიელი ბერები აბრეშუმის გზით ჩინეთში ჩავიდნენ და ქრისტიანული თეოლოგია დაოისტური და ბუდისტური ტერმინებით თარგმნეს („ბრწყინვალე მოძღვრება“).",
    },
    en: {
      title: "The Xi'an Stele — Tang Dynasty China",
      desc: "By 635 AD, Syriac monks traveled the Silk Road to Chang'an, translating Christian theology into Chinese using Daoist and Buddhist philosophical vocabulary ('The Luminous Religion').",
    },
  },
  {
    id: "lalibela",
    year: "XII–XIII სს.",
    region: "Lalibela, Ethiopia",
    ka: {
      title: "ლალიბელა — კლდეში ნაკვეთი 11 ტაძარი",
      desc: "მთლიანი წითელი ბაზალტის კლდეში ზემოდან ქვემოთ გამოკვეთილი ტაძრები და ეთიოპიის 81-წიგნიანი ბიბლიური ტრადიცია.",
    },
    en: {
      title: "Lalibela — Eleven Monolithic Rock-Hewn Churches",
      desc: "Carved top-down from single blocks of volcanic rock in Ethiopia, home to an unbroken 4th-century Christian civilization and an 81-book biblical canon.",
    },
  },
  {
    id: "kerala",
    year: "52 AD",
    region: "Kerala, South India",
    ka: {
      title: "ინდოეთის წმ. თომას ქრისტიანები (მალაბარი)",
      desc: "ევროპელი მისიონერების ჩასვლამდე 1,400 წლით ადრე სამხრეთ ინდოეთში უკვე არსებობდა სირიულ-მალაიალამური ქრისტიანული თემი.",
    },
    en: {
      title: "St. Thomas Christians of Kerala, India",
      desc: "Flourishing in South India 1,400 years before European ships arrived, blending Syriac liturgy with Indian social and architectural traditions.",
    },
  },
  {
    id: "nubia",
    year: "VI–XIV სს.",
    region: "Faras & Dongola, Sudan",
    ka: {
      title: "ნუბიის აფრიკული ქრისტიანული სამეფოები",
      desc: "ნილოსის ზემო წელზე 800 წლის განმავლობაში ყვაოდა ფარასის ფრესკები და ძველი ნუბიური ლიტურგიული მწერლობა.",
    },
    en: {
      title: "Christian Kingdoms of Nubia (Makuria & Alodia)",
      desc: "For 800 years along the Upper Nile, Nubian cathedrals produced luminous frescoes (Faras) and liturgical manuscripts in Old Nubian.",
    },
  },
];

const GEORGIAN_HAGIOGRAPHY = [
  {
    year: "475 AD",
    ka: { title: "წმ. შუშანიკის წამება (იაკობ ცურტაველი)", desc: "უძველესი შემონახული ქართული ლიტერატურული ძეგლი — ქალის ღირსებისა და სინდისის თავისუფლების დრამა სპარსული იმპერიის წინაშე." },
    en: { title: "Martyrdom of St. Shushanik (475 AD)", desc: "Oldest surviving work of Georgian literature—a gripping drama of a woman's conscience and dignity confronting imperial coercion." },
  },
  {
    year: "786 AD",
    ka: { title: "აბო თბილელი (იოანე საბანისძე)", desc: "ბაღდადელი არაბი მენელსაცხებლე, რომელმაც თბილისში ქრისტიანობა მიიღო — პოლიტიკური და კულტურული შეხვედრის დოკუმენტი VIII საუკუნის კავკასიაში." },
    en: { title: "St. Abo of Tbilisi (786 AD)", desc: "A young Arab perfumer from Baghdad who embraced Christianity in Tbilisi—an extraordinary window into 8th-century Caucasian pluralism." },
  },
  {
    year: "830–951 AD",
    ka: { title: "გრიგოლ ხანძთელი (გიორგი მერჩულე)", desc: "ტაო-კლარჯეთის სამონასტრო აკადემიები, სკრიპტორიუმები და ქართული კულტურული თვითშეგნების ფორმულა." },
    en: { title: "Grigol of Khandzta (951 AD)", desc: "How Tao-Klarjeti monasteries built a network of libraries, scriptoria, and cultural unity across medieval Georgia." },
  },
];

const MONASTERY_PILLARS = [
  {
    ka: { name: "სკრიპტორიუმი და თარგმანი", detail: "გელათი, იყალთო, ათონი — არისტოტელე, პროკლე, დამასკელი." },
    en: { name: "Scriptorium & Translation", detail: "Gelati, Ikalto, Athos — Aristotle, Proclus, John of Damascus." },
  },
  {
    ka: { name: "ალავერდისა და იყალთოს მარანი", detail: "1,500-წლიანი ქვევრის მეღვინეობა, ლიტურგიული ღვინო და ენდემური ვაზის დაცვა." },
    en: { name: "Alaverdi & Ikalto Qvevri Cellars", detail: "1,500-year clay-vessel winemaking preserving endemic Georgian grape varieties." },
  },
  {
    ka: { name: "აკუსტიკა და პოლიფონია", detail: "კედლებში ჩაშენებული კერამიკული რეზონატორები 3-ხმიანი გალობისთვის." },
    en: { name: "Stone Acoustics & Polyphony", detail: "Embedded acoustic clay vessels tuned for 3-voice liturgical harmony." },
  },
  {
    ka: { name: "მედიცინა და ასტრონომია", detail: "მცენარეული აფთიაქები, „ბასილიადის“ ტრადიციის საავადმყოფოები და კალენდრის გამოთვლა." },
    en: { name: "Medicine & Timekeeping", detail: "Herbal infirmaries inspired by St. Basil's Basiliad alongside astronomical calendars." },
  },
];

export function ForgottenWorldsAndMonastery() {
  const { lang } = useAtlas();

  return (
    <div className="space-y-6">
      {/* #38 Forgotten Christian Worlds */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "გლობალური ისტორია · ევროპის მიღმა"
              : "GLOBAL HISTORY BEYOND EUROPE"}
          </div>
          <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "დავიწყებული ქრისტიანული სამყაროები (ჩინეთი · ინდოეთი · ნუბია · ეთიოპია)"
              : "Forgotten Christian Worlds (China · India · Nubia · Ethiopia)"}
          </h2>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {FORGOTTEN_WORLDS.map((w) => (
            <article
              key={w.id}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div className="flex items-center justify-between font-mono-num text-[10.5px]">
                <span className="text-[var(--accent-bright)]">{w.year}</span>
                <span className="text-[var(--text-muted)]">{w.region}</span>
              </div>
              <h3 className="font-display mt-1 text-[19px] font-semibold text-[var(--text-primary)]">
                {w[lang].title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {w[lang].desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* #59 Georgian Hagiography + #60 Monastery as Innovation Hub */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--era-ot)] uppercase">
            {lang === "ka"
              ? "ქართული ჰაგიოგრაფია და მონასტრის ეკოსისტემა"
              : "GEORGIAN HAGIOGRAPHY & MONASTIC INNOVATION HUB"}
          </div>
          <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "შუშანიკიდან იყალთოსა და ალავერდის მარნებამდე"
              : "From St. Shushanik to the Monastic Cellars of Alaverdi & Ikalto"}
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-3">
            {GEORGIAN_HAGIOGRAPHY.map((h, i) => (
              <div
                key={i}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">{h.year}</div>
                <h3 className="font-display mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">
                  {h[lang].title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                  {h[lang].desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {MONASTERY_PILLARS.map((p, i) => (
              <div
                key={i}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
              >
                <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                  {p[lang].name}
                </div>
                <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{p[lang].detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
