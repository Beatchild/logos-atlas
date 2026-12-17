"use client";

import React, { useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import {
  GUESS_QUOTE_GAME,
  LIGHT_EXHIBITION_ROOMS,
  THINKER_DESKS,
  TWELVE_APOSTLES,
  type GuessQuoteItem,
} from "@/data/knowledge/exhibition-library-apostles";
import { SILENCE_EXHIBITION_ROOMS } from "@/data/knowledge/optics-notation-silence";
import { DESERT_CITY_EXHIBITION_ROOMS } from "@/data/knowledge/bridge-power-treasury";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. Annual Curated Digital Exhibition 2026: "The History of Light" (7 Museum Rooms)
 *    Mounted inside DebatesAndEssaysView ("ესეები").
 */
export function LightExhibitionSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [exhibition, setExhibition] = useState<"light" | "silence" | "desert-city">("light");
  const [roomIdx, setRoomIdx] = useState(0);
  const rooms =
    exhibition === "light"
      ? LIGHT_EXHIBITION_ROOMS
      : exhibition === "silence"
        ? SILENCE_EXHIBITION_ROOMS
        : DESERT_CITY_EXHIBITION_ROOMS;
  const room = rooms[roomIdx] ?? rooms[0];
  const loc = room[lang];

  return (
    <section className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="mb-2 inline-flex gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            <button
              type="button"
              onClick={() => {
                setExhibition("light");
                setRoomIdx(0);
              }}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                exhibition === "light"
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {lang === "ka" ? "გამოფენა I · სინათლის ისტორია" : "Exhibition I · History of Light"}
            </button>
            <button
              type="button"
              onClick={() => {
                setExhibition("silence");
                setRoomIdx(0);
              }}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                exhibition === "silence"
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {lang === "ka" ? "გამოფენა II · სიჩუმის ფილოსოფია" : "Exhibition II · Philosophy of Silence"}
            </button>
            <button
              type="button"
              onClick={() => {
                setExhibition("desert-city");
                setRoomIdx(0);
              }}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                exhibition === "desert-city"
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {lang === "ka" ? "გამოფენა III · უდაბნო და ქალაქი" : "Exhibition III · Desert & City"}
            </button>
          </div>
          <h2 className="font-display text-[25px] font-semibold text-[var(--text-primary)]">
            {exhibition === "light"
              ? lang === "ka"
                ? "სინათლის ისტორია: დაბადებიდან დიდ აფეთქებამდე"
                : "The History of Light: From Genesis to the Big Bang"
              : exhibition === "silence"
                ? lang === "ka"
                  ? "სიჩუმის ფილოსოფია: ელიადან უდაბნომდე და ტარკოვსკიმდე"
                  : "The Philosophy of Silence: From Elijah to the Desert & Tarkovsky"
                : lang === "ka"
                  ? "უდაბნო და ქალაქი: სიჩუმესა და საზოგადოებას შორის"
                  : "Desert & City: Between Stillness and the Public Square"}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {rooms.map((r, idx) => (
            <button
              key={r.roomNumber}
              type="button"
              onClick={() => setRoomIdx(idx)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 font-mono-num text-[11px] transition ${
                idx === roomIdx
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {r.roomNumber}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.52fr_0.48fr]">
        <div className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          <img
            src={room.image}
            alt={loc.title}
            loading="lazy"
            className="h-[290px] w-full object-cover md:h-[340px]"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="font-mono-num text-[11px] text-[var(--accent-bright)]">
              {room.roomNumber} / 0{rooms.length} · {room.era}
            </div>
            <h3 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
              {loc.title}
            </h3>
            <div className="text-[13px] text-[var(--text-muted)]">{loc.subtitle}</div>
            <p className="mt-3 text-[14px] leading-[1.7] text-[var(--text-primary)]">
              {loc.curatorNote}
            </p>
            <blockquote className="font-serif-ed mt-4 border-l-2 border-[var(--accent)] pl-3.5 text-[14.5px] leading-[1.65] italic text-[var(--text-primary)]">
              {loc.quote}
            </blockquote>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3.5">
            <div className="flex gap-2">
              <button
                type="button"
                disabled={roomIdx === 0}
                onClick={() => setRoomIdx((i) => Math.max(0, i - 1))}
                className="cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-primary)] disabled:opacity-40"
              >
                ← {lang === "ka" ? "წინა დარბაზი" : "Prev"}
              </button>
              <button
                type="button"
                disabled={roomIdx === rooms.length - 1}
                onClick={() => setRoomIdx((i) => Math.min(rooms.length - 1, i + 1))}
                className="cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-primary)] disabled:opacity-40"
              >
                {lang === "ka" ? "შემდეგი დარბაზი" : "Next"} →
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(room.relatedNodeId);
              }}
              className="cursor-pointer font-mono-num text-[11.5px] font-medium text-[var(--accent-bright)] hover:underline"
            >
              {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 2. "What Was on Their Desk?" — Library Graph (12 Thinkers)
 *    Mounted inside DebatesAndEssaysView ("დებატები და დოსიეები").
 */
export function DeskLibraryGraphSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [selectedId, setSelectedId] = useState(THINKER_DESKS[4].nodeId); // Ioane Petritsi default
  const desk = THINKER_DESKS.find((d) => d.nodeId === selectedId) ?? THINKER_DESKS[0];
  const loc = desk[lang];

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "ბიბლიოთეკის გრაფი · 12 მოაზროვნე" : "LIBRARY GRAPH · 12 THINKERS' DESKS"}
        </div>
        <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "ვის რა წიგნი ედო სამუშაო მაგიდაზე?" : "What Books Lay Open on Their Desk?"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "აირჩიე მოაზროვნე და ნახე, ვის კითხულობდა იგი და ვინ გააგრძელა მისი იდეები საუკუნეების შემდეგ."
            : "Pick any thinker to see the exact books that shaped them — and who carried their work forward centuries later."}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {THINKER_DESKS.map((d) => (
          <button
            key={d.nodeId}
            type="button"
            onClick={() => setSelectedId(d.nodeId)}
            className={`cursor-pointer rounded-[6px] border px-3 py-1.5 text-[12px] transition ${
              d.nodeId === desk.nodeId
                ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {d[lang].name}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">{desk.era}</span>
            <h3 className="font-display text-[22px] font-semibold text-[var(--text-primary)]">{loc.name}</h3>
          </div>
          {NODE_BY_ID[desk.nodeId] && (
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(desk.nodeId);
              }}
              className="cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
            >
              {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
            </button>
          )}
        </div>

        <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">{loc.deskNote}</p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div className="font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "← ვის კითხულობდა (მაგიდაზე ედო)" : "← BOOKS ON THEIR DESK"}
            </div>
            <ul className="mt-2 space-y-1.5 text-[13px] text-[var(--text-primary)]">
              {loc.booksOnDesk.map((b, idx) => (
                <li key={idx}>• {b}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div className="font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "→ ვინ წაიკითხა იგი შემდგომ საუკუნეებში" : "→ WHO READ THEM LATER"}
            </div>
            <ul className="mt-2 space-y-1.5 text-[13px] text-[var(--text-primary)]">
              {loc.readByLater.map((r, idx) => (
                <li key={idx}>• {r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 3. "Guess the Era & Author" Quote Game + 4. All 12 Apostles Dossier
 *    Mounted inside SimpleAtlasView ("ისტორიები").
 */
export function GuessAuthorAndApostlesSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [pickedEra, setPickedEra] = useState<GuessQuoteItem["correctEra"] | null>(null);
  const [score, setScore] = useState(0);

  const item = GUESS_QUOTE_GAME[quoteIdx] ?? GUESS_QUOTE_GAME[0];
  const loc = item[lang];

  const eraChoices: Array<{ id: GuessQuoteItem["correctEra"]; ka: string; en: string }> = [
    { id: "ot", ka: "ძველი აღთქმა", en: "Old Testament" },
    { id: "antiquity", ka: "ანტიკური ფილოსოფია", en: "Greek Antiquity" },
    { id: "patristic", ka: "წმინდა მამები (IV ს.)", en: "Church Fathers" },
    { id: "georgian", ka: "ქართველი მოაზროვნე", en: "Georgian Thinker" },
    { id: "modern", ka: "XX ს. ფილოსოფია", en: "20th c. Philosophy" },
  ];

  const handleGuess = (era: GuessQuoteItem["correctEra"]) => {
    if (pickedEra !== null) return;
    setPickedEra(era);
    if (era === item.correctEra) setScore((s) => s + 1);
  };

  const nextQuote = () => {
    setPickedEra(null);
    setQuoteIdx((i) => (i + 1) % GUESS_QUOTE_GAME.length);
  };

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="space-y-10">
      {/* #82 Guess the Era & Author */}
      <section className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "გამოიცანი ეპოქა და ავტორი · სტერეოტიპების დამსხვრევა" : "GUESS THE ERA & AUTHOR · QUOTE CHALLENGE"}
            </div>
            <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ვისი სიტყვებია ეს?" : "Who Said This — And When?"}
            </h2>
          </div>
          <span className="font-mono-num text-[11.5px] text-[var(--text-secondary)]">
            {quoteIdx + 1} / {GUESS_QUOTE_GAME.length} · {lang === "ka" ? `სწორი: ${score}` : `Score: ${score}`}
          </span>
        </div>

        <blockquote className="font-serif-ed rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 text-[17.5px] leading-[1.68] italic text-[var(--text-primary)]">
          {loc.quote}
        </blockquote>

        <div className="mt-4 flex flex-wrap gap-2">
          {eraChoices.map((ch) => {
            const isCorrect = pickedEra !== null && ch.id === item.correctEra;
            const isWrongPick = pickedEra === ch.id && ch.id !== item.correctEra;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleGuess(ch.id)}
                className={`cursor-pointer rounded-[6px] border px-3 py-1.5 text-[12.5px] font-medium transition ${
                  isCorrect
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : isWrongPick
                      ? "border-rose-500 bg-rose-500/15 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                }`}
              >
                {ch[lang]}
              </button>
            );
          })}
        </div>

        {pickedEra !== null && (
          <div className="mt-4 flex flex-col justify-between gap-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">
                {loc.author} · {loc.year}
              </div>
              <p className="mt-1 text-[13px] text-[var(--text-primary)]">{loc.whySurprising}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => jump(item.relatedNodeId)}
                className="cursor-pointer rounded-[6px] border border-[var(--border-hairline)] px-3 py-1.5 font-mono-num text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-bright)]"
              >
                {lang === "ka" ? "ატლასში →" : "Atlas →"}
              </button>
              <button
                type="button"
                onClick={nextQuote}
                className="cursor-pointer rounded-[6px] bg-[var(--chrome-active-bg)] px-3.5 py-1.5 font-mono-num text-[11px] font-medium text-[var(--chrome-active-ink)]"
              >
                {lang === "ka" ? "შემდეგი ციტატა →" : "Next Quote →"}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* All 12 Apostles Dossier */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "თორმეტი მოციქული · სამოციქულო გზები და საქართველო" : "THE TWELVE APOSTLES · MISSIONS & GEORGIA"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "12 მოციქულის სრული ცნობარი" : "Complete Dossier of the Twelve Apostles"}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "საქართველო გამორჩეულია მსოფლიოში: ჩვენს მიწაზე წმ. ანდრიამ იქადაგა, ხოლო წმ. სიმონ კანანელი (აფხაზეთი) და წმ. მატათა (გონიო) საქართველოში განისვენებენ."
              : "Georgia holds a unique apostolic heritage: St. Andrew preached along its coast, while St. Simon the Zealot (Abkhazia) and St. Matthias (Gonio) are venerated as buried on Georgian soil."}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TWELVE_APOSTLES.map((a) => {
            const aloc = a[lang];
            return (
              <article
                key={a.number}
                className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-num text-[10px]">
                    <span className="font-semibold text-[var(--accent-bright)]">#{a.number}</span>
                    <span className="text-[var(--text-muted)]">{a.symbol}</span>
                  </div>
                  <h3 className="font-display mt-1 text-[17.5px] font-semibold text-[var(--text-primary)]">
                    {aloc.name}
                  </h3>
                  <div className="text-[11px] text-[var(--accent-bright)]">{aloc.missionRegion}</div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                    {aloc.story}
                  </p>
                  <p className="mt-1.5 border-l border-[var(--accent)] pl-2 text-[11.5px] leading-[1.55] text-[var(--text-secondary)]">
                    {aloc.georgianOrGlobalLink}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => jump(a.relatedNodeId)}
                  className="mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Open →"}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
