"use client";

import React, { useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { MUSIC_NOTATION_STAGES } from "@/data/knowledge/optics-notation-silence";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. Reverse Perspective Interactive Optical Demo (#44)
 *    Mounted inside ArtifactsView ("ტაძარი და ლიტურგია").
 */
export function ReversePerspectiveDemo() {
  const { lang } = useAtlas();
  // 0 = Renaissance Linear Perspective, 100 = Byzantine/Georgian Reverse Perspective
  const [ratio, setRatio] = useState(100);

  // Interpolate the top-edge width of the Gospel/Table trapezoid
  // Linear: far edge narrower (w=90), near edge wider (w=180)
  // Reverse: far edge wider (w=200), near edge narrower (w=110) — opens outward toward viewer!
  const t = ratio / 100;
  const farHalf = 45 + t * 55; // 45 -> 100
  const nearHalf = 95 - t * 40; // 95 -> 55
  const cx = 180;
  const topY = 58;
  const botY = 148;

  const isReverse = ratio >= 50;

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ოპტიკური დემო · რენესანსი ↔ ბიზანტიურ-ქართული ხატი" : "OPTICAL DEMO · LINEAR ↔ REVERSE PERSPECTIVE"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "რატომ არის ხატზე „შებრუნებული პერსპექტივა“?" : "Why Do Icons Use Reverse Perspective?"}
          </h2>
        </div>

        <div className="inline-flex gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          <button
            type="button"
            onClick={() => setRatio(0)}
            className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
              !isReverse
                ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {lang === "ka" ? "რენესანსის წრფივი" : "Linear (Renaissance)"}
          </button>
          <button
            type="button"
            onClick={() => setRatio(100)}
            className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
              isReverse
                ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {lang === "ka" ? "შებრუნებული (ხატი)" : "Reverse (Icon)"}
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.52fr_0.48fr]">
        <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
          <svg viewBox="0 0 360 215" className="h-[205px] w-full">
            {/* Projection guide rays */}
            <line
              x1={cx - farHalf}
              y1={topY}
              x2={cx - nearHalf}
              y2={botY}
              stroke="var(--accent)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
            />
            <line
              x1={cx + farHalf}
              y1={topY}
              x2={cx + nearHalf}
              y2={botY}
              stroke="var(--accent)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
            />

            {/* Vanishing point indicator */}
            {!isReverse ? (
              <g>
                <circle cx={cx} cy={22} r="4.5" fill="var(--accent)" />
                <text x={cx} y={13} textAnchor="middle" fill="var(--accent-bright)" fontSize="9.5" fontFamily="monospace">
                  {lang === "ka" ? "თავშეყრის წერტილი სურათის სიღრმეში" : "Vanishing point behind canvas"}
                </text>
              </g>
            ) : (
              <g>
                <circle cx={cx} cy={190} r="5" fill="var(--accent)" />
                <text x={cx} y={208} textAnchor="middle" fill="var(--accent-bright)" fontSize="9.5" fontFamily="monospace">
                  {lang === "ka" ? "თავშეყრის წერტილი მაყურებელში (შენში!)" : "Vanishing point inside the viewer (YOU!)"}
                </text>
              </g>
            )}

            {/* Table / Gospel Book top surface */}
            <polygon
              points={`${cx - farHalf},${topY} ${cx + farHalf},${topY} ${cx + nearHalf},${botY} ${cx - nearHalf},${botY}`}
              fill="var(--bg-surface)"
              stroke="var(--text-primary)"
              strokeWidth="1.6"
            />
            {/* Front thickness edge */}
            <rect
              x={cx - nearHalf}
              y={botY}
              width={nearHalf * 2}
              height={14}
              fill="var(--bg-elevated)"
              stroke="var(--text-primary)"
              strokeWidth="1.3"
            />
            <text
              x={cx}
              y={(topY + botY) / 2 + 4}
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="12"
              fontFamily="Georgia, serif"
            >
              {lang === "ka" ? "სახარება / ტრაპეზი" : "Gospel / Table"}
            </text>
          </svg>

          <div className="mt-2 flex items-center gap-3">
            <span className="font-mono-num text-[10px] text-[var(--text-muted)]">
              {lang === "ka" ? "წრფივი" : "Linear"}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={ratio}
              onChange={(e) => setRatio(Number(e.target.value))}
              aria-label="Perspective slider"
              className="flex-1 accent-[var(--accent)]"
            />
            <span className="font-mono-num text-[10px] text-[var(--accent-bright)]">
              {lang === "ka" ? "შებრუნებული" : "Reverse"}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-3">
          <p className="text-[13.5px] leading-[1.68] text-[var(--text-primary)]">
            {isReverse
              ? lang === "ka"
                ? "ბიზანტიურ და ქართულ ხატწერაში ხაზები სიღრმეში კი არ ვიწროვდება, არამედ მაყურებლისკენ იშლება — ეს არ არის „ხატვის უცოდინრობა“, არამედ შეგნებული სულიერი გეომეტრია."
                : "In Byzantine and Georgian iconography, lines open outward toward the viewer — never a 'drawing mistake,' but an intentional spiritual geometry."
              : lang === "ka"
                ? "რენესანსის წრფივ პერსპექტივაში მაყურებელი გარე დამკვირვებელია, რომელიც სურათში როგორც ფანჯარაში იყურება და წერტილი სიღრმეში იკარგება."
                : "In Renaissance linear perspective, the viewer stands outside looking in through a window toward a distant vanishing point."}
          </p>
          <p className="border-l-2 border-[var(--accent)] pl-3 text-[13px] leading-[1.64] text-[var(--text-secondary)]">
            {isReverse
              ? lang === "ka"
                ? "შებრუნებულ პერსპექტივაში თავშეყრის წერტილი შენს გულშია: შენ კი არ „აკვირდები“ ხატს ობიექტად, არამედ ხატი თავად გამოდის შენთან შესახვედრად."
                : "With reverse perspective, the vanishing point lies inside you: you do not merely examine an object — the icon steps forward to meet you."
              : lang === "ka"
                ? "გადაწიე სლაიდერი მარჯვნივ, რომ დაინახო, როგორ იშლება გეომეტრია მაყურებლისკენ რუბლიოვის „სამებასა“ და ქართულ ფრესკებში."
                : "Slide right to see how geometry opens outward in Rublev's Trinity and Georgian frescoes."}
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * 2. Evolution of Sacred Music Notation (#50)
 *    Mounted inside AcousticsStudio.
 */
export function MusicNotationEvolution() {
  const { lang } = useAtlas();

  return (
    <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
      <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
        {lang === "ka" ? "მუსიკალური ნოტაციის ევოლუცია · X – XXI საუკუნეები" : "EVOLUTION OF SACRED MUSIC NOTATION · 10TH–21ST C."}
      </div>
      <h3 className="font-display mt-1 text-[21px] font-semibold text-[var(--text-primary)]">
        {lang === "ka" ? "ქართული ნევმებიდან თანამედროვე პარტიტურამდე" : "From Old Georgian Neumes to Modern Polyphonic Scores"}
      </h3>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {MUSIC_NOTATION_STAGES.map((st, idx) => {
          const loc = st[lang];
          return (
            <article key={st.id} className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                <span className="font-semibold text-[var(--accent-bright)]">0{idx + 1} · {st.century}</span>
                <span className="text-[var(--text-muted)]">{loc.origin}</span>
              </div>
              <h4 className="font-display mt-1 text-[17px] font-semibold text-[var(--text-primary)]">
                {loc.name}
              </h4>
              <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">{loc.howItWorks}</p>
              <p className="mt-1.5 border-l border-[var(--accent)] pl-2.5 text-[12px] text-[var(--text-secondary)]">
                {loc.significance}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 3. Draw Your Own Connection Lab & 6-Step Shortest Path Challenge (#88 + #81)
 *    Mounted inside DebatesAndEssaysView ("დებატები და დოსიეები").
 */
export function DrawYourConnectionLab() {
  const { lang, setLens, selectNode } = useAtlas();
  const [fromId, setFromId] = useState("ecclesiastes");
  const [toId, setToId] = useState("pascal");
  const [userThesis, setUserThesis] = useState("");
  const [revealed, setRevealed] = useState(false);

  const presets = [
    { from: "ecclesiastes", to: "pascal", ka: "ეკლესიასტე → პასკალი", en: "Ecclesiastes → Pascal" },
    { from: "gen-1", to: "lemaitre", ka: "დაბადება 1 → ლემეტრი", en: "Genesis 1 → Lemaître" },
    { from: "plato", to: "rustaveli", ka: "პლატონი → რუსთაველი", en: "Plato → Rustaveli" },
    { from: "evagrius", to: "simone-weil", ka: "ევაგრე → სიმონა ვეილი", en: "Evagrius → Simone Weil" },
  ];

  // Real BFS Shortest Path over KNOWLEDGE_GRAPH.edges
  const shortestChain = useMemo(() => {
    if (fromId === toId) return [fromId];
    const adj = new Map<string, string[]>();
    for (const e of KNOWLEDGE_GRAPH.edges) {
      if (!adj.has(e.source)) adj.set(e.source, []);
      if (!adj.has(e.target)) adj.set(e.target, []);
      adj.get(e.source)!.push(e.target);
      adj.get(e.target)!.push(e.source);
    }
    const queue: string[][] = [[fromId]];
    const visited = new Set<string>([fromId]);
    while (queue.length > 0) {
      const path = queue.shift()!;
      const curr = path[path.length - 1];
      for (const next of adj.get(curr) ?? []) {
        if (next === toId) return [...path, next];
        if (!visited.has(next)) {
          visited.add(next);
          queue.push([...path, next]);
        }
      }
    }
    return null;
  }, [fromId, toId]);

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "ინტერაქტიული სავარჯიშო · დახაზე შენი კავშირი (6 ნაბიჯის გამოწვევა)" : "INTERACTIVE LAB · DRAW YOUR CONNECTION (6-STEP CHALLENGE)"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "როგორ უკავშირდება ორი შორეული ეპოქა?" : "Connect Any Two Distant Thinkers — Then Compare With the Graph"}
        </h2>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {presets.map((p) => (
          <button
            key={`${p.from}-${p.to}`}
            type="button"
            onClick={() => {
              setFromId(p.from);
              setToId(p.to);
              setRevealed(false);
            }}
            className="cursor-pointer rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-num text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
          >
            {p[lang]}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <select
          value={fromId}
          onChange={(e) => {
            setFromId(e.target.value);
            setRevealed(false);
          }}
          className="h-[34px] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12.5px] text-[var(--text-primary)]"
        >
          {KNOWLEDGE_GRAPH.nodes.map((n) => (
            <option key={n.id} value={n.id}>
              {n[lang].shortName} ({n.year})
            </option>
          ))}
        </select>

        <select
          value={toId}
          onChange={(e) => {
            setToId(e.target.value);
            setRevealed(false);
          }}
          className="h-[34px] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12.5px] text-[var(--text-primary)]"
        >
          {KNOWLEDGE_GRAPH.nodes.map((n) => (
            <option key={n.id} value={n.id}>
              {n[lang].shortName} ({n.year})
            </option>
          ))}
        </select>
      </div>

      <textarea
        rows={2}
        value={userThesis}
        onChange={(e) => setUserThesis(e.target.value)}
        placeholder={
          lang === "ka"
            ? "შენი აზრით, რა საერთო იდეა აკავშირებს ამ ორ კვანძს? (სურვილისამებრ ჩაწერე 1 წინადადება)"
            : "In one sentence, how do you think these two ideas connect? (optional)"
        }
        className="mt-3 w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
      />

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="cursor-pointer rounded-[6px] bg-[var(--chrome-active-bg)] px-4 py-1.5 font-mono-num text-[11.5px] font-medium text-[var(--chrome-active-ink)] hover:opacity-90"
        >
          {lang === "ka" ? "შეადარე ატლასის უმოკლეს ჯაჭვს →" : "Reveal Atlas Shortest Path →"}
        </button>
      </div>

      {revealed && (
        <div className="mt-4 rounded-[6px] border border-[var(--accent)] bg-[var(--bg-canvas)] p-4">
          {userThesis.trim() && (
            <p className="mb-3 border-b border-[var(--border-hairline)] pb-2.5 text-[13px] text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">
                {lang === "ka" ? "შენი ჰიპოთეზა: " : "Your Hypothesis: "}
              </strong>
              {userThesis}
            </p>
          )}
          <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)] uppercase">
            {shortestChain
              ? lang === "ka"
                ? `ატლასის უმოკლესი ისტორიული ჯაჭვი · ${shortestChain.length - 1} ნაბიჯი`
                : `ATLAS SHORTEST HISTORICAL CHAIN · ${shortestChain.length - 1} STEPS`
              : lang === "ka"
                ? "პირდაპირი გრაფის ბმული არ მოიძებნა"
                : "No direct graph chain found"}
          </div>
          {shortestChain && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {shortestChain.map((nid, idx) => {
                const n = NODE_BY_ID[nid];
                if (!n) return null;
                return (
                  <React.Fragment key={nid}>
                    <button
                      type="button"
                      onClick={() => jump(nid)}
                      className="cursor-pointer rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
                    >
                      {n[lang].shortName} <span className="font-mono-num text-[10px] text-[var(--text-muted)]">({n.year})</span>
                    </button>
                    {idx < shortestChain.length - 1 && (
                      <span className="font-mono-num text-[var(--accent-bright)]">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
