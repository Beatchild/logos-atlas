"use client";

import React from "react";
import dynamic from "next/dynamic";
import { AtlasProvider, useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";
import type { LensId } from "@/domain/types";
import { Header } from "@/components/layout/Header";
import { WelcomeGuide } from "@/components/layout/WelcomeGuide";
import { AtlasWorkspace } from "@/components/atlas/AtlasWorkspace";
import { InspectionDrawer } from "@/components/atlas/InspectionDrawer";

function SpaceLoadingFallback() {
  return (
    <div className="flex h-full w-full flex-1 items-center justify-center bg-[var(--bg-canvas)] font-mono-num text-[11px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
      LOGOS ATLAS · …
    </div>
  );
}

const CommandPalette = dynamic(
  () => import("@/components/layout/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);
const CompassModal = dynamic(
  () => import("@/components/layout/CompassModal").then((m) => m.CompassModal),
  { ssr: false }
);
const ChallengeModal = dynamic(
  () => import("@/components/layout/ChallengeModal").then((m) => m.ChallengeModal),
  { ssr: false }
);
const AskAtlasModal = dynamic(
  () => import("@/components/layout/AskAtlasModal").then((m) => m.AskAtlasModal),
  { ssr: false }
);
const TrailBuilderModal = dynamic(
  () => import("@/components/layout/TrailBuilderModal").then((m) => m.TrailBuilderModal),
  { ssr: false }
);

const SimpleAtlasView = dynamic(
  () => import("@/components/simple/SimpleAtlasView").then((m) => m.SimpleAtlasView),
  { ssr: false, loading: () => <SpaceLoadingFallback /> }
);
const DebatesAndEssaysView = dynamic(
  () => import("@/components/debates/DebatesAndEssaysView").then((m) => m.DebatesAndEssaysView),
  { ssr: false, loading: () => <SpaceLoadingFallback /> }
);
const ReadingPrismView = dynamic(
  () => import("@/components/reading/ReadingPrismView").then((m) => m.ReadingPrismView),
  { ssr: false, loading: () => <SpaceLoadingFallback /> }
);
const ArtifactsView = dynamic(
  () => import("@/components/artifacts/ArtifactsView").then((m) => m.ArtifactsView),
  { ssr: false, loading: () => <SpaceLoadingFallback /> }
);
const AcousticsStudio = dynamic(
  () => import("@/components/studio/AcousticsStudio").then((m) => m.AcousticsStudio),
  { ssr: false, loading: () => <SpaceLoadingFallback /> }
);
const ReversePerspective = dynamic(
  () => import("@/components/studio/ReversePerspective").then((m) => m.ReversePerspective),
  { ssr: false }
);
const SymbolsFieldGuide = dynamic(
  () => import("@/components/studio/SymbolsFieldGuide").then((m) => m.SymbolsFieldGuide),
  { ssr: false }
);

const MOBILE_LENSES: LensId[] = ["atlas", "debates", "reading", "artifacts", "studio"];

function LogosAtlasShell() {
  const { lang, simpleMode, lens, setLens, cmdOpen, compassOpen, challengeOpen, askOpen, trailOpen } = useAtlas();
  const t = UI_STRINGS[lang];

  return (
    <div className="flex h-dvh w-screen flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Header />

      <main className="relative flex min-h-0 flex-1 overflow-hidden">
        {simpleMode ? (
          <SimpleAtlasView />
        ) : (
          <>
            {lens === "atlas" && <AtlasWorkspace />}
            {(lens === "debates" || lens === "reading") && (
              <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                <div className="flex shrink-0 items-center gap-6 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-2.5 md:px-10">
                  <button
                    type="button"
                    onClick={() => setLens("debates")}
                    className={`cursor-pointer border-b-[1.5px] pb-0.5 text-[12.5px] transition ${
                      lens === "debates"
                        ? "border-[var(--accent)] font-semibold text-[var(--text-primary)]"
                        : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {lang === "ka" ? "იდეები, დებატები და ისტორია" : "Ideas, Debates & History"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLens("reading")}
                    className={`cursor-pointer border-b-[1.5px] pb-0.5 text-[12.5px] transition ${
                      lens === "reading"
                        ? "border-[var(--accent)] font-semibold text-[var(--text-primary)]"
                        : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {lang === "ka" ? "ტექსტის პრიზმა და თარგმანები" : "Reading Prism & Translations"}
                  </button>
                </div>
                {lens === "debates" ? <DebatesAndEssaysView /> : <ReadingPrismView />}
              </div>
            )}
            {(lens === "artifacts" || lens === "studio") && (
              <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                <div className="flex shrink-0 items-center gap-6 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-2.5 md:px-10">
                  <button
                    type="button"
                    onClick={() => setLens("artifacts")}
                    className={`cursor-pointer border-b-[1.5px] pb-0.5 text-[12.5px] transition ${
                      lens === "artifacts"
                        ? "border-[var(--accent)] font-semibold text-[var(--text-primary)]"
                        : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {lang === "ka" ? "არტეფაქტები, პალიმფსესტები და რუკა" : "Artifacts, Palimpsests & Map"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLens("studio")}
                    className={`cursor-pointer border-b-[1.5px] pb-0.5 text-[12.5px] transition ${
                      lens === "studio"
                        ? "border-[var(--accent)] font-semibold text-[var(--text-primary)]"
                        : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {lang === "ka" ? "აკუსტიკა, ხატი და სიმბოლოები" : "Acoustics, Icons & Symbols"}
                  </button>
                </div>
                {lens === "artifacts" ? (
                  <ArtifactsView />
                ) : (
                  <div className="h-full w-full flex-1 overflow-y-auto px-5 py-7 pb-24 md:px-10 md:py-9">
                    <div className="mx-auto max-w-[1040px] space-y-6">
                      <AcousticsStudio />
                      <ReversePerspective />
                      <SymbolsFieldGuide />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Flex-reflow Right Inspection Drawer (never overlaps canvas on desktop) */}
            <InspectionDrawer />
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (<768px) with iOS safe-area support (hidden in Simple Mode) */}
      {!simpleMode && (
      <nav
        aria-label={lang === "ka" ? "მობილური ნავიგაცია" : "Mobile navigation"}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        className="fixed right-0 bottom-0 left-0 z-20 flex min-h-14 items-center justify-around gap-1 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-1 md:hidden"
      >
        {MOBILE_LENSES.map((id) => {
          const active = lens === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setLens(id)}
              className={[
                "flex-1 truncate rounded-[6px] px-1 py-2 text-center text-[10.5px] font-medium transition",
                active
                  ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "text-[var(--text-secondary)]",
              ].join(" ")}
            >
              {t.lenses[id]}
            </button>
          );
        })}
      </nav>
      )}

      {/* Overlays & Conditionally Loaded Modals */}
      <WelcomeGuide />
      {cmdOpen && <CommandPalette />}
      {compassOpen && <CompassModal />}
      {challengeOpen && <ChallengeModal />}
      {askOpen && <AskAtlasModal />}
      {trailOpen && <TrailBuilderModal />}
    </div>
  );
}

export default function HomePage() {
  return (
    <AtlasProvider>
      <LogosAtlasShell />
    </AtlasProvider>
  );
}
