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
    <section className="py-2">
      {/* Clean Editorial Header + Minimal Number Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ექვსი მთავარი იდეა მარტივ ენაზე"
              : "Six Core Ideas in Plain Language"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {VISUAL_IDEAS.map((v, idx) => (
            <button
              key={v.id}
              type="button"
              data-active={idx === activeIdx ? "true" : "false"}
              onClick={() => setActiveIdx(idx)}
              className="btn-ed-chip h-7 px-3 font-mono-num text-[11.5px]"
            >
              {v.num}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Museum Exhibition Spread (No Box-in-Box) */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <figure className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <img
              key={item.image}
              src={item.image}
              alt={lang === "ka" ? item.titleKa : item.titleEn}
              className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
            />
          </div>
          <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-[12px] text-[var(--text-muted)]">
            <span>{lang === "ka" ? item.captionKa : item.captionEn}</span>
            <span className="font-mono-num text-[11px] text-[var(--accent)]">{item.original}</span>
          </figcaption>
        </figure>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h2 className="font-serif text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] md:text-[30px]">
              {lang === "ka" ? item.titleKa : item.titleEn}
            </h2>

            {/* Hairline Editorial Prose Blocks (Zero Nested Boxes) */}
            <div className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
              <div className="py-4">
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                  {lang === "ka" ? "მარტივად" : "In plain words"}
                </div>
                <p className="mt-1.5 text-[15px] leading-[1.7] text-[var(--text-primary)]">
                  {lang === "ka" ? item.simpleKa : item.simpleEn}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 py-4 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {lang === "ka" ? "ცოცხალი მაგალითი" : "Everyday analogy"}
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                    {lang === "ka" ? item.exampleKa : item.exampleEn}
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {lang === "ka" ? "დღევანდელ ცხოვრებაში" : "Why it matters today"}
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                    {lang === "ka" ? item.todayKa : item.todayEn}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Sans-Serif Navigation Controls */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i - 1 + VISUAL_IDEAS.length) % VISUAL_IDEAS.length)}
                className="btn-ed-ghost"
              >
                {lang === "ka" ? "წინა" : "Previous"}
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i + 1) % VISUAL_IDEAS.length)}
                className="btn-ed-chip"
              >
                {lang === "ka" ? "შემდეგი იდეა" : "Next idea"}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(item.nodeId);
              }}
              className="btn-ed-secondary h-8 px-3.5 text-[12.5px]"
            >
              {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
