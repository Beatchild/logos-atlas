"use client";

import React, { useEffect, useState } from "react";
import { ERA_ORDER } from "@/domain/types";
import { UI_STRINGS } from "@/data/ui-strings";
import { useAtlas } from "@/state/AtlasContext";

interface StoryDoor {
  id: string;
  num: string;
  from: string;
  to: string;
  ka: { title: string; sub: string; meta: string };
  en: { title: string; sub: string; meta: string };
}

const STORY_DOORS: StoryDoor[] = [
  {
    id: "gelati-thread",
    num: "I",
    from: "gen-1",
    to: "petritsi",
    ka: {
      title: "დაბადებიდან გელათის აკადემიამდე",
      sub: "2,500-წლიანი უწყვეტი ხაზი: შესაქმე → იოანე 1:1 → იოანე პეტრიწი",
      meta: "CIRCOS · 82",
    },
    en: {
      title: "From Genesis to Gelati Academy",
      sub: "2,500-year unbroken thread: Creation → John 1:1 → Ioane Petritsi",
      meta: "CIRCOS · 82",
    },
  },
  {
    id: "bible-338k",
    num: "II",
    from: "job",
    to: "dostoevsky",
    ka: {
      title: "ბიბლიის 338,733 რეალური კავშირი",
      sub: "66 წიგნის წრიული მატრიცა და ძველი ↔ ახალი აღთქმის ხიდები",
      meta: "OPENBIBLE · 66",
    },
    en: {
      title: "338,733 Real Biblical Cross-References",
      sub: "66-book radial matrix & Old ↔ New Testament bridges",
      meta: "OPENBIBLE · 66",
    },
  },
  {
    id: "sinai-palimpsest",
    num: "III",
    from: "plato",
    to: "arsen-ikaltoeli",
    ka: {
      title: "სინას ქართული პალიმფსესტი და ტაძრის ჭრილი",
      sub: "V–VII სს. ხანმეტი ფენის UV გამოვლენა და 3,500-წლიანი რუკა",
      meta: "არტეფაქტები",
    },
    en: {
      title: "Sinai Georgian Palimpsest & Cathedral Section",
      sub: "5th–7th c. Khanmeti UV reveal & 3,500-year Geo-Map",
      meta: "ARTIFACTS",
    },
  },
];

export function WelcomeGuide() {
  const {
    lang,
    guideOpen,
    eraColors,
    setGuideOpen,
    startTour,
    setCompassOpen,
    setEngine,
    setLens,
    runShortestPath,
    clearShortestPath,
  } = useAtlas();

  const [activeDoorIdx, setActiveDoorIdx] = useState<number>(0);

  useEffect(() => {
    if (!guideOpen) return;
    const door = STORY_DOORS[activeDoorIdx];
    if (door) {
      runShortestPath(door.from, door.to);
    }
  }, [guideOpen, activeDoorIdx, runShortestPath]);

  useEffect(() => {
    if (!guideOpen) return;
    const id = setInterval(() => {
      setActiveDoorIdx((prev) => (prev + 1) % STORY_DOORS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [guideOpen]);

  if (!guideOpen) return null;

  const ui = UI_STRINGS[lang];

  const handleEnterAtlas = () => {
    clearShortestPath();
    setGuideOpen(false);
  };

  const handleDoorClick = (door: StoryDoor) => {
    setGuideOpen(false);
    if (door.id === "gelati-thread") {
      setLens("atlas");
      setEngine("circos");
      runShortestPath(door.from, door.to);
    } else if (door.id === "bible-338k") {
      clearShortestPath();
      setLens("atlas");
      setEngine("bible66");
    } else {
      clearShortestPath();
      setLens("artifacts");
    }
  };

  return (
    <div
      className="fixed inset-x-0 top-[60px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-title"
      style={{
        background:
          "linear-gradient(90deg, var(--bg-canvas) 0%, var(--bg-canvas) 41%, color-mix(in srgb, var(--bg-canvas) 82%, transparent) 54%, color-mix(in srgb, var(--bg-canvas) 8%, transparent) 72%, transparent 100%)",
      }}
    >
      {/* Swiss Archival Print Left Folio Column (Right half reveals giant crisp Circos plate) */}
      <div className="mx-auto flex w-full max-w-[1480px] flex-1 flex-col justify-center px-6 py-8 md:px-12 lg:px-16">
        <div className="max-w-[590px]">
          {/* Editorial Issue Stamp */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
            <span className="font-mono-num text-[11px] tracking-[0.14em] text-[var(--accent-bright)] uppercase">
              {lang === "ka"
                ? "გამოცემა I · 1400 ძვ.წ. — 2026 ახ.წ."
                : "EDITION I · 1400 BC — 2026 AD"}
            </span>
          </div>

          {/* Monumental Letterpress Display Headline */}
          <h1
            id="guide-title"
            className="font-display text-[46px] leading-[1.01] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[60px] lg:text-[72px]"
          >
            {lang === "ka" ? (
              <>
                3,500 წელი ერთ
                <br />
                ცოცხალ რუკაზე.
              </>
            ) : (
              <>
                3,500 Years on
                <br />
                One Living Map.
              </>
            )}
          </h1>

          {/* Editorial Summary */}
          <p className="font-serif-ed mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "წმინდა წერილი, ანტიკური ფილოსოფია, წმინდა მამები, გელათისა და ათონის აკადემიები და თანამედროვე აზროვნება — ერთ საარქივო ატლასში."
              : "Scripture, Greek philosophy, the Church Fathers, Georgian monastic academies (Gelati, Athos, Sinai), and modern thought — bound in one archival atlas."}
          </p>

          {/* Sharp Architectural Action Row (Zero rounded-full pills!) */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleEnterAtlas}
              className="inline-flex h-[46px] cursor-pointer items-center gap-3 whitespace-nowrap border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-7 text-[13px] font-semibold tracking-[0.02em] text-[var(--chrome-active-ink)] transition hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[#FAF8F3]"
            >
              <span>{lang === "ka" ? "გახსენი ატლასი" : "Enter the Atlas"}</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={startTour}
              className="inline-flex h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-[13px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-elevated)]"
            >
              <span>{ui.guide.ctaTour}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                clearShortestPath();
                setGuideOpen(false);
                setCompassOpen(true);
              }}
              className="inline-flex h-[46px] cursor-pointer items-center whitespace-nowrap border-b border-[var(--border-hover)] bg-transparent px-2 text-[13px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {ui.guide.ctaCompass}
            </button>
          </div>

          {/* Swiss Monograph Table-of-Contents Index (Hairline Rules — Zero Boxy Cards!) */}
          <div className="mt-8 border-t border-[var(--border-strong)]">
            {STORY_DOORS.map((door, idx) => {
              const isActive = idx === activeDoorIdx;
              return (
                <button
                  key={door.id}
                  type="button"
                  onMouseEnter={() => setActiveDoorIdx(idx)}
                  onFocus={() => setActiveDoorIdx(idx)}
                  onClick={() => handleDoorClick(door)}
                  className={`flex w-full cursor-pointer items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] py-3 text-left transition ${
                    isActive
                      ? "bg-[var(--bg-surface)]/80 px-2.5"
                      : "hover:bg-[var(--bg-surface)]/50 hover:px-2.5"
                  }`}
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-display w-6 shrink-0 text-[15px] font-semibold ${
                        isActive ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {door.num}.
                    </span>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                        {door[lang].title}
                      </div>
                      <div className="truncate text-[12px] text-[var(--text-secondary)]">
                        {door[lang].sub}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-num shrink-0 text-[10px] tracking-[0.06em] text-[var(--text-muted)]">
                    {door[lang].meta} →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Archival Colophon & Era Pigment Key */}
      <div className="border-t border-[var(--border-strong)] bg-[var(--bg-canvas)]">
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-4 px-6 py-3 md:px-12 lg:px-16">
          <div className="flex flex-wrap items-center gap-6 sm:gap-9">
            {[
              { val: "338,733", ka: "ბიბლიური პარალელი", en: "Biblical Cross-Refs" },
              { val: "82", ka: "მოაზროვნე და ტექსტი", en: "Thinkers & Texts" },
              { val: "77 / 66", ka: "კანონი (LXX ↔ MT)", en: "Canon (LXX ↔ MT)" },
            ].map((stat) => (
              <div key={stat.val} className="flex items-baseline gap-2">
                <span className="font-mono-num text-[14px] font-semibold text-[var(--text-primary)]">
                  {stat.val}
                </span>
                <span className="text-[11.5px] text-[var(--text-muted)]">{stat[lang]}</span>
              </div>
            ))}
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            {ERA_ORDER.map((era) => (
              <span key={era} className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
                <span className="h-2 w-2" style={{ background: eraColors[era] }} />
                {ui.eras[era]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
