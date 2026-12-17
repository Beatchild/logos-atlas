"use client";

import React, { useMemo, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";
import { BIBLE_77_BOOKS } from "@/data/knowledge/bible-77-passports";
import { ASSYRIAN_FATHERS, CHRISTIAN_GLOSSARY, ECUMENICAL_COUNCILS } from "@/data/knowledge/christian-grand-expansion";
import { GEORGIAN_MONUMENTS } from "@/data/knowledge/monumental-expansion";
import { BIBLICAL_CHARACTERS, SACRED_SYMBOLS_GUIDE } from "@/data/knowledge/bible-people-symbols-harmony";
import { TWELVE_APOSTLES } from "@/data/knowledge/exhibition-library-apostles";

export function CommandPalette() {
  const {
    lang,
    cmdOpen,
    setCmdOpen,
    visibleNodes,
    eraColors,
    engine,
    setEngine,
    setLens,
    toggleKnockout,
    runShortestPath,
    setPathBarOpen,
    toggleTheme,
    selectNode,
    setSimpleMode,
  } = useAtlas();

  const [query, setQuery] = useState("");
  const ui = UI_STRINGS[lang];
  const isKa = lang === "ka";

  const actions = useMemo(
    () => [
      {
        id: "switch-engine",
        title: isKa ? "გადართე გალაქტიკაზე (60 FPS) / წრიულ ატლასზე" : "Toggle Galaxy 60 FPS / Circos Atlas",
        sub: isKa ? "ინტერაქტიული ძალოვანი გრაფი 82 კვანძით" : "Live force-directed physics across 82 nodes",
        code: "60FPS",
        run: () => {
          setLens("atlas");
          setEngine(engine === "circos" ? "cosmos" : "circos");
        },
      },
      {
        id: "bible-66",
        title: isKa ? "ბიბლიის 66 წიგნის კავშირების რუკა" : "66-Book Biblical Cross-References Map",
        sub: isKa ? "წიგნთაშორისი პარალელების წრე" : "Inter-book radial map",
        code: "338K",
        run: () => {
          setLens("atlas");
          setEngine("bible66");
        },
      },
      {
        id: "knockout-plato",
        title: isKa ? "გამორთე პლატონი (გავლენის სიმულაცია)" : "Remove Plato (Influence Simulator)",
        sub: isKa ? "ნახე რა იცვლება 3,500-წლიან გრაფში" : "Observe downstream dimming across 3,500 years",
        code: "SIM",
        run: () => {
          setLens("atlas");
          toggleKnockout("plato");
        },
      },
      {
        id: "path-gelati",
        title: isKa ? "უმოკლესი გზა: დაბადება 1:1 → იოანე პეტრიწი" : "Shortest Path: Genesis 1:1 → Ioane Petritsi",
        sub: isKa ? "ძველი აღთქმიდან XII ს. გელათის აკადემიამდე" : "From Old Testament to 12th-c. Gelati Academy",
        code: "PATH",
        run: () => {
          setLens("atlas");
          setPathBarOpen(true);
          runShortestPath("gen-1", "petritsi");
        },
      },
      {
        id: "theme",
        title: isKa ? "გადართე საარქივო პერგამენტზე / ობსიდიანზე" : "Toggle Archival Vellum / Obsidian Theme",
        sub: isKa ? "დღის კოდექსი ან ღამის ასტროლაბი" : "Daylight manuscript or midnight astrolabe",
        code: "THEME",
        run: () => toggleTheme(),
      },
    ],
    [engine, isKa, runShortestPath, setEngine, setLens, setPathBarOpen, toggleKnockout, toggleTheme]
  );

  if (!cmdOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedActions = actions.filter(
    (a) => !q || a.title.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q)
  );
  const matchedNodes = visibleNodes.filter(
    (n) =>
      !q ||
      n.ka.name.toLowerCase().includes(q) ||
      n.en.name.toLowerCase().includes(q) ||
      n.ka.subtitle.toLowerCase().includes(q) ||
      n.en.subtitle.toLowerCase().includes(q) ||
      n.original.toLowerCase().includes(q) ||
      n.code.toLowerCase().includes(q)
  );

  // Universal Encyclopedia Search (77 Bible Books, Glossary, Councils, Assyrian Fathers, Monuments, People, Symbols, Apostles)
  const matchedEncyclopedia = useMemo(() => {
    if (q.length < 2) return [];
    const hits: Array<{ id: string; title: string; sub: string; tag: string; nodeId: string; lens?: "atlas" | "reading" | "debates" | "artifacts" }> = [];
    for (const b of BIBLE_77_BOOKS) {
      if (`${b.ka.name} ${b.en.name} ${b.ka.summary} ${b.en.summary}`.toLowerCase().includes(q)) {
        hits.push({ id: `book-${b.id}`, title: b[lang].name, sub: b[lang].summary, tag: isKa ? "ბიბლია" : "BIBLE", nodeId: b.relatedNodeId, lens: "reading" });
      }
    }
    for (const g of CHRISTIAN_GLOSSARY) {
      if (`${g.ka.term} ${g.en.term} ${g.original} ${g.ka.plain}`.toLowerCase().includes(q)) {
        hits.push({ id: `gl-${g.id}`, title: g[lang].term, sub: g[lang].plain, tag: isKa ? "ლექსიკონი" : "TERM", nodeId: g.relatedNodeId });
      }
    }
    for (const c of ECUMENICAL_COUNCILS) {
      if (`${c.ka.name} ${c.en.name} ${c.ka.question} ${c.year}`.toLowerCase().includes(q)) {
        hits.push({ id: `cn-${c.number}`, title: `${c[lang].name} (${c.year})`, sub: c[lang].decision, tag: isKa ? "კრება" : "COUNCIL", nodeId: c.relatedNodeId, lens: "debates" });
      }
    }
    for (const f of ASSYRIAN_FATHERS) {
      if (`${f.ka.name} ${f.en.name} ${f.ka.monastery}`.toLowerCase().includes(q)) {
        hits.push({ id: `af-${f.id}`, title: f[lang].name, sub: f[lang].monastery, tag: isKa ? "ასურელი მამა" : "FATHER", nodeId: f.relatedNodeId, lens: "artifacts" });
      }
    }
    for (const m of GEORGIAN_MONUMENTS) {
      if (`${m.ka.name} ${m.en.name} ${m.ka.location}`.toLowerCase().includes(q)) {
        hits.push({ id: `mn-${m.id}`, title: m[lang].name, sub: `${m.century} · ${m[lang].location}`, tag: isKa ? "ტაძარი" : "MONUMENT", nodeId: m.relatedNodeId, lens: "artifacts" });
      }
    }
    for (const p of BIBLICAL_CHARACTERS) {
      if (`${p.ka.name} ${p.en.name} ${p.ka.role}`.toLowerCase().includes(q)) {
        hits.push({ id: `ch-${p.id}`, title: p[lang].name, sub: p[lang].role, tag: isKa ? "პერსონაჟი" : "FIGURE", nodeId: p.relatedNodeId });
      }
    }
    for (const a of TWELVE_APOSTLES) {
      if (`${a.ka.name} ${a.en.name} ${a.ka.missionRegion}`.toLowerCase().includes(q)) {
        hits.push({ id: `ap-${a.number}`, title: a[lang].name, sub: a[lang].missionRegion, tag: isKa ? "მოციქული" : "APOSTLE", nodeId: a.relatedNodeId });
      }
    }
    for (const s of SACRED_SYMBOLS_GUIDE) {
      if (`${s.ka.name} ${s.en.name} ${s.ka.meaning}`.toLowerCase().includes(q)) {
        hits.push({ id: `sy-${s.id}`, title: `${s.glyph} ${s[lang].name}`, sub: s[lang].meaning, tag: isKa ? "სიმბოლო" : "SYMBOL", nodeId: s.relatedNodeId, lens: "artifacts" });
      }
    }
    return hits.slice(0, 10);
  }, [q, lang, isKa]);

  const close = () => {
    setCmdOpen(false);
    setQuery("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[11vh] backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="animate-modal w-full max-w-[580px] overflow-hidden rounded-[6px] border border-[var(--border-hover)] bg-[var(--bg-surface)]">
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-[var(--text-muted)]">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full bg-transparent text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {matchedActions.length > 0 && (
            <>
              <div className="font-mono-num px-2.5 pt-2 pb-1 text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                {ui.cmd.actionsTitle}
              </div>
              {matchedActions.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    close();
                    a.run();
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <div>
                    <div className="text-[13px] font-medium text-[var(--text-primary)]">{a.title}</div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">{a.sub}</div>
                  </div>
                  <span className="font-mono-num text-[11px] text-[var(--text-secondary)]">{a.code}</span>
                </button>
              ))}
            </>
          )}

          {matchedNodes.length > 0 && (
            <>
              <div className="font-mono-num px-2.5 pt-3 pb-1 text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                {ui.cmd.nodesTitle}
              </div>
              {matchedNodes.slice(0, 12).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    close();
                    setLens("atlas");
                    selectNode(n.id);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: eraColors[n.era] }} />
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-medium text-[var(--text-primary)]">{n[lang].name}</div>
                      <div className="truncate text-[11.5px] text-[var(--text-muted)]">{n[lang].subtitle}</div>
                    </div>
                  </div>
                  <span className="font-mono-num shrink-0 text-[11px] text-[var(--text-secondary)]">{n.code}</span>
                </button>
              ))}
            </>
          )}

          {matchedEncyclopedia.length > 0 && (
            <>
              <div className="font-mono-num px-2.5 pt-3 pb-1 text-[10px] tracking-[0.06em] text-[var(--accent-bright)] uppercase">
                {isKa ? "ენციკლოპედია (წიგნები, კრებები, ტაძრები, სიმბოლოები)" : "ENCYCLOPEDIA (BOOKS, COUNCILS, MONUMENTS, SYMBOLS)"}
              </div>
              {matchedEncyclopedia.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    close();
                    setSimpleMode(false);
                    setLens("atlas");
                    selectNode(item.nodeId);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[var(--text-primary)]">{item.title}</div>
                    <div className="truncate text-[11.5px] text-[var(--text-muted)]">{item.sub}</div>
                  </div>
                  <span className="font-mono-num shrink-0 rounded-[4px] border border-[var(--border-hairline)] px-1.5 py-0.5 text-[9.5px] text-[var(--accent-bright)]">
                    {item.tag}
                  </span>
                </button>
              ))}
            </>
          )}

          {matchedActions.length === 0 && matchedNodes.length === 0 && matchedEncyclopedia.length === 0 && (
            <div className="py-8 text-center text-[13px] text-[var(--text-muted)]">{ui.cmd.noResults}</div>
          )}
        </div>

        <div className="font-mono-num border-t border-[var(--border-hairline)] px-4 py-2.5 text-[10.5px] text-[var(--text-muted)]">
          {ui.cmd.hint}
        </div>
      </div>
    </div>
  );
}
