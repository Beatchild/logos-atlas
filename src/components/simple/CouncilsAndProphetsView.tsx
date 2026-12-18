"use client";

import React, { useMemo, useState } from "react";
import {
  HISTORIC_COUNCILS_19,
  PROPHETS_AND_APOSTLES_32,
} from "@/data/knowledge/councils-and-prophets-corpus";
import { useAtlas } from "@/state/AtlasContext";

export function CouncilsAndProphetsView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [tab, setTab] = useState<"councils" | "prophets">("councils");
  const [councilScope, setCouncilScope] = useState<"all" | "ecumenical" | "georgian">("all");
  const [personGroup, setPersonGroup] = useState<"all" | "prophet" | "evangelist" | "apostle">("all");

  const visibleCouncils = useMemo(() => {
    if (councilScope === "all") return HISTORIC_COUNCILS_19;
    return HISTORIC_COUNCILS_19.filter((c) => c.scope === councilScope);
  }, [councilScope]);

  const visiblePeople = useMemo(() => {
    if (personGroup === "all") return PROPHETS_AND_APOSTLES_32;
    return PROPHETS_AND_APOSTLES_32.filter((p) => p.group === personGroup);
  }, [personGroup]);

  return (
    <section
      id="councils-and-prophets"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ისტორიული საყრდენები · 19 კრება · 32 წინასწარმეტყველი და მოციქული"
              : "Historical Pillars · 19 Historic Councils · 32 Prophets & Apostles"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "მსოფლიო და ქართული კრებები · წინასწარმეტყველნი და მოციქულნი"
              : "Ecumenical & Georgian Councils · Prophets & Apostles"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "7 მსოფლიო და 12 ქართული საეკლესიო კრების გადაწყვეტილებები, ასევე ბიბლიის 16 წინასწარმეტყველის, 4 მახარებლისა და 12 მოციქულის პასპორტები."
              : "Explore all 7 Ecumenical and 12 Georgian Synods alongside structured portraits of the 16 Prophets, 4 Evangelists, and 12 Apostles."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            data-active={tab === "councils" ? "true" : "false"}
            onClick={() => setTab("councils")}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "19 ისტორიული კრება" : "19 Historic Councils"}
          </button>
          <button
            type="button"
            data-active={tab === "prophets" ? "true" : "false"}
            onClick={() => setTab("prophets")}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "32 წინასწარმეტყველი და მოციქული" : "32 Prophets & Apostles"}
          </button>
        </div>
      </div>

      {/* TAB 1: 19 Councils */}
      {tab === "councils" && (
        <div className="mt-5">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "ყველა (19)", "All (19)"],
                ["ecumenical", "7 მსოფლიო კრება", "7 Ecumenical"],
                ["georgian", "12 ქართული კრება", "12 Georgian Synods"],
              ] as const
            ).map(([id, ka, en]) => (
              <button
                key={id}
                type="button"
                data-active={councilScope === id ? "true" : "false"}
                onClick={() => setCouncilScope(id)}
                className="btn-ed-chip"
              >
                {lang === "ka" ? ka : en}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
            {visibleCouncils.map((c) => (
              <article
                key={c.id}
                className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11.5px] font-medium text-[var(--accent)]">
                      {c.year} · {lang === "ka" ? c.placeKa : c.placeEn}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {c.scope === "ecumenical"
                        ? lang === "ka"
                          ? "მსოფლიო"
                          : "Ecumenical"
                        : lang === "ka"
                        ? "საქართველო"
                        : "Georgia"}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-medium text-[var(--text-primary)]">
                    {lang === "ka" ? c.titleKa : c.titleEn}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? c.decisionKa : c.decisionEn}
                  </p>
                  <p className="mt-2 border-l-2 border-[var(--accent-border)] pl-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {lang === "ka" ? c.georgianEchoKa : c.georgianEchoEn}
                  </p>
                </div>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(c.nodeId);
                    }}
                    className="btn-ed-ghost -ml-2 h-7 px-2 text-xs text-[var(--accent)]"
                  >
                    {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: 32 Prophets, Evangelists & Apostles */}
      {tab === "prophets" && (
        <div className="mt-5">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "ყველა (32)", "All (32)"],
                ["prophet", "16 წინასწარმეტყველი", "16 Prophets"],
                ["evangelist", "4 მახარებელი", "4 Evangelists"],
                ["apostle", "12 მოციქული", "12 Apostles"],
              ] as const
            ).map(([id, ka, en]) => (
              <button
                key={id}
                type="button"
                data-active={personGroup === id ? "true" : "false"}
                onClick={() => setPersonGroup(id)}
                className="btn-ed-chip"
              >
                {lang === "ka" ? ka : en}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
            {visiblePeople.map((p) => (
              <article
                key={p.id}
                className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] text-[var(--accent)]">
                      {p.era}
                    </span>
                    <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                      {p.signatureRef}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-[16.5px] font-medium text-[var(--text-primary)]">
                    {lang === "ka" ? p.nameKa : p.nameEn}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] italic text-[var(--text-muted)]">
                    {lang === "ka" ? p.meaningKa : p.meaningEn}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? p.messageKa : p.messageEn}
                  </p>
                </div>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(p.nodeId);
                    }}
                    className="btn-ed-ghost -ml-2 h-7 px-2 text-xs text-[var(--accent)]"
                  >
                    {lang === "ka" ? "ატლასში" : "Atlas"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
