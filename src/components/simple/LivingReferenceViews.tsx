"use client";

import React, { useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { BIBLE_77_BOOKS } from "@/data/knowledge/bible-77-passports";
import {
  ANNOTATED_PRAYERS,
  ASSYRIAN_FATHERS,
  CHRISTIAN_GLOSSARY,
  ECUMENICAL_COUNCILS,
} from "@/data/knowledge/christian-grand-expansion";
import { GEORGIAN_MONUMENTS, SYNC_CHRONICLE, WOMEN_SAINTS_THINKERS } from "@/data/knowledge/monumental-expansion";
import {
  BIBLICAL_CHARACTERS,
  GOSPEL_HARMONY_EVENTS,
  SACRED_SYMBOLS_GUIDE,
  type GospelHarmonyEvent,
  type SacredSymbol,
} from "@/data/knowledge/bible-people-symbols-harmony";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. Who's Who in the Bible — 24 Key Characters
 *    Mounted inside SimpleAtlasView under "ისტორიები" (stories).
 */
export function BiblicalPeopleSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [testament, setTestament] = useState<"all" | "ot" | "nt">("all");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BIBLICAL_CHARACTERS.filter((c) => {
      if (testament !== "all" && c.testament !== testament) return false;
      if (!q) return true;
      return (
        c.ka.name.toLowerCase().includes(q) ||
        c.ka.story.toLowerCase().includes(q) ||
        c.en.name.toLowerCase().includes(q) ||
        c.en.story.toLowerCase().includes(q)
      );
    });
  }, [testament, query]);

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ვინ ვინ არის ბიბლიაში · 24 საკვანძო პიროვნება" : "WHO'S WHO IN THE BIBLE · 24 KEY FIGURES"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "ბიბლიური პერსონაჟები 20 წამში" : "Biblical Figures in 20 Seconds"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "ka" ? "მოძებნე (მაგ. მოსე, რუთი, პავლე)..." : "Search (e.g. Moses, Ruth, Paul)..."}
            className="h-[32px] w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:w-[210px]"
          />
          <div className="inline-flex gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            {(
              [
                ["all", lang === "ka" ? "ყველა (24)" : "All (24)"],
                ["ot", lang === "ka" ? "ძვ. აღთქმა (12)" : "Old Test. (12)"],
                ["nt", lang === "ka" ? "ახ. აღთქმა (12)" : "New Test. (12)"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTestament(key)}
                className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                  testament === key
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const loc = c[lang];
          const node = NODE_BY_ID[c.relatedNodeId];
          return (
            <article
              key={c.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="text-[var(--accent-bright)]">{c.era}</span>
                  <span className="text-[var(--text-muted)]">{c.keyRef}</span>
                </div>
                <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <div className="text-[11.5px] text-[var(--text-muted)]">{loc.role}</div>
                <p className="mt-2 text-[12.5px] leading-[1.62] text-[var(--text-primary)]">
                  {loc.story}
                </p>
                <p className="mt-1.5 border-l border-[var(--accent)] pl-2 text-[12px] leading-[1.55] text-[var(--text-secondary)]">
                  {loc.whyMatters}
                </p>
              </div>

              {node && (
                <div className="mt-2.5 border-t border-[var(--border-hairline)] pt-2">
                  <button
                    type="button"
                    onClick={() => jump(c.relatedNodeId)}
                    className="cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                  >
                    {node[lang].shortName} →
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * 2. Sacred Symbols & Iconography Field Guide (20 Symbols)
 *    Mounted inside ArtifactsView under "ტაძარი და ლიტურგია" (cathedral).
 */
export function SacredSymbolsFieldGuideSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [cat, setCat] = useState<"all" | SacredSymbol["category"]>("all");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SACRED_SYMBOLS_GUIDE.filter((s) => {
      if (cat !== "all" && s.category !== cat) return false;
      if (!q) return true;
      return (
        s.ka.name.toLowerCase().includes(q) ||
        s.ka.meaning.toLowerCase().includes(q) ||
        s.en.name.toLowerCase().includes(q) ||
        s.en.meaning.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "საველე ცნობარი ტაძრებისა და მუზეუმებისთვის · 20 სიმბოლო" : "MUSEUM & CHURCH FIELD GUIDE · 20 SYMBOLS"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "ქრისტიანული და ქართული სიმბოლოების ლექსიკონი" : "Christian & Georgian Iconographic Symbols"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "ka" ? "მოძებნე სიმბოლო (მაგ. ბოლნური, იქთუსი)..." : "Search symbol (e.g. Bolnisi, Ichthys)..."}
            className="h-[32px] w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:w-[220px]"
          />
          <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            {(
              [
                ["all", lang === "ka" ? "ყველა" : "All"],
                ["georgian", lang === "ka" ? "ქართული" : "Georgian"],
                ["christogram", lang === "ka" ? "წარწერები" : "Monograms"],
                ["nature", lang === "ka" ? "ბუნება" : "Nature"],
                ["iconography", lang === "ka" ? "ხატწერა" : "Iconography"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCat(key)}
                className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                  cat === key
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((s) => {
          const loc = s[lang];
          const node = NODE_BY_ID[s.relatedNodeId];
          return (
            <article
              key={s.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[20px] font-semibold text-[var(--accent-bright)]">
                    {s.glyph}
                  </span>
                  <span className="font-mono-num text-[9.5px] text-[var(--text-muted)]">
                    {loc.origin}
                  </span>
                </div>
                <h3 className="font-display mt-1.5 text-[16.5px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                  {loc.meaning}
                </p>
                <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                  {loc.whereSeen}
                </p>
              </div>

              {node && (
                <div className="mt-2.5 border-t border-[var(--border-hairline)] pt-2">
                  <button
                    type="button"
                    onClick={() => jump(s.relatedNodeId)}
                    className="cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                  >
                    {node[lang].shortName} →
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * 3. Four-Gospel Harmony Table — 20 Landmark Events
 *    Mounted inside ReadingPrismView.
 */
export function GospelHarmonySection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [filter, setFilter] = useState<"all" | GospelHarmonyEvent["category"]>("all");

  const rows = useMemo(
    () => (filter === "all" ? GOSPEL_HARMONY_EVENTS : GOSPEL_HARMONY_EVENTS.filter((e) => e.category === filter)),
    [filter]
  );

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ოთხთავის პარალელური რუკა · 20 საკვანძო მოვლენა" : "FOUR-GOSPEL PARALLEL HARMONY · 20 EVENTS"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "4 სახარების სინოპტიკური ჰარმონია" : "Synoptic & Johannine Gospel Harmony"}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {(
            [
              ["all", lang === "ka" ? "ყველა (20)" : "All (20)"],
              ["all4", lang === "ka" ? "ოთხივეში" : "All 4"],
              ["synoptic", lang === "ka" ? "სინოპტიკური" : "Synoptics"],
              ["unique", lang === "ka" ? "უნიკალური" : "Unique"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                filter === key
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[660px] border-collapse text-left text-[12.5px]">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] font-mono-num text-[10.5px] text-[var(--text-muted)] uppercase">
              <th className="py-2 pr-3">{lang === "ka" ? "მოვლენა" : "Event"}</th>
              <th className="px-2 py-2">{lang === "ka" ? "მათე" : "Matt"}</th>
              <th className="px-2 py-2">{lang === "ka" ? "მარკოზი" : "Mark"}</th>
              <th className="px-2 py-2">{lang === "ka" ? "ლუკა" : "Luke"}</th>
              <th className="px-2 py-2">{lang === "ka" ? "იოანე" : "John"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {rows.map((r) => {
              const loc = r[lang];
              return (
                <tr key={r.order} className="align-top transition hover:bg-[var(--bg-canvas)]">
                  <td className="py-2.5 pr-3">
                    <button
                      type="button"
                      onClick={() => jump(r.relatedNodeId)}
                      className="cursor-pointer text-left font-medium text-[var(--text-primary)] hover:text-[var(--accent-bright)]"
                    >
                      {String(r.order).padStart(2, "0")}. {loc.event}
                    </button>
                    <p className="mt-0.5 text-[11.5px] text-[var(--text-secondary)]">{loc.meaning}</p>
                  </td>
                  {[r.matthew, r.mark, r.luke, r.john].map((ref, idx) => (
                    <td
                      key={idx}
                      className={`whitespace-nowrap px-2 py-2.5 font-mono-num text-[11px] ${
                        ref === "—" ? "text-[var(--text-muted)] opacity-50" : "font-medium text-[var(--accent-bright)]"
                      }`}
                    >
                      {ref}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/**
 * 4. Open Knowledge Export (JSON) & Embed Widget Generator
 *    Mounted inside ArtifactsView under "არქეოლოგია და სამყაროები" (archaeology).
 */
export function OpenDataAndEmbedPanel() {
  const { lang } = useAtlas();
  const [selectedNodeId, setSelectedNodeId] = useState("john-1");
  const [copied, setCopied] = useState(false);

  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://logos-atlas.tbilisimap.workers.dev";
  const embedCode = `<iframe src="${origin}/embed?node=${selectedNodeId}&lang=${lang}" width="100%" height="520" style="border:1px solid #d9d3c7;border-radius:8px;" loading="lazy" title="Logos Atlas"></iframe>`;

  const copyEmbed = () => {
    navigator.clipboard?.writeText(embedCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const downloadOpenJson = () => {
    const payload = {
      name: "Logos Atlas Open Knowledge Archive",
      license: "CC-BY 4.0 (with OpenBible.info cross-reference attribution)",
      exportedAt: new Date().toISOString(),
      counts: {
        nodes: KNOWLEDGE_GRAPH.nodes.length,
        edges: KNOWLEDGE_GRAPH.edges.length,
        bibleBooks: BIBLE_77_BOOKS.length,
        ecumenicalCouncils: ECUMENICAL_COUNCILS.length,
        assyrianFathers: ASSYRIAN_FATHERS.length,
        georgianMonuments: GEORGIAN_MONUMENTS.length,
        biblicalCharacters: BIBLICAL_CHARACTERS.length,
        sacredSymbols: SACRED_SYMBOLS_GUIDE.length,
        gospelHarmonyEvents: GOSPEL_HARMONY_EVENTS.length,
        glossaryTerms: CHRISTIAN_GLOSSARY.length,
        annotatedPrayers: ANNOTATED_PRAYERS.length,
        womenSaints: WOMEN_SAINTS_THINKERS.length,
        chronicleEras: SYNC_CHRONICLE.length,
      },
      nodes: KNOWLEDGE_GRAPH.nodes,
      edges: KNOWLEDGE_GRAPH.edges,
      bibleBooks: BIBLE_77_BOOKS,
      ecumenicalCouncils: ECUMENICAL_COUNCILS,
      assyrianFathers: ASSYRIAN_FATHERS,
      georgianMonuments: GEORGIAN_MONUMENTS,
      biblicalCharacters: BIBLICAL_CHARACTERS,
      sacredSymbols: SACRED_SYMBOLS_GUIDE,
      gospelHarmony: GOSPEL_HARMONY_EVENTS,
      glossary: CHRISTIAN_GLOSSARY,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "logos-atlas-open-knowledge.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "ღია ცოდნა · 100-წლიანი არქივი და ჩაშენება" : "OPEN KNOWLEDGE · EMBED & ARCHIVE EXPORT"}
        </div>
        <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "ჩაშენების კოდი და ღია JSON არქივი" : "Embeddable Widget & Open JSON Dataset"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ჩასვი Logos Atlas-ის ნებისმიერი კვანძი სტატიაში, ბლოგში ან სასწავლო კურსში — ან გადმოწერე მთელი მონაცემთა ბაზა ღია JSON ფორმატში."
            : "Embed any Atlas node into an article, course, or museum page — or download the complete open dataset as static JSON."}
        </p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[0.65fr_0.35fr]">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="embed-node-select" className="font-mono-num text-[11px] text-[var(--text-muted)]">
              {lang === "ka" ? "აირჩიე კვანძი:" : "Select node:"}
            </label>
            <select
              id="embed-node-select"
              value={selectedNodeId}
              onChange={(e) => setSelectedNodeId(e.target.value)}
              className="h-[32px] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-[12px] text-[var(--text-primary)]"
            >
              {KNOWLEDGE_GRAPH.nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n[lang].shortName} ({n.year})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={copyEmbed}
              className="h-[32px] cursor-pointer rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-canvas)] px-3 font-mono-num text-[11px] font-medium text-[var(--accent-bright)] transition hover:bg-[var(--bg-elevated)]"
            >
              {copied
                ? lang === "ka"
                  ? "✓ დაკოპირდა"
                  : "✓ Copied"
                : lang === "ka"
                  ? "კოდის კოპირება"
                  : "Copy Embed"}
            </button>
          </div>
          <pre className="overflow-x-auto rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 font-mono-num text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {embedCode}
          </pre>
        </div>

        <div className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
          <div>
            <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)] uppercase">
              {lang === "ka" ? "სრული ღია ბაზა (CC-BY 4.0)" : "FULL OPEN ARCHIVE (CC-BY 4.0)"}
            </div>
            <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
              {lang === "ka"
                ? "94 კვანძი, 77 ბიბლიური წიგნი, 7 კრება, 13 ასურელი მამა, 16 ტაძარი, 24 პერსონაჟი, 20 სიმბოლო და ლექსიკონი ერთ სუფთა JSON ფაილში."
                : "94 nodes, 77 Bible books, 7 councils, 13 Assyrian Fathers, 16 monuments, 24 biblical figures, 20 symbols, and glossary in one static JSON archive."}
            </p>
          </div>
          <button
            type="button"
            onClick={downloadOpenJson}
            className="mt-3 w-full cursor-pointer rounded-[6px] bg-[var(--chrome-active-bg)] px-3 py-2 font-mono-num text-[11.5px] font-medium text-[var(--chrome-active-ink)] transition hover:opacity-90"
          >
            {lang === "ka" ? "↓ გადმოწერე JSON არქივი" : "↓ Download Open JSON"}
          </button>
        </div>
      </div>
    </section>
  );
}
