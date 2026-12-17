"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface VisualIdeaCard {
  id: string;
  num: string;
  image: string;
  captionKa: string;
  captionEn: string;
  titleKa: string;
  titleEn: string;
  original: string;
  simpleKa: string;
  simpleEn: string;
  exampleKa: string;
  exampleEn: string;
  todayKa: string;
  todayEn: string;
  nodeId: string;
}

const VISUAL_IDEAS: VisualIdeaCard[] = [
  {
    id: "logos-idea",
    num: "01",
    image: "/plates/creation-of-adam.jpg",
    captionKa: "მიქელანჯელო · ადამის შექმნა",
    captionEn: "Michelangelo · Creation of Adam",
    titleKa: "რა არის „ლოგოსი“?",
    titleEn: "What is 'Logos'?",
    original: "Λόγος · სიტყუაჲ",
    simpleKa:
      "სამყარო შემთხვევითი ქაოსი კი არ არის — მას აქვს შინაგანი აზრი, მუსიკა და წესრიგი. იოანეს სახარება ამბობს, რომ ეს აზრი ცივი კანონი კი არა, ცოცხალი პიროვნებაა.",
    simpleEn:
      "The universe is not meaningless chaos—it carries deep order and meaning. John's Gospel says that this deepest meaning is not a cold formula, but a living Person.",
    exampleKa:
      "წარმოიდგინე მუსიკალური პარტიტურა: ნოტები ფურცელზე მხოლოდ მელანია, სანამ მუსიკოსი არ დაუკრავს. ლოგოსი არის ის, ვინც სამყაროს ნოტებს ცოცხალ მუსიკად აქცევს.",
    exampleEn:
      "Think of a musical score: notes on paper are just ink until a musician plays them. Logos is what turns the universe's code into living music.",
    todayKa:
      "ალგორითმებისა და ხმაურის ეპოქაში ლოგოსი გვახსენებს, რომ ადამიანის სიტყვასა და ცხოვრებას ნამდვილი წონა და საზრისი აქვს.",
    todayEn:
      "In an age of endless noise and algorithms, Logos reminds us that human speech and life carry real, indestructible meaning.",
    nodeId: "maximus",
  },
  {
    id: "agape-idea",
    num: "02",
    image: "/plates/rembrandt-prodigal.jpg",
    captionKa: "რემბრანდტი · უძღები შვილის დაბრუნება (1669)",
    captionEn: "Rembrandt · Return of the Prodigal Son (1669)",
    titleKa: "რით განსხვავდება „აგაპე“ ჩვეულებრივი სიყვარულისგან?",
    titleEn: "How is 'Agape' different from ordinary love?",
    original: "Ἀγάπη · სიყუარული",
    simpleKa:
      "ჩვეულებრივ გვიყვარს ის, ვინც მოგვწონს ან სარგებელს გვაძლევს. აგაპე კი არის არჩევანი — უსურვო სხვას სიკეთე მაშინაც კი, როცა სანაცვლოდ არაფერს ელი.",
    simpleEn:
      "Ordinarily we love what flatters or benefits us. Agape is the free decision to will another person's good even when you expect nothing back.",
    exampleKa:
      "რემბრანდტის ნახატზე მამა შვილს არც კი ეკითხება, სად დახარჯა ქონება — უბრალოდ ორივე ხელს მხრებზე ადებს და სახლში იღებს.",
    exampleEn:
      "In Rembrandt's painting, the father doesn't interrogate the returning son about wasted wealth—he simply places both hands on his shoulders and welcomes him home.",
    todayKa:
      "ეს არის ერთადერთი ძალა, რომელსაც შეუძლია გაწყვიტოს წყენის, შურისძიებისა და ციფრული სიძულვილის ჯაჭვი.",
    todayEn:
      "It is the only force strong enough to break cycles of resentment, retaliation, and online polarization.",
    nodeId: "corinthians-13",
  },
  {
    id: "icon-idea",
    num: "03",
    image: "/plates/rublev-trinity.jpg",
    captionKa: "წმ. ანდრია რუბლიოვი · წმინდა სამება (1425)",
    captionEn: "St. Andrei Rublev · Holy Trinity (1425)",
    titleKa: "რატომ არ ჰგავს ხატი ჩვეულებრივ ფოტოს?",
    titleEn: "Why doesn't an Icon look like a photograph?",
    original: "Εἰκών · უკუპერსპექტივა",
    simpleKa:
      "ხატი არ ცდილობს ფოტოსავით ასახოს გარეგნობა — იგი ხატავს ადამიანის სულიერ შინაარსს. ხაზები შენსკენ იხსნება (უკუპერსპექტივა), რათა ხატმა თავად „შემოგხედოს“.",
    simpleEn:
      "An icon does not copy surface appearances like a camera—it reveals inner radiance. Its lines open toward you (reverse perspective) so the icon meets your gaze.",
    exampleKa:
      "რუბლიოვის „სამებაში“ მაგიდის წინა მხარე ღიაა — ეს ცარიელი ადგილი სპეციალურად შენთვისაა დატოვებული, რომ სუფრას შეუერთდე.",
    exampleEn:
      "In Rublev's Trinity, the front side of the table is deliberately left open—inviting you into the circle of hospitality.",
    todayKa:
      "სქროლვის კულტურაში, სადაც სურათებს წამში ვატარებთ, ხატი გვასწავლის შეჩერებას და ყურადღებით დაკვირვებას.",
    todayEn:
      "In a swipe-and-scroll culture, iconography teaches us how to slow down and truly see.",
    nodeId: "andrei-rublev",
  },
  {
    id: "metanoia-idea",
    num: "04",
    image: "/plates/sermon-mount.jpg",
    captionKa: "მთაზე ქადაგება · მათე 5–7",
    captionEn: "Sermon on the Mount · Matthew 5–7",
    titleKa: "რას ნიშნავს სინანული სინამდვილეში?",
    titleEn: "What does Repentance (Metanoia) really mean?",
    original: "Μετάνοια · გონების განახლება",
    simpleKa:
      "სინანული არ არის საკუთარი თავის სიძულვილი ან უიმედო დარდი. ბერძნული სიტყვა „მეტანოია“ ნიშნავს „გონების გარდაქმნას“ — შეამჩნიო, რომ არასწორი გზით მიდიოდი და სინათლისკენ შემობრუნდე.",
    simpleEn:
      "Repentance is not self-hatred or hopeless guilt. The Greek word 'metanoia' literally means changing your mind—realizing you were heading the wrong way and turning toward light.",
    exampleKa:
      "როცა მანქანით არასწორ გზაზე შეუხვევ, საჭესთან ტირილს კი არ იწყებ, არამედ მშვიდად უხვევ უკან და სწორ მარშრუტზე ბრუნდები.",
    exampleEn:
      "When you take a wrong turn while driving, you don't sit paralyzed in shame—you calmly turn around and get back on the right road.",
    todayKa:
      "შეცდომის აღიარების უნარი დღეს ფსიქოლოგიური სიძლიერისა და ზრდის მთავარი ნიშანია.",
    todayEn:
      "The courage to admit a mistake and change direction is the truest sign of inner strength.",
    nodeId: "matthew-sermon",
  },
  {
    id: "georgia-bridge",
    num: "05",
    image: "/plates/gelati-monastery.jpg",
    captionKa: "გელათის აკადემია · დავით აღმაშენებელი (1106)",
    captionEn: "Gelati Academy · King David IV (1106)",
    titleKa: "რატომ უწოდეს გელათს „სხვა ათენი“?",
    titleEn: "Why was Gelati called 'Another Athens'?",
    original: "გელათი · XII ს.",
    simpleKa:
      "საქართველოს ოქროს ხანაში რწმენა და მეცნიერება ერთმანეთს კი არ ებრძოდა, არამედ ერთ ჭერქვეშ ცხოვრობდა: ტაძრის გვერდითვე იდგა უნივერსიტეტი, სადაც პლატონს, ასტრონომიას და მედიცინას ასწავლიდნენ.",
    simpleEn:
      "In Georgia's Golden Age, faith and reason were not rivals—they lived under one roof: beside the cathedral stood an academy teaching philosophy, astronomy, and medicine.",
    exampleKa:
      "იოანე პეტრიწი გელათში ბერძნულ ფილოსოფიას ქართულად თარგმნიდა და აჩვენებდა, რომ ღრმა ფიქრი რწმენას კი არ ასუსტებს, არამედ აძლიერებს.",
    exampleEn:
      "Ioane Petritsi translated Greek philosophy into Georgian at Gelati, showing that rigorous thinking deepens rather than threatens faith.",
    todayKa:
      "გელათის მოდელი დღემდე საუკეთესო პასუხია კითხვაზე: როგორ ვიყოთ ერთდროულად ღრმად განათლებული და სულიერი.",
    todayEn:
      "Gelati's synthesis remains a living blueprint for combining fearless inquiry with spiritual depth.",
    nodeId: "david-builder",
  },
  {
    id: "kintsvisi-light",
    num: "06",
    image: "/plates/kintsvisi-archangel.jpg",
    captionKa: "ყინწვისის მთავარანგელოზი · XIII ს.",
    captionEn: "Archangel of Kintsvisi · 13th c.",
    titleKa: "რატომ არის სიმშვიდე და სილამაზე ძალა?",
    titleEn: "Why are Stillness and Beauty a Source of Strength?",
    original: "Ἡσυχία · ისიქია",
    simpleKa:
      "ძველი ქრისტიანული ტრადიცია ამბობს, რომ ყველაზე დიდი ძალა ყვირილში კი არა, შინაგან სიმშვიდეშია (ისიქია). როცა გონება წყნარდება, ადამიანი სამყაროს ნამდვილ სილამაზეს ხედავს.",
    simpleEn:
      "Ancient Christian wisdom teaches that real strength lives not in shouting, but in inner stillness (hesychia). When the mind quiets, we begin to see clearly.",
    exampleKa:
      "ამღვრეულ ტბაში შენს ანარეკლს ვერ დაინახავ; საკმარისია წყალი დამშვიდდეს და მთელი ცა მასში აირეკლება.",
    exampleEn:
      "You cannot see your reflection in churning water; only when the surface calms does it mirror the entire sky.",
    todayKa:
      "ყოველდღიური სტრესისა და ინფორმაციული გადატვირთვის წინააღმდეგ 5 წუთიანი სიჩუმე ყველაზე ძლიერი წამალია.",
    todayEn:
      "Against daily burnout and notification overload, five minutes of genuine stillness restores clarity.",
    nodeId: "palamas",
  },
];

export function CoreIdeasVisualExplainer() {
  const { lang, setLens, selectNode } = useAtlas();
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const item = VISUAL_IDEAS[activeIdx] ?? VISUAL_IDEAS[0];

  return (
    <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#111113]">
      {/* Top selector strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#09090B] px-5 py-3.5">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? "ვიზუალური ახსნა · 6 მთავარი იდეა მარტივ ენაზე"
              : "VISUAL EXPLAINER · 6 CORE IDEAS IN PLAIN LANGUAGE"}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {VISUAL_IDEAS.map((v, idx) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                idx === activeIdx
                  ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "border-white/[0.08] bg-[#111113] text-zinc-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {v.num}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Split: Full-Height Museum Artwork Plate (left 5 cols) + 3-Part Human Story (right 7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative min-h-[280px] overflow-hidden bg-[#09090B] lg:col-span-5 lg:min-h-[420px]">
          <img
            key={item.image}
            src={item.image}
            alt={lang === "ka" ? item.titleKa : item.titleEn}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />
          <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-2">
            <div>
              <span className="inline-block rounded border border-[#E5A95C]/40 bg-[#09090B]/85 px-2 py-0.5 font-mono text-[10px] text-[#E5A95C]">
                {item.original}
              </span>
              <p className="mt-1.5 font-mono text-[11px] text-zinc-300">
                {lang === "ka" ? item.captionKa : item.captionEn}
              </p>
            </div>
            <span className="font-mono text-2xl font-light tabular-nums text-white/40">
              {item.num}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-5 md:p-7 lg:col-span-7">
          <div>
            <h2 className="font-serif text-2xl font-medium leading-tight tracking-tight text-white md:text-[28px]">
              {lang === "ka" ? item.titleKa : item.titleEn}
            </h2>

            {/* 3 Crystal-Clear Human Blocks */}
            <div className="mt-5 space-y-3.5">
              <div className="rounded-lg border border-[#E5A95C]/25 bg-[#09090B] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E5A95C]">
                  {lang === "ka" ? "01 · მარტივად (10 წამში)" : "01 · IN PLAIN WORDS (10 SECONDS)"}
                </div>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-zinc-100">
                  {lang === "ka" ? item.simpleKa : item.simpleEn}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                    {lang === "ka" ? "02 · ცოცხალი მაგალითი" : "02 · VIVID ANALOGY"}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {lang === "ka" ? item.exampleKa : item.exampleEn}
                  </p>
                </div>

                <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                    {lang === "ka" ? "03 · რატომ გჭირდება 2026-ში" : "03 · WHY IT MATTERS TODAY"}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {lang === "ka" ? item.todayKa : item.todayEn}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom nav */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i - 1 + VISUAL_IDEAS.length) % VISUAL_IDEAS.length)}
                className="rounded-md border border-white/[0.1] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-white/25 hover:text-white"
              >
                ← {lang === "ka" ? "წინა" : "Prev"}
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i + 1) % VISUAL_IDEAS.length)}
                className="rounded-md border border-white/[0.1] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-white/25 hover:text-white"
              >
                {lang === "ka" ? "შემდეგი იდეა" : "Next Idea"} →
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(item.nodeId);
              }}
              className="rounded-md border border-[#E5A95C]/50 bg-[#E5A95C]/10 px-3.5 py-1.5 font-mono text-xs text-[#E5A95C] hover:bg-[#E5A95C]/20"
            >
              {lang === "ka" ? "გახსენი ატლასზე →" : "Open in Atlas →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
