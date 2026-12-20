"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { ScrollProgressHairline } from "@/components/ui/EditorialMotion";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import { UI_STRINGS } from "@/data/ui-strings";
import { useAtlas } from "@/state/AtlasContext";
import { ChurchRiverTree } from "./ChurchRiverTree";
import { DesertPsychologyBridge } from "./DesertPsychologyBridge";
import { CosmologyEvolution } from "./CosmologyEvolution";
import { DeepDossiersIndex } from "./DeepDossiersIndex";
import { ScrollytellingView } from "./ScrollytellingView";
import { CultureEchoesSection, EmotionsPsychologySection } from "@/components/simple/LivingCultureSection";
import { EcumenicalCouncilsSection } from "@/components/simple/GrandChristianExpansion";
import { SyncChronicleSection } from "@/components/simple/MonumentalExpansionViews";
import { AiEthicsGeorgianLitCompassSection } from "@/components/simple/ScriptureEthicsViews";
import { ProphetsAndAutocephalySection } from "@/components/simple/GeorgiaArtClassroomViews";
import { DeskLibraryGraphSection, LightExhibitionSection } from "@/components/simple/ExhibitionAndLibraryViews";
import { CouncilSimulatorSection } from "@/components/simple/CouncilSimulatorAndRestorer";
import { DrawYourConnectionLab } from "@/components/simple/OpticsNotationConnectionLab";
import { ChurchAndPowerSection } from "@/components/simple/BridgePowerTreasuryViews";
import { CivilizationPillarsSection } from "@/components/simple/CivilizationVineCanonViews";
import { VirtuesHealingMapSection } from "@/components/simple/CovenantsVirtuesPilgrimageViews";
import { TenMythsVsRealitySection } from "@/components/simple/MythsColorsParablesViews";
import { FaithAndSciencePioneersSection } from "@/components/simple/HolyLandHoursScienceViews";
import { LifeEthicsGuideSection } from "@/components/simple/EthicsInstitutionsKidsViews";
import {
  NodeSideBySideComparator,
  ThinkerDuelSimulator,
} from "./ThinkerDuelAndComparator";
import { ThinkersDirectory1000 } from "./ThinkersDirectory1000";
const ConceptDnaGraphStudio = dynamic(
  () => import("./ConceptDnaGraphStudio").then((m) => m.ConceptDnaGraphStudio),
  { ssr: false }
);
const EraComparatorAndPlaylistsView = dynamic(
  () => import("./EraComparatorAndPlaylistsView").then((m) => m.EraComparatorAndPlaylistsView),
  { ssr: false }
);
const EcumenicalCouncilsAtlas = dynamic(
  () => import("./EcumenicalCouncilsAtlas").then((m) => m.EcumenicalCouncilsAtlas),
  { ssr: false }
);

type SubTab = "debates" | "stories" | "concepts" | "essays";

export function DebatesAndEssaysView() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();
  const t = UI_STRINGS[lang];
  const [subTab, setSubTab] = useState<SubTab>("debates");
  const [openEssayId, setOpenEssayId] = useState<string>(KNOWLEDGE_GRAPH.essays[0]?.id ?? "");

  const jumpToNode = (nodeId: string) => {
    setLens("atlas");
    selectNode(nodeId);
  };

  const scrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={scrollRef}
      className="h-full w-full flex-1 overflow-y-auto px-5 pb-24 md:px-10"
    >
      <ScrollProgressHairline containerRef={scrollRef} />
      <div className="mx-auto max-w-[1060px] pt-6 md:pt-7">
        {/* Clean Single-Row Editorial Header + 4 Grouped Tabs (down from 8 tabs) */}
        <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-end">
          <h1 className="font-display text-[28px] leading-[1.1] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[32px]">
            {t.lenses.debates}
          </h1>

          <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            {(
              [
                ["debates", lang === "ka" ? "დებატები და დოსიეები" : "Debates & Dossiers"],
                ["stories", lang === "ka" ? "ისტორია და თხრობა" : "History & Stories"],
                ["concepts", lang === "ka" ? "ცნებები და ფსიქოლოგია" : "Concepts & Psych"],
                ["essays", lang === "ka" ? "ესეები" : "Essays"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSubTab(key)}
                className={`cursor-pointer whitespace-nowrap rounded-[5px] px-3 py-1.5 text-[12px] transition ${
                  subTab === key
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(20,19,17,0.08)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Storytelling, Cinema & Literature Echoes, 7 Ecumenical Councils + 2,000-Year River */}
        {subTab === "stories" && (
          <div className="space-y-8">
            <ScrollytellingView />
            <EcumenicalCouncilsSection />
            <CouncilSimulatorSection />
            <SyncChronicleSection />
            <ProphetsAndAutocephalySection />
            <ChurchAndPowerSection />
            <CultureEchoesSection />
            <ChurchRiverTree />
          </div>
        )}

        {/* 13 Great Historical & Contemporary Debates + Deep Connection Dossiers */}
        {subTab === "debates" && (
          <div className="space-y-8">
          <ConceptDnaGraphStudio />
          <EraComparatorAndPlaylistsView />
          <EcumenicalCouncilsAtlas />
          <div className="space-y-5">
            {KNOWLEDGE_GRAPH.debates.map((d) => {
              const loc = d[lang];
              return (
                <article
                  key={d.id}
                  className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--border-hover)] md:p-6"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                        {d.year}
                      </span>
                      <h2 className="font-display mt-0.5 text-[23px] font-semibold text-[var(--text-primary)]">
                        {loc.title}
                      </h2>
                      <p className="text-[12.5px] text-[var(--text-secondary)]">{loc.subtitle}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {d.participants.map((pid) => {
                        const node = NODE_BY_ID[pid];
                        if (!node) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => jumpToNode(pid)}
                            className="btn-outline h-[28px] gap-1.5 bg-[var(--bg-canvas)] px-2.5 text-[11.5px]"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-[1px]"
                              style={{ background: eraColors[node.era] }}
                            />
                            {node[lang].shortName} →
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {[
                      { side: loc.sideA, colorClass: "text-[var(--era-patristic)]", pid: d.participants[0] },
                      { side: loc.sideB, colorClass: "text-[var(--era-nt)]", pid: d.participants[1] },
                    ].map(({ side, colorClass, pid }, sIdx) => {
                      const art = pid ? NODE_ARTWORKS[pid] : null;
                      return (
                        <div
                          key={sIdx}
                          className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
                        >
                          <div className="flex items-center gap-3">
                            {art && (
                              <img
                                src={art.src}
                                alt={side.name}
                                style={{ objectPosition: art.objectPosition ?? "center 20%" }}
                                className="h-11 w-11 shrink-0 rounded-[6px] border border-[var(--border-hairline)] object-cover"
                              />
                            )}
                            <div className={`font-mono-num text-[10.5px] tracking-[0.06em] uppercase ${colorClass}`}>
                              {side.name}
                            </div>
                          </div>
                          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                            {side.thesis}
                          </p>
                          <div className="mt-2 font-mono-num text-[11px] text-[var(--text-muted)]">
                            {side.root}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3.5 border-t border-[var(--border-hairline)] pt-3 text-[12.5px] text-[var(--text-secondary)]">
                    <strong className="font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? "მემკვიდრეობა:" : "Legacy:"}
                    </strong>{" "}
                    {loc.legacy}
                  </div>
                </article>
              );
            })}
          </div>
          <TenMythsVsRealitySection />
          <DrawYourConnectionLab />
          <DeskLibraryGraphSection />
          <DeepDossiersIndex />
          </div>
        )}

        {/* Concepts, Desert Psychology & Cosmology */}
        {subTab === "concepts" && (
          <div className="space-y-8">
          <div className="grid gap-5 md:grid-cols-2">
            {KNOWLEDGE_GRAPH.concepts.map((c) => {
              const loc = c[lang];
              return (
                <article
                  key={c.id}
                  className="flex flex-col rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
                >
                  <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                    <h2 className="font-display text-[24px] font-semibold text-[var(--text-primary)]">
                      {loc.title}
                    </h2>
                    <span className="font-serif-ed text-[13px] text-[var(--accent-bright)]">
                      {c.term}
                    </span>
                  </div>

                  <ol className="relative ml-2 space-y-3 border-l border-[var(--border-hairline)] pl-4">
                    {loc.stages.map((st, idx) => (
                      <li key={idx} className="relative">
                        <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-[var(--accent)]" />
                        <div className="font-mono-num text-[10.5px] text-[var(--text-muted)] uppercase">
                          {st.era}
                        </div>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--text-primary)]">
                          {st.text}
                        </p>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {c.relatedNodes.map((nid) => {
                      const node = NODE_BY_ID[nid];
                      if (!node) return null;
                      return (
                        <button
                          key={nid}
                          type="button"
                          onClick={() => jumpToNode(nid)}
                          className="btn-outline h-[26px] gap-1.5 bg-[var(--bg-canvas)] px-2.5 text-[11px]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-[1px]"
                            style={{ background: eraColors[node.era] }}
                          />
                          {node[lang].shortName} →
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
          <EmotionsPsychologySection />
          <AiEthicsGeorgianLitCompassSection />
          <CivilizationPillarsSection />
          <VirtuesHealingMapSection />
          <DesertPsychologyBridge />
          <CosmologyEvolution />
          <FaithAndSciencePioneersSection />
          <LifeEthicsGuideSection />
          <ThinkerDuelSimulator />
          <NodeSideBySideComparator />
          <ThinkersDirectory1000 />
          </div>
        )}

        {/* 3 Visual Essays + 2026 Annual Curated Digital Exhibition */}
        {subTab === "essays" && (
          <div className="space-y-8">
            <LightExhibitionSection />
          <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
            <div className="space-y-2.5">
              {KNOWLEDGE_GRAPH.essays.map((essay) => {
                const active = essay.id === openEssayId;
                return (
                  <button
                    key={essay.id}
                    type="button"
                    onClick={() => setOpenEssayId(essay.id)}
                    className={[
                      "w-full rounded-xl border p-4 text-left transition",
                      active
                        ? "border-[var(--accent-border)] bg-[var(--bg-elevated)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between font-mono-num text-[10.5px] text-[var(--text-muted)]">
                      <span style={{ color: eraColors[essay.era] }}>{t.eras[essay.era]}</span>
                      <span>{essay.readTime}</span>
                    </div>
                    <div className="font-display mt-1 text-[19px] leading-snug font-semibold text-[var(--text-primary)]">
                      {essay[lang].title}
                    </div>
                    <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
                      {essay[lang].subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {(() => {
              const essay =
                KNOWLEDGE_GRAPH.essays.find((e) => e.id === openEssayId) ??
                KNOWLEDGE_GRAPH.essays[0];
              if (!essay) return null;
              const essayArt =
                essay[lang].sections
                  .map((s) => (s.focusNodeId ? NODE_ARTWORKS[s.focusNodeId] : null))
                  .find(Boolean) ?? null;
              return (
                <article className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 md:p-8">
                  {essayArt && (
                    <figure className="mb-5">
                      <div className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                        <img
                          src={essayArt.src}
                          alt={lang === "ka" ? essayArt.titleKa : essayArt.titleEn}
                          style={{ objectPosition: essayArt.objectPosition ?? "center 24%" }}
                          className="aspect-[16/8] w-full object-cover"
                        />
                      </div>
                      <figcaption className="mt-1.5 flex items-baseline justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                        <span>{lang === "ka" ? essayArt.titleKa : essayArt.titleEn}</span>
                        <span className="shrink-0 font-mono-num text-[10px]">
                          {lang === "ka" ? essayArt.creditKa : essayArt.creditEn}
                        </span>
                      </figcaption>
                    </figure>
                  )}
                  <div className="mb-2 flex items-center gap-2 font-mono-num text-[11px]">
                    <span style={{ color: eraColors[essay.era] }}>{t.eras[essay.era]}</span>
                    <span className="text-[var(--text-muted)]">· {essay.readTime}</span>
                  </div>
                  <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[var(--text-primary)]">
                    {essay[lang].title}
                  </h2>
                  <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
                    {essay[lang].subtitle}
                  </p>

                  <div className="mt-6 space-y-6">
                    {essay[lang].sections.map((sec, idx) => {
                      const focusNode = sec.focusNodeId ? NODE_BY_ID[sec.focusNodeId] : null;
                      return (
                        <section
                          key={idx}
                          className="border-t border-[var(--border-hairline)] pt-5"
                        >
                          <h3 className="font-display text-[21px] font-semibold text-[var(--text-primary)]">
                            {sec.heading}
                          </h3>
                          <p className="font-serif-ed mt-2 text-[15.5px] leading-[1.75] text-[var(--text-primary)]">
                            {sec.body}
                          </p>
                          {focusNode && (
                            <button
                              type="button"
                              onClick={() => jumpToNode(focusNode.id)}
                              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[12px] font-medium text-[var(--accent-bright)] transition hover:opacity-90"
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ background: eraColors[focusNode.era] }}
                              />
                              {lang === "ka" ? "ნახე ატლასზე:" : "Inspect on Atlas:"}{" "}
                              {focusNode[lang].name} →
                            </button>
                          )}
                        </section>
                      );
                    })}
                  </div>
                </article>
              );
            })()}
          </div>
          </div>
        )}
      </div>
    </div>
  );
}
