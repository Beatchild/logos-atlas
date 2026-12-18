"use client";

import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useAtlas } from "@/state/AtlasContext";

interface ExhibitionPlate {
  image: string;
  year: string;
  titleKa: string;
  titleEn: string;
  placeKa: string;
  placeEn: string;
  curatorKa: string;
  curatorEn: string;
  nodeId: string;
}

interface CuratedExhibition {
  id: string;
  badgeKa: string;
  badgeEn: string;
  titleKa: string;
  titleEn: string;
  subtitleKa: string;
  subtitleEn: string;
  coverImage: string;
  plates: ExhibitionPlate[];
}

export const CURATED_EXHIBITIONS_3: CuratedExhibition[] = [
  {
    id: "georgian-light",
    badgeKa: "გამოფენა I · საქართველო",
    badgeEn: "EXHIBITION I · GEORGIA",
    titleKa: "საქართველოს ოქროს ხანა და სინათლის ხელოვნება",
    titleEn: "Georgia's Golden Age & The Art of Light",
    subtitleKa: "ბოლნისის ასომთავრულიდან გელათის მინიატურებამდე და ყინწვისის ლაჟვარდისფერ ანგელოზამდე.",
    subtitleEn: "From Bolnisi's 5th-century stone script to Gelati illuminated gospels and the Kintsvisi Archangel.",
    coverImage: "/plates/kintsvisi-archangel.jpg",
    plates: [
      {
        image: "/plates/bolnisi-sioni.jpg",
        year: "478–493 წწ.",
        titleKa: "ბოლნისის სიონი — ქართული სიტყვის ქვაზე ამოკვეთილი საწყისი",
        titleEn: "Bolnisi Sioni — Oldest Monumental Georgian Inscription",
        placeKa: "ქვემო ქართლი",
        placeEn: "Kvemo Kartli, Georgia",
        curatorKa: "ბოლნისის ბაზილიკის კედლებზე ამოკვეთილია საქართველოში დაცული უძველესი დათარიღებული ასომთავრული წარწერა — ქართული კულტურისა და ქვის ხუროთმოძღვრების საძირკველი.",
        curatorEn: "Carved into the tuff stone of Bolnisi Basilica stands Georgia's earliest dated monumental Asomtavruli inscription—a cornerstone of Georgian literacy and architecture.",
        nodeId: "st-nino",
      },
      {
        image: "/plates/georgian-palimpsest.jpg",
        year: "V–X სს.",
        titleKa: "ქართული პალიმფსესტი — საუკუნეების გადაფარული მეხსიერება",
        titleEn: "Georgian Palimpsest — Layered Memory of Centuries",
        placeKa: "სინა · ოქსფორდი · ვენა",
        placeEn: "Mt. Sinai · Oxford · Vienna",
        curatorKa: "პერგამენტის სიძვირის გამო ძველ ტექსტებს რეცხავდნენ და ზემოდან ახალს წერდნენ — დღეს მულტისპექტრული გადაღებით V საუკუნის ხანმეტი სახარებები კვლავ ცოცხლდება.",
        curatorEn: "Beneath medieval ink lie washed 5th-century Khanmeti Gospel layers, now recovered through multispectral imaging.",
        nodeId: "ioane-zosime",
      },
      {
        image: "/plates/gelati-gospels.jpg",
        year: "XII ს.",
        titleKa: "გელათის ოთხთავი — 250+ მინიატურა ოქროს ფურცელზე",
        titleEn: "Gelati Illuminated Gospels — 250+ Miniatures in Gold",
        placeKa: "გელათის აკადემია · ქუთაისი",
        placeEn: "Gelati Academy, Kutaisi",
        curatorKa: "XII საუკუნის ქართული წიგნის ხელოვნების მწვერვალი: ყოველი სახარების ეპიზოდი ცოცხალი ფერით, ნაზი ოქროთი და მდიდარი კალიგრაფიითაა შემკული.",
        curatorEn: "A pinnacle of 12th-century illumination uniting vivid narrative miniatures, gold leaf, and refined Georgian calligraphy.",
        nodeId: "david-builder",
      },
      {
        image: "/plates/kintsvisi-archangel.jpg",
        year: "XIII ს. დასაწყისი",
        titleKa: "ყინწვისის მთავარანგელოზი — ლაჟვარდისა და სიმშვიდის სიმფონია",
        titleEn: "The Kintsvisi Archangel — Symphony of Lapis Lazuli",
        placeKa: "ყინწვისის მონასტერი · შიდა ქართლი",
        placeEn: "Kintsvisi Monastery, Shida Kartli",
        curatorKa: "ძვირფასი ლაჟვარდის ფონზე გამოსახული მთავარანგელოზი აღდგომის მდუმარე სიხარულს გადმოსცემს — თამარ მეფის ეპოქის მსოფლიო შედევრი.",
        curatorEn: "Painted against precious lapis lazuli blue, the seated Archangel radiates quiet Paschal serenity—an international masterpiece of Queen Tamar's era.",
        nodeId: "rustaveli",
      },
    ],
  },
  {
    id: "sacred-stone",
    badgeKa: "გამოფენა II · არქიტექტურა",
    badgeEn: "EXHIBITION II · ARCHITECTURE",
    titleKa: "წმინდა არქიტექტურა და ქვის სიმფონია",
    titleEn: "Sacred Architecture & Symphony in Stone",
    subtitleKa: "როგორ აქციეს ადამიანებმა ქვა, სინათლე და გუმბათი ცისა და მიწის შეხვედრის სივრცედ.",
    subtitleEn: "How master builders shaped stone, geometry, and light into spaces where heaven meets earth.",
    coverImage: "/plates/hagia-sophia.jpg",
    plates: [
      {
        image: "/plates/hagia-sophia.jpg",
        year: "537 წ.",
        titleKa: "აია სოფია — სინათლის გუმბათი",
        titleEn: "Hagia Sophia — Dome Suspended from Heaven",
        placeKa: "კონსტანტინოპოლი",
        placeEn: "Constantinople",
        curatorKa: "მათემატიკოსებმა ანთემიოს ტრალელმა და ისიდორე მილეტელმა 40 ფანჯრის სარტყლით შექმნეს ილუზია, თითქოს გუმბათი ოქროს ჯაჭვით ციდანაა ჩამოკიდებული.",
        curatorEn: "Mathematicians Anthemius and Isidore ringed the dome with forty windows so light itself seems to lift the massive vault.",
        nodeId: "maximus",
      },
      {
        image: "/plates/alaverdi-monastery.jpg",
        year: "XI ს.",
        titleKa: "ალავერდი — კავკასიონის თეთრი სვეტი",
        titleEn: "Alaverdi Cathedral — White Pillar Beneath the Caucasus",
        placeKa: "ალაზნის ველი · კახეთი",
        placeEn: "Alazani Valley, Kakheti",
        curatorKa: "50-მეტრიანი ზეაღმართული პროპორციებით ალავერდი აერთიანებს ალაზნის ველის ჰორიზონტალურ სიმშვიდესა და კავკასიონის მწვერვალების ვერტიკალს.",
        curatorEn: "Rising 50 meters above the Alazani plain, Alaverdi harmonizes horizontal serenity with alpine verticality.",
        nodeId: "arsen-ikaltoeli",
      },
      {
        image: "/plates/gelati-monastery.jpg",
        year: "1106 წ.",
        titleKa: "გელათის მონასტერი და აკადემია",
        titleEn: "Gelati Monastery & Philosophical Academy",
        placeKa: "იმერეთი",
        placeEn: "Imereti, Georgia",
        curatorKa: "აქ ერთ ეზოში იდგა ტაძარი, უნივერსიტეტი და საავადმყოფო — რწმენის, ფილოსოფიისა და მოწყალების ცოცხალი ერთიანობა.",
        curatorEn: "Uniting cathedral, university, and hospice in one courtyard—a living synthesis of faith, philosophy, and mercy.",
        nodeId: "petritsi",
      },
      {
        image: "/plates/jerusalem-cross.jpg",
        year: "XI ს.",
        titleKa: "იერუსალიმის ჯვრის მონასტერი",
        titleEn: "Georgian Monastery of the Cross",
        placeKa: "იერუსალიმი",
        placeEn: "Jerusalem",
        curatorKa: "საუკუნეების მანძილზე ქართველ მწიგნობართა მთავარი საზღვარგარეთული კერა, სადაც შოთა რუსთაველის ისტორიული ფრესკაა შემორჩენილი.",
        curatorEn: "Centuries-old Georgian monastic center in Jerusalem housing the historic portrait fresco of Shota Rustaveli.",
        nodeId: "rustaveli",
      },
    ],
  },
  {
    id: "faces-of-logos",
    badgeKa: "გამოფენა III · იდეები",
    badgeEn: "EXHIBITION III · IDEAS",
    titleKa: "ლოგოსის სახეები: ფილოსოფია, ხელოვნება და მუსიკა",
    titleEn: "Faces of the Logos: Philosophy, Art & Music",
    subtitleKa: "ოთხი საეტაპო ნამუშევარი, რომლებმაც ადამიანის აზროვნება, მშვენიერება და ჰარმონია შეცვალეს.",
    subtitleEn: "Four landmark works that reshaped human inquiry, beauty, and sacred harmony.",
    coverImage: "/plates/creation-of-adam.jpg",
    plates: [
      {
        image: "/plates/aristotle-bust.jpg",
        year: "ძვ.წ. 384–322",
        titleKa: "არისტოტელე — გაოცება როგორც ფილოსოფიის საწყისი",
        titleEn: "Aristotle — Wonder as the Beginning of Philosophy",
        placeKa: "ათენის ლიკეიონი",
        placeEn: "Lyceum, Athens",
        curatorKa: "ლოგიკის, ბიოლოგიისა და სათნოების ეთიკის ფუძემდებელი, რომლის ტექსტებმაც საუკუნეებით შეაერთა ანტიკურობა და შუა საუკუნეების აკადემიები.",
        curatorEn: "Founder of formal logic, biology, and virtue ethics whose works bridged antiquity and medieval scholarship.",
        nodeId: "aristotle",
      },
      {
        image: "/plates/hildegard-miniature.jpg",
        year: "XII ს.",
        titleKa: "ჰილდეგარდ ბინგენელი — Viriditas (სამყაროს ცოცხალი სიმწვანე)",
        titleEn: "Hildegard of Bingen — Cosmic Viriditas",
        placeKa: "ბინგენი · რაინლანდი",
        placeEn: "Bingen, Rhineland",
        curatorKa: "კომპოზიტორი, ექიმი და მოაზროვნე, რომელიც სამყაროს სიცოცხლისუნარიანობასა და სიმწვანეს (Viriditas) სულიერი სინათლის ანარეკლად ხედავდა.",
        curatorEn: "Polymath composer, healer, and visionary who celebrated the greening vitality (Viriditas) pulsing through creation.",
        nodeId: "hildegard",
      },
      {
        image: "/plates/creation-of-adam.jpg",
        year: "1512 წ.",
        titleKa: "მიქელანჯელო — ადამის შექმნა",
        titleEn: "Michelangelo — The Creation of Adam",
        placeKa: "სიქსტეს კაპელა · რომი",
        placeEn: "Sistine Chapel, Rome",
        curatorKa: "ორი თითის თითქმის შეხების წამი — მსოფლიო ხელოვნების ყველაზე ცნობილი სიმბოლო ადამიანის თავისუფალი გონებისა და შემოქმედებითი ნაპერწკლისა.",
        curatorEn: "That electric millimeter between outstretched fingers—art's iconic emblem of human dignity and awakening.",
        nodeId: "gen-1",
      },
      {
        image: "/plates/bach-portrait.jpg",
        year: "1685–1750",
        titleKa: "იოჰან სებასტიან ბახი — მუსიკა როგორც ჟღერადი მათემატიკა",
        titleEn: "J.S. Bach — Music as Audible Mathematics",
        placeKa: "ლაიფციგი",
        placeEn: "Leipzig",
        curatorKa: "ყოველი პარტიტურის ბოლოს ბახი წერდა „Soli Deo Gloria“ — მისი ფუგები და ვნებანი აერთიანებს მათემატიკურ სიზუსტესა და უღრმეს თანაგრძნობას.",
        curatorEn: "Signing his scores 'Soli Deo Gloria,' Bach fused mathematical counterpoint with profound human tenderness.",
        nodeId: "bach",
      },
    ],
  },
];

export function MuseumExhibitionsView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [activeExhId, setActiveExhId] = useState<string | null>(null);
  const [plateIdx, setPlateIdx] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const activeExh = CURATED_EXHIBITIONS_3.find((e) => e.id === activeExhId) ?? null;
  const activePlate = activeExh?.plates[plateIdx] ?? null;

  const stopNarration = useCallback(() => {
    setIsSpeaking(false);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const toggleNarration = () => {
    if (!activePlate || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      stopNarration();
      return;
    }
    window.speechSynthesis.cancel();
    const text =
      lang === "ka"
        ? `${activePlate.titleKa}. ${activePlate.curatorKa}`
        : `${activePlate.titleEn}. ${activePlate.curatorEn}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "ka" ? "ka-GE" : "en-US";
    utter.rate = 0.98;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  useEffect(() => {
    stopNarration();
  }, [activeExhId, plateIdx, stopNarration]);

  useEffect(() => {
    if (!activeExh) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveExhId(null);
      } else if (e.key === "ArrowRight") {
        setPlateIdx((i) => Math.min(activeExh.plates.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        setPlateIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeExh]);

  return (
    <>
      <section
        id="artifacts-museum-exhibitions"
        className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
      >
        <div className="border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? "კურატორული მუზეუმური გამოფენები · სრულეკრანიანი გალერეა · აუდიო-გიდი"
              : "CURATED MUSEUM EXHIBITIONS · FULL-SCREEN GALLERY · AUDIO CURATOR GUIDE"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "3 სრულეკრანიანი ვიზუალური გამოფენა"
              : "3 Full-Screen Curated Exhibitions"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "შედი მუზეუმის მშვიდ დარბაზში — მაღალი გარჩევადობის ფოტო-ფირფიტებით, კურატორის აუდიო-გიდით და კლავიატურის ნავიგაციით."
              : "Step into a quiet full-screen gallery with high-resolution museum plates, curator audio narration, and keyboard navigation."}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CURATED_EXHIBITIONS_3.map((exh) => (
            <button
              key={exh.id}
              type="button"
              onClick={() => {
                setActiveExhId(exh.id);
                setPlateIdx(0);
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-left transition-colors hover:border-[var(--accent-border)]"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#09090B]">
                <img
                  src={exh.coverImage}
                  alt={lang === "ka" ? exh.titleKa : exh.titleEn}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(9,9,11,0.12) 0%, rgba(9,9,11,0.84) 100%)",
                  }}
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E5A95C]">
                  {lang === "ka" ? exh.badgeKa : exh.badgeEn}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-[15px] font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {lang === "ka" ? exh.titleKa : exh.titleEn}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? exh.subtitleKa : exh.subtitleEn}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[var(--accent)]">
                  <span>
                    {exh.plates.length} {lang === "ka" ? "ექსპონატი" : "plates"}
                  </span>
                  <span>{lang === "ka" ? "გახსნა დარბაზში →" : "Enter Gallery →"}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Full-Screen 100dvh Museum Exhibition Overlay (Portaled to document.body) */}
      {activeExh &&
        activePlate &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[210] flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#09090B] text-zinc-100">
            {/* Top Museum Bar */}
            <header className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#111113] px-4 py-3 md:px-8">
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E5A95C]">
                  {lang === "ka" ? activeExh.badgeKa : activeExh.badgeEn} · {plateIdx + 1} /{" "}
                  {activeExh.plates.length}
                </div>
                <div className="truncate text-[14px] font-semibold text-white">
                  {lang === "ka" ? activeExh.titleKa : activeExh.titleEn}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleNarration}
                  className="rounded-full border border-[#E5A95C]/40 bg-[#E5A95C]/10 px-3 py-1 text-[11.5px] font-medium text-[#E5A95C]"
                >
                  {isSpeaking
                    ? lang === "ka"
                      ? "■ აუდიო-გიდის გაჩერება"
                      : "■ Stop Audio Guide"
                    : lang === "ka"
                      ? "▶ კურატორის აუდიო-გიდი"
                      : "▶ Curator Audio Guide"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopNarration();
                    setActiveExhId(null);
                  }}
                  className="rounded-full border border-white/20 px-3 py-1 text-[11.5px] font-medium text-zinc-200 hover:border-white/40"
                >
                  {lang === "ka" ? "დახურვა (Esc)" : "Close (Esc)"}
                </button>
              </div>
            </header>

            {/* Gallery Plate + Placard */}
            <main className="flex-1 overflow-y-auto px-5 py-6 md:px-10">
              <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111113] lg:col-span-7">
                  <img
                    src={activePlate.image}
                    alt={lang === "ka" ? activePlate.titleKa : activePlate.titleEn}
                    className="max-h-[58dvh] w-full object-contain bg-black"
                  />
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A95C]">
                    {activePlate.year} · {lang === "ka" ? activePlate.placeKa : activePlate.placeEn}
                  </div>
                  <h3 className="font-display text-[22px] font-semibold leading-tight text-white md:text-[26px]">
                    {lang === "ka" ? activePlate.titleKa : activePlate.titleEn}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-zinc-300">
                    {lang === "ka" ? activePlate.curatorKa : activePlate.curatorEn}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        stopNarration();
                        setActiveExhId(null);
                        setLens("atlas");
                        selectNode(activePlate.nodeId);
                      }}
                      className="rounded-full bg-[#E5A95C] px-4 py-2 text-[12px] font-semibold text-[#09090B]"
                    >
                      {lang === "ka" ? "გახსნა ატლასში →" : "Open in Atlas →"}
                    </button>
                  </div>
                </div>
              </div>
            </main>

            {/* Bottom Filmstrip & Prev/Next */}
            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#111113] px-4 py-3 md:px-8">
              <button
                type="button"
                disabled={plateIdx <= 0}
                onClick={() => setPlateIdx((i) => Math.max(0, i - 1))}
                className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[11.5px] text-zinc-200 disabled:opacity-30"
              >
                ← {lang === "ka" ? "წინა" : "Prev"}
              </button>

              <div className="flex items-center gap-2">
                {activeExh.plates.map((pl, idx) => (
                  <button
                    key={pl.image}
                    type="button"
                    onClick={() => setPlateIdx(idx)}
                    className={`h-9 w-12 overflow-hidden rounded border transition ${
                      idx === plateIdx
                        ? "border-[#E5A95C] ring-1 ring-[#E5A95C]"
                        : "border-white/15 opacity-55 hover:opacity-90"
                    }`}
                  >
                    <img src={pl.image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={plateIdx >= activeExh.plates.length - 1}
                onClick={() => setPlateIdx((i) => Math.min(activeExh.plates.length - 1, i + 1))}
                className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[11.5px] text-zinc-200 disabled:opacity-30"
              >
                {lang === "ka" ? "შემდეგი" : "Next"} →
              </button>
            </footer>
          </div>,
          document.body
        )}
    </>
  );
}
