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
  ka: { title: string; sub: string; badge: string };
  en: { title: string; sub: string; badge: string };
}

const STORY_DOORS: StoryDoor[] = [
  {
    id: "gelati-thread",
    num: "01",
    from: "gen-1",
    to: "petritsi",
    ka: {
      title: "დაბადებიდან გელათამდე",
      sub: "2,500-წლიანი ოქროს ხიდი: შესაქმე → იოანე 1:1 → იოანე პეტრიწი",
      badge: "Circos · 82",
    },
    en: {
      title: "From Genesis to Gelati",
      sub: "2,500-year golden thread: Creation → John 1:1 → Ioane Petritsi",
      badge: "Circos · 82",
    },
  },
  {
    id: "bible-338k",
    num: "02",
    from: "job",
    to: "dostoevsky",
    ka: {
      title: "ბიბლიის 338,733 რეალური კავშირი",
      sub: "66 წიგნის წრიული მატრიცა და ძველი ↔ ახალი აღთქმის ხიდები",
      badge: "OpenBible · 66",
    },
    en: {
      title: "338,733 Real Biblical Cross-Refs",
      sub: "66-book radial matrix & Old ↔ New Testament golden bridges",
      badge: "OpenBible · 66",
    },
  },
  {
    id: "sinai-palimpsest",
    num: "03",
    from: "plato",
    to: "arsen-ikaltoeli",
    ka: {
      title: "სინას პალიმფსესტი და ტაძრის რენტგენი",
      sub: "V–VII სს. ქართული ხანმეტი ფენის UV გამოვლენა და 3,500-წლიანი რუკა",
      badge: "არტეფაქტები",
    },
    en: {
      title: "Sinai Palimpsest & Cathedral X-Ray",
      sub: "5th–7th c. Georgian Khanmeti UV reveal & 3,500-year Geo-Map",
      badge: "Artifacts",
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

  // Live auto-choreography: gently lights up iconic paths on the unblurred Circos behind the hero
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
      className="fixed inset-x-0 top-[58px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-title"
      style={{
        background:
          "linear-gradient(92deg, var(--bg-canvas) 0%, var(--bg-canvas) 38%, color-mix(in srgb, var(--bg-canvas) 74%, transparent) 58%, color-mix(in srgb, var(--bg-canvas) 14%, transparent) 82%, transparent 100%)",
      }}
    >
      {/* Main Monumental Split Editorial Content */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-8 md:px-14 lg:px-20">
        <div className="max-w-[660px] space-y-6">
          {/* Top Eyebrow + 5 Preserved Jewel Pigments */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {ERA_ORDER.map((era) => (
                <span
                  key={era}
                  className="h-2 w-2 rounded-full"
                  style={{ background: eraColors[era] }}
                />
              ))}
            </div>
            <span className="font-mono-num text-[11px] tracking-[0.16em] text-[var(--accent-bright)] uppercase">
              {lang === "ka"
                ? "LOGOS ATLAS · 1400 ძვ.წ. — 2026 ახ.წ."
                : "LOGOS ATLAS · 1400 BC — 2026 AD"}
            </span>
          </div>

          {/* Monumental Museum Display Headline */}
          <h1
            id="guide-title"
            className="font-display text-[44px] leading-[1.02] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[56px] lg:text-[68px]"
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

          {/* Crisp Editorial Lead */}
          <p className="max-w-[56ch] text-[15.5px] leading-[1.65] text-[var(--text-secondary)] md:text-[17px]">
            {lang === "ka"
              ? "ძველი და ახალი აღთქმა, ანტიკური ფილოსოფია, წმინდა მამები, გელათისა და ათონის აკადემიები და თანამედროვე აზროვნება — ერთ ინტერაქტიულ ინსტრუმენტში."
              : "Old & New Testament, Greek philosophy, the Church Fathers, Georgian monastic academies (Gelati, Athos, Sinai), and modern thought — united in one interactive instrument."}
          </p>

          {/* Primary & Secondary Action Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleEnterAtlas}
              className="inline-flex h-[46px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--chrome-active-bg)] px-7 text-[13.5px] font-semibold text-[var(--chrome-active-ink)] transition-opacity hover:opacity-90"
            >
              <span>{lang === "ka" ? "გახსენი ატლასი" : "Enter the Atlas"}</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={startTour}
              className="inline-flex h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-hover)] bg-[var(--bg-surface)]/80 px-5 text-[13px] font-medium text-[var(--text-primary)] backdrop-blur-md transition hover:border-[var(--accent-border)]"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              <span>{ui.guide.ctaTour}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                clearShortestPath();
                setGuideOpen(false);
                setCompassOpen(true);
              }}
              className="inline-flex h-[46px] cursor-pointer items-center whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-transparent px-5 text-[13px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              {ui.guide.ctaCompass}
            </button>
          </div>

          {/* 3 Large Interactive Story Doors (hovering illuminates live Circos behind!) */}
          <div className="grid gap-2.5 pt-3 sm:grid-cols-3">
            {STORY_DOORS.map((door, idx) => {
              const isActive = idx === activeDoorIdx;
              return (
                <button
                  key={door.id}
                  type="button"
                  onMouseEnter={() => setActiveDoorIdx(idx)}
                  onFocus={() => setActiveDoorIdx(idx)}
                  onClick={() => handleDoorClick(door)}
                  className={[
                    "group flex cursor-pointer flex-col justify-between rounded-xl border p-3.5 text-left backdrop-blur-md transition",
                    isActive
                      ? "border-[var(--accent-border)] bg-[var(--bg-surface)]/92"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/72 hover:border-[var(--border-hover)]",
                  ].join(" ")}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                      <span className="text-[var(--accent-bright)]">{door.num}</span>
                      <span className="text-[var(--text-muted)]">{door[lang].badge}</span>
                    </div>
                    <div className="mt-1.5 text-[13.5px] leading-snug font-semibold text-[var(--text-primary)]">
                      {door[lang].title}
                    </div>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                      {door[lang].sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Monumental Scale & Credibility Telemetry Strip */}
      <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-glass)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-3.5 md:px-14 lg:px-20">
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {[
              { val: "338,733", ka: "რეალური ბიბლიური პარალელი", en: "Real Biblical Cross-Refs" },
              { val: "82", ka: "მოაზროვნე და წიგნი", en: "Curated Thinkers & Texts" },
              { val: "5", ka: "ეპოქალური ფენა", en: "Historical Eras" },
              { val: "77 / 66", ka: "კანონი (LXX ↔ MT)", en: "Canon (LXX ↔ MT)" },
            ].map((stat) => (
              <div key={stat.val} className="flex items-baseline gap-2">
                <span className="font-mono-num text-[15px] font-semibold text-[var(--text-primary)]">
                  {stat.val}
                </span>
                <span className="text-[11.5px] text-[var(--text-muted)]">{stat[lang]}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleEnterAtlas}
            className="font-mono-num text-[11px] text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
          >
            ESC · {lang === "ka" ? "გამოტოვება" : "Skip"}
          </button>
        </div>
      </div>
    </div>
  );
}
