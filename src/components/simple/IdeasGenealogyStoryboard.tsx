"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface GenealogyStage {
  year: string;
  nameKa: string;
  nameEn: string;
  image: string;
  lineKa: string;
  lineEn: string;
  nodeId: string;
}

interface IdeaGenealogyChain {
  id: string;
  titleKa: string;
  titleEn: string;
  subtitleKa: string;
  subtitleEn: string;
  stages: GenealogyStage[];
}

const GENEALOGY_CHAINS: IdeaGenealogyChain[] = [
  {
    id: "freedom",
    titleKa: "თავისუფლება",
    titleEn: "Freedom",
    subtitleKa: "როგორ იქცა მონობიდან გათავისუფლება ადამიანის უნივერსალურ ღირსებად",
    subtitleEn: "How liberation from slavery evolved into universal human dignity",
    stages: [
      { year: "ძვ.წ. 400", nameKa: "სოკრატე", nameEn: "Socrates", image: "/plates/socrates-bust.jpg", lineKa: "თავისუფალია ის, ვინც შიშსა და ბრბოს არ ემორჩილება.", lineEn: "Free is the mind unruled by fear or the crowd.", nodeId: "socrates" },
      { year: "379 AD", nameKa: "გრიგოლ ნოსელი", nameEn: "Gregory of Nyssa", image: "/plates/basil-icon.jpg", lineKa: "ისტორიაში პირველმა დაგმო მონობა: ვერავინ იყიდის ღვთის ხატებას.", lineEn: "First in history to condemn slavery outright.", nodeId: "gregory-nyssa" },
      { year: "1106 AD", nameKa: "გელათი", nameEn: "Gelati Academy", image: "/plates/gelati-monastery.jpg", lineKa: "თავისუფალი განათლება და ფილოსოფია ტაძრის გვერდით.", lineEn: "Free philosophical inquiry beside the cathedral.", nodeId: "david-builder" },
      { year: "1958 AD", nameKa: "ჰანა არენდტი", nameEn: "Hannah Arendt", image: "/plates/arendt-portrait.jpg", lineKa: "თავისუფლება არის ძალა, დაიწყო რაღაც სრულიად ახალი.", lineEn: "Freedom is the power to begin something genuinely new.", nodeId: "arendt" },
      { year: "1984 AD", nameKa: "მამარდაშვილი", nameEn: "Mamardashvili", image: "/plates/ilia-chavchavadze.jpg", lineKa: "ადამიანი ყოველ წამს ხელახლა იბადება საკუთარი აზრის ძალისხმევით.", lineEn: "Humanity is reborn in every conscious act of thought.", nodeId: "mamardashvili" },
    ],
  },
  {
    id: "love",
    titleKa: "სიყვარული (აგაპე)",
    titleEn: "Love (Agape)",
    subtitleKa: "სახარების ჰიმნიდან რუსთაველამდე და რემბრანდტამდე",
    subtitleEn: "From the Gospel hymn to Rustaveli and Rembrandt",
    stages: [
      { year: "55 AD", nameKa: "1 კორინთ. 13", nameEn: "1 Cor 13", image: "/plates/sermon-mount.jpg", lineKa: "სიყვარული სულგრძელია, კეთილია და არასდროს მთავრდება.", lineEn: "Love is patient, kind, and never fails.", nodeId: "corinthians-13" },
      { year: "397 AD", nameKa: "ავგუსტინე", nameEn: "St. Augustine", image: "/plates/augustine-portrait.jpg", lineKa: "შეიყვარე და აკეთე ის, რაც გინდა — სიყვარული არავის ავნებს.", lineEn: "Love, and do what you will—true love never harms.", nodeId: "augustine" },
      { year: "1200 AD", nameKa: "შოთა რუსთაველი", nameEn: "Shota Rustaveli", image: "/plates/rustaveli-fresco.jpg", lineKa: "რასაცა გასცემ, შენია; რაც არა — დაკარგულია.", lineEn: "What you give away is yours; what you hoard is lost.", nodeId: "petritsi" },
      { year: "1669 AD", nameKa: "რემბრანდტი", nameEn: "Rembrandt", image: "/plates/rembrandt-prodigal.jpg", lineKa: "მამის ორი ხელი უძღები შვილის მხრებზე — უპირობო პატიება.", lineEn: "The father's two hands resting in unconditional welcome.", nodeId: "luke" },
      { year: "1880 AD", nameKa: "დოსტოევსკი", nameEn: "Dostoevsky", image: "/plates/dostoevsky-portrait.jpg", lineKa: "აქტიური თანაგრძნობა აბსტრაქტულ თეორიებზე ძლიერია.", lineEn: "Active compassion outlives every abstract ideology.", nodeId: "dostoevsky" },
    ],
  },
  {
    id: "logos",
    titleKa: "ლოგოსი და გონება",
    titleEn: "Logos & Reason",
    subtitleKa: "როგორ შეხვდა ბერძნული ფილოსოფია ქრისტიანობას და მეცნიერებას",
    subtitleEn: "How Greek philosophy met Scripture and modern science",
    stages: [
      { year: "ძვ.წ. 340", nameKa: "არისტოტელე", nameEn: "Aristotle", image: "/plates/aristotle-bust.jpg", lineKa: "სამყარო ლოგიკურად მოწესრიგებული და შეცნობადია.", lineEn: "The cosmos is intelligible and ordered by purpose.", nodeId: "aristotle" },
      { year: "90 AD", nameKa: "იოანე 1:1", nameEn: "John 1:1", image: "/plates/gelati-gospels.jpg", lineKa: "პირველითგან იყო სიტყუაჲ — კოსმიური აზრი ადამიანი გახდა.", lineEn: "In the beginning was the Logos—meaning became flesh.", nodeId: "maximus" },
      { year: "1265 AD", nameKa: "თომა აკვინელი", nameEn: "Thomas Aquinas", image: "/plates/aquinas-portrait.jpg", lineKa: "რწმენა და გონება ერთი ჭეშმარიტების ორი ფრთაა.", lineEn: "Faith and reason are two wings rising to one truth.", nodeId: "aquinas" },
      { year: "1619 AD", nameKa: "იოჰან კეპლერი", nameEn: "Johannes Kepler", image: "/plates/kepler-portrait.jpg", lineKa: "პლანეტების ორბიტები მათემატიკური მუსიკაა.", lineEn: "Planetary orbits sing a mathematical harmony.", nodeId: "kepler" },
      { year: "1654 AD", nameKa: "ბლეზ პასკალი", nameEn: "Blaise Pascal", image: "/plates/pascal-portrait.jpg", lineKa: "გეომეტრიის გონებას გულის ლოგიკა ავსებს.", lineEn: "Mathematical geometry is completed by the logic of the heart.", nodeId: "pascal" },
    ],
  },
  {
    id: "beauty",
    titleKa: "მშვენიერება და სინათლე",
    titleEn: "Beauty & Light",
    subtitleKa: "ტაძრებიდან, ხატებიდან და პოლიფონიიდან კინოპოეტიკამდე",
    subtitleEn: "From cathedrals, icons, and polyphony to modern cinema",
    stages: [
      { year: "537 AD", nameKa: "აია სოფია", nameEn: "Hagia Sophia", image: "/plates/hagia-sophia.jpg", lineKa: "სინათლეზე ჩამოკიდებული გუმბათი.", lineEn: "A dome suspended on a crown of living light.", nodeId: "chalcedon-451" },
      { year: "1029 AD", nameKa: "სვეტიცხოველი", nameEn: "Svetitskhoveli", image: "/plates/svetitskhoveli.jpg", lineKa: "ქვაში გამოკვეთილი ქართული ჰარმონია და რწმენა.", lineEn: "Georgian sacred harmony carved into living stone.", nodeId: "giorgi-mtatsmindeli" },
      { year: "1425 AD", nameKa: "ანდრია რუბლიოვი", nameEn: "Andrei Rublev", image: "/plates/rublev-trinity.jpg", lineKa: "უკუპერსპექტივა, რომელიც მაყურებელს შეხვედრაზე იწვევს.", lineEn: "Reverse perspective welcoming the viewer inside.", nodeId: "andrei-rublev" },
      { year: "1727 AD", nameKa: "ი. ს. ბახი", nameEn: "J. S. Bach", image: "/plates/bach-portrait.jpg", lineKa: "მათემატიკური სრულყოფილება, გადაქცეული ლოცვად.", lineEn: "Mathematical counterpoint transformed into prayer.", nodeId: "bach" },
      { year: "1966 AD", nameKa: "ანდრეი ტარკოვსკი", nameEn: "Andrei Tarkovsky", image: "/plates/tarkovsky-portrait.jpg", lineKa: "ხელოვნება როგორც დროის ქანდაკება და სულის გამოღვიძება.", lineEn: "Cinema as sculpting in time and spiritual awakening.", nodeId: "tarkovsky" },
    ],
  },
];

export function IdeasGenealogyStoryboard() {
  const { lang, setLens, selectNode } = useAtlas();
  const [activeId, setActiveId] = useState<string>(GENEALOGY_CHAINS[0].id);

  const chain =
    GENEALOGY_CHAINS.find((c) => c.id === activeId) ?? GENEALOGY_CHAINS[0];

  return (
    <section className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? "იდეების ვიზუალური გენეალოგია · 2,500-წლიანი ჯაჭვი"
              : "VISUAL IDEAS GENEALOGY · 2,500-YEAR LINEAGE"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
            {lang === "ka"
              ? "როგორ მოგზაურობს ერთი იდეა საუკუნეებში"
              : "How One Idea Travels Across Centuries"}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            {lang === "ka" ? chain.subtitleKa : chain.subtitleEn}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {GENEALOGY_CHAINS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                c.id === chain.id
                  ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/20 hover:text-white"
              }`}
            >
              {lang === "ka" ? c.titleKa : c.titleEn}
            </button>
          ))}
        </div>
      </div>

      {/* 5-Stage Portrait Chain with Connecting Brass Hairline */}
      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[62px] right-8 left-8 hidden h-[1px] bg-gradient-to-r from-[#E5A95C]/20 via-[#E5A95C]/60 to-[#E5A95C]/20 lg:block"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {chain.stages.map((st, idx) => (
            <button
              key={`${chain.id}-${st.nodeId}-${idx}`}
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(st.nodeId);
              }}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#09090B] text-left transition-colors hover:border-[#E5A95C]/60"
            >
              <div className="relative h-28 w-full overflow-hidden border-b border-white/[0.06] bg-[#111113]">
                <img
                  src={st.image}
                  alt={lang === "ka" ? st.nameKa : st.nameEn}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                <span className="absolute top-2 left-2 rounded bg-[#09090B]/85 px-1.5 py-0.5 font-mono text-[9.5px] text-[#E5A95C]">
                  0{idx + 1} · {st.year}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-3">
                <div>
                  <h3 className="font-serif text-sm font-medium text-white group-hover:text-[#E5A95C]">
                    {lang === "ka" ? st.nameKa : st.nameEn}
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-zinc-400">
                    {lang === "ka" ? st.lineKa : st.lineEn}
                  </p>
                </div>
                <span className="mt-2.5 font-mono text-[10px] text-[#E5A95C]/80 group-hover:text-[#E5A95C]">
                  {lang === "ka" ? "ატლასზე →" : "Atlas →"}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
