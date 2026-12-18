"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { BIBLE_BOOKS } from "@/domain/bibleBooks";
import { ALL_CHAPTER_COMMENTARIES } from "@/data/knowledge/bible-verse-commentaries";
import { useAtlas } from "@/state/AtlasContext";

type BookChaptersMap = Record<string, Record<string, string>>;

interface ParallelPreset {
  id: string;
  labelKa: string;
  labelEn: string;
  left: { code: string; chapter: number };
  right: { code: string; chapter: number };
  noteKa: string;
  noteEn: string;
}

export const PARALLEL_BIBLE_PRESETS: ParallelPreset[] = [
  {
    id: "creation-logos",
    labelKa: "დაბადება 1 ↔ იოანე 1",
    labelEn: "Genesis 1 ↔ John 1",
    left: { code: "GEN", chapter: 1 },
    right: { code: "JHN", chapter: 1 },
    noteKa: "„დასაბამად“ (ბერეშით) და „პირველითგან იყო სიტყუაჲ“ — 1,500-წლიანი კოსმოლოგიური ხიდი.",
    noteEn: "‘In the beginning’ across 1,500 years: Genesis Creation meets John’s eternal Logos.",
  },
  {
    id: "servant-golgotha",
    labelKa: "ესაია 53 ↔ მათე 27",
    labelEn: "Isaiah 53 ↔ Matthew 27",
    left: { code: "ISA", chapter: 53 },
    right: { code: "MAT", chapter: 27 },
    noteKa: "ძვ.წ. VIII საუკუნის წინასწარმეტყველება და გოლგოთის სახარებისეული თხრობა.",
    noteEn: "The 8th-century BC Suffering Servant prophecy beside Matthew’s Passion narrative.",
  },
  {
    id: "psalm21-mark15",
    labelKa: "ფსალმუნი 21 ↔ მარკოზი 15",
    labelEn: "Psalm 21 (22) ↔ Mark 15",
    left: { code: "PSA", chapter: 21 },
    right: { code: "MRK", chapter: 15 },
    noteKa: "ჯვარცმის ფსალმუნი („ღმერთო ჩემო, რაჲსათჳს დამიტევე მე“) და მარკოზის სახარება.",
    noteEn: "Psalm 22 (Georgian 21) read directly alongside Mark 15.",
  },
  {
    id: "sinai-sermon",
    labelKa: "გამოსვლა 20 ↔ მათე 5",
    labelEn: "Exodus 20 ↔ Matthew 5",
    left: { code: "EXO", chapter: 20 },
    right: { code: "MAT", chapter: 5 },
    noteKa: "სინას მთის ათი მცნება და გალილეის მთაზე ქადაგება (ცხრა ნეტარება).",
    noteEn: "Mount Sinai’s Ten Commandments beside the Beatitudes on the Mount.",
  },
  {
    id: "new-covenant",
    labelKa: "იერემია 31 ↔ ებრაელთა 8",
    labelEn: "Jeremiah 31 ↔ Hebrews 8",
    left: { code: "JER", chapter: 31 },
    right: { code: "HEB", chapter: 8 },
    noteKa: "გულზე დაწერილი ახალი აღთქმის წინასწარმეტყველება და მისი ახალაღთქმისეული განმარტება.",
    noteEn: "Jeremiah’s New Covenant written on the heart and its fulfillment in Hebrews.",
  },
  {
    id: "shepherd",
    labelKa: "ფსალმუნი 22 ↔ იოანე 10",
    labelEn: "Psalm 22 (23) ↔ John 10",
    left: { code: "PSA", chapter: 22 },
    right: { code: "JHN", chapter: 10 },
    noteKa: "დავითის მწყემსის ფსალმუნი და იესოს „მე ვარ მწყემსი კეთილი“.",
    noteEn: "David’s Shepherd Psalm paired with Christ the Good Shepherd.",
  },
  {
    id: "babel-pentecost",
    labelKa: "დაბადება 11 ↔ საქმე 2",
    labelEn: "Genesis 11 ↔ Acts 2",
    left: { code: "GEN", chapter: 11 },
    right: { code: "ACT", chapter: 2 },
    noteKa: "ბაბილონში ენების გაყოფა და სულთმოფენობისას ყველა ენის ჰარმონიული გაგება.",
    noteEn: "Babel’s division of tongues healed in Pentecost’s symphony of languages.",
  },
  {
    id: "tree-of-life",
    labelKa: "დაბადება 2 ↔ გამოცხადება 22",
    labelEn: "Genesis 2 ↔ Revelation 22",
    left: { code: "GEN", chapter: 2 },
    right: { code: "REV", chapter: 22 },
    noteKa: "ედემის სიცოცხლის ხე და მარადიული ქალაქის სიცოცხლის მდინარე — ბიბლიის დიდი რკალი.",
    noteEn: "The Tree of Life in Eden mirrored by the River of Life at Scripture’s close.",
  },
];

function useBookData(bookCode: string) {
  const [data, setData] = useState<BookChaptersMap | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`/bible/ka/${bookCode}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json: BookChaptersMap | null) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setData(null);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [bookCode]);

  return { data, loading };
}

export function SideBySideBibleStudio() {
  const { lang } = useAtlas();
  const [presetId, setPresetId] = useState<string>(PARALLEL_BIBLE_PRESETS[0].id);

  const [leftCode, setLeftCode] = useState<string>("GEN");
  const [leftChapter, setLeftChapter] = useState<number>(1);
  const [rightCode, setRightCode] = useState<string>("JHN");
  const [rightChapter, setRightChapter] = useState<number>(1);

  // Listen Mode (TTS)
  const [speakingPane, setSpeakingPane] = useState<"left" | "right" | null>(null);
  const [activeSpokenVerse, setActiveSpokenVerse] = useState<number | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const stopFlagRef = useRef<boolean>(false);

  const leftBook = useBookData(leftCode);
  const rightBook = useBookData(rightCode);

  const leftChaptersList = useMemo(
    () => (leftBook.data ? Object.keys(leftBook.data).map(Number).sort((a, b) => a - b) : [1]),
    [leftBook.data]
  );
  const rightChaptersList = useMemo(
    () => (rightBook.data ? Object.keys(rightBook.data).map(Number).sort((a, b) => a - b) : [1]),
    [rightBook.data]
  );

  const leftVerses = useMemo(() => {
    const ch = leftBook.data?.[String(leftChapter)];
    if (!ch) return [];
    return Object.entries(ch)
      .map(([v, text]) => ({ v: Number(v), text }))
      .sort((a, b) => a.v - b.v);
  }, [leftBook.data, leftChapter]);

  const rightVerses = useMemo(() => {
    const ch = rightBook.data?.[String(rightChapter)];
    if (!ch) return [];
    return Object.entries(ch)
      .map(([v, text]) => ({ v: Number(v), text }))
      .sort((a, b) => a.v - b.v);
  }, [rightBook.data, rightChapter]);

  function stopSpeech() {
    stopFlagRef.current = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingPane(null);
    setActiveSpokenVerse(null);
  }

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function startSpeech(pane: "left" | "right", verses: Array<{ v: number; text: string }>) {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || verses.length === 0) {
      return;
    }
    window.speechSynthesis.cancel();
    stopFlagRef.current = false;
    setSpeakingPane(pane);

    const speakIndex = (idx: number) => {
      if (stopFlagRef.current || idx >= verses.length) {
        setSpeakingPane(null);
        setActiveSpokenVerse(null);
        return;
      }
      const item = verses[idx];
      setActiveSpokenVerse(item.v);
      const utter = new SpeechSynthesisUtterance(item.text);
      utter.lang = "ka-GE";
      utter.rate = speechRate;
      utter.onend = () => speakIndex(idx + 1);
      utter.onerror = () => {
        setSpeakingPane(null);
        setActiveSpokenVerse(null);
      };
      window.speechSynthesis.speak(utter);
    };

    speakIndex(0);
  }

  function applyPreset(p: ParallelPreset) {
    stopSpeech();
    setPresetId(p.id);
    setLeftCode(p.left.code);
    setLeftChapter(p.left.chapter);
    setRightCode(p.right.code);
    setRightChapter(p.right.chapter);
  }

  const activePreset = PARALLEL_BIBLE_PRESETS.find((p) => p.id === presetId);
  const leftNote = ALL_CHAPTER_COMMENTARIES[`${leftCode}.${leftChapter}`];
  const rightNote = ALL_CHAPTER_COMMENTARIES[`${rightCode}.${rightChapter}`];

  return (
    <section
      id="reading-side-by-side"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      {/* Header + Speech Speed Control */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "გვერდიგვერდ კითხვის სტუდია + ხმამაღლა კითხვა (Listen Mode · v8.5)"
              : "Side-by-Side Parallel Studio + Listen Mode (v8.5)"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "ორი ბიბლიური თავის პარალელური შედარება და აუდიო-მკითხველი"
              : "Compare Any Two Bible Chapters Side-by-Side & Listen Aloud"}
          </h2>
          {activePreset && (
            <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {lang === "ka" ? activePreset.noteKa : activePreset.noteEn}
            </p>
          )}
        </div>

        {/* TTS Speed Controls */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5">
          <span className="text-[11px] text-[var(--text-muted)]">
            {lang === "ka" ? "სიჩქარე:" : "Speed:"}
          </span>
          {[0.8, 1.0, 1.2, 1.4].map((r) => (
            <button
              key={r}
              type="button"
              data-active={speechRate === r ? "true" : "false"}
              onClick={() => setSpeechRate(r)}
              className="btn-ed-chip !px-2 !py-0.5 !text-[11px]"
            >
              {r}×
            </button>
          ))}
          {speakingPane && (
            <button
              type="button"
              onClick={stopSpeech}
              className="btn-ed-secondary !px-2.5 !py-0.5 !text-[11px]"
            >
              {lang === "ka" ? "გაჩერება" : "Stop"}
            </button>
          )}
        </div>
      </div>

      {/* 8 Curated Parallel Pairs */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {PARALLEL_BIBLE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            data-active={presetId === p.id ? "true" : "false"}
            onClick={() => applyPreset(p)}
            className="btn-ed-chip !px-3 !py-1 !text-[12px]"
          >
            {lang === "ka" ? p.labelKa : p.labelEn}
          </button>
        ))}
      </div>

      {/* 2 Side-by-Side Panes */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {(
          [
            {
              side: "left" as const,
              code: leftCode,
              setCode: (c: string) => {
                setLeftCode(c);
                setLeftChapter(1);
                setPresetId("");
              },
              chapter: leftChapter,
              setChapter: setLeftChapter,
              chaptersList: leftChaptersList,
              verses: leftVerses,
              loading: leftBook.loading,
              commentary: leftNote,
            },
            {
              side: "right" as const,
              code: rightCode,
              setCode: (c: string) => {
                setRightCode(c);
                setRightChapter(1);
                setPresetId("");
              },
              chapter: rightChapter,
              setChapter: setRightChapter,
              chaptersList: rightChaptersList,
              verses: rightVerses,
              loading: rightBook.loading,
              commentary: rightNote,
            },
          ] as const
        ).map((pane) => {
          const isSpeakingThis = speakingPane === pane.side;
          return (
            <div
              key={pane.side}
              className="flex flex-col rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            >
              {/* Pane Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={pane.code}
                    onChange={(e) => pane.setCode(e.target.value)}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-[12.5px] font-medium text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                  >
                    {BIBLE_BOOKS.map((b) => (
                      <option key={b.code} value={b.code}>
                        {lang === "ka" ? b.ka : b.en}
                      </option>
                    ))}
                  </select>

                  <select
                    value={pane.chapter}
                    onChange={(e) => pane.setChapter(Number(e.target.value))}
                    className="font-mono-num rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-1.5 text-[12px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                  >
                    {pane.chaptersList.map((ch) => (
                      <option key={ch} value={ch}>
                        {lang === "ka" ? `თავი ${ch}` : `Ch. ${ch}`}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    isSpeakingThis ? stopSpeech() : startSpeech(pane.side, pane.verses)
                  }
                  className="btn-ed-secondary !px-3 !py-1 !text-[11.5px]"
                >
                  {isSpeakingThis
                    ? lang === "ka"
                      ? "გაჩერება ■"
                      : "Stop ■"
                    : lang === "ka"
                      ? "მოსმენა ▶"
                      : "Listen ▶"}
                </button>
              </div>

              {/* Commentary Summary Strip */}
              {pane.commentary && (
                <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 px-4 py-2.5">
                  <div className="text-[12px] font-medium text-[var(--accent)]">
                    {lang === "ka" ? pane.commentary.titleKa : pane.commentary.titleEn}
                  </div>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? pane.commentary.summaryKa : pane.commentary.summaryEn}
                  </p>
                </div>
              )}

              {/* Scrollable Verses */}
              <div className="max-h-[420px] space-y-2 overflow-y-auto px-4 py-4 font-serif text-[15px] leading-[1.75] text-[var(--text-primary)]">
                {pane.loading ? (
                  <p className="text-sm text-[var(--text-muted)]">
                    {lang === "ka" ? "იტვირთება..." : "Loading..."}
                  </p>
                ) : (
                  pane.verses.map((item) => {
                    const highlighted = isSpeakingThis && activeSpokenVerse === item.v;
                    return (
                      <p
                        key={item.v}
                        className={`rounded px-2 py-1 transition ${
                          highlighted ? "bg-[var(--accent-soft)] text-[var(--text-primary)]" : ""
                        }`}
                      >
                        <sup className="font-mono-num mr-1.5 text-[10.5px] font-semibold text-[var(--accent)]">
                          {item.v}
                        </sup>
                        {item.text}
                      </p>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
