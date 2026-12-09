"use client";

import React from "react";
import { AtlasProvider, useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";
import type { LensId } from "@/domain/types";
import { Header } from "@/components/layout/Header";
import { WelcomeGuide } from "@/components/layout/WelcomeGuide";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { CompassModal } from "@/components/layout/CompassModal";
import { ChallengeModal } from "@/components/layout/ChallengeModal";
import { AskAtlasModal } from "@/components/layout/AskAtlasModal";
import { TrailBuilderModal } from "@/components/layout/TrailBuilderModal";
import { AtlasWorkspace } from "@/components/atlas/AtlasWorkspace";
import { InspectionDrawer } from "@/components/atlas/InspectionDrawer";
import { DebatesAndEssaysView } from "@/components/debates/DebatesAndEssaysView";
import { ReadingPrismView } from "@/components/reading/ReadingPrismView";
import { ArtifactsView } from "@/components/artifacts/ArtifactsView";
import { AcousticsStudio } from "@/components/studio/AcousticsStudio";
import { ReversePerspective } from "@/components/studio/ReversePerspective";
import { SymbolsFieldGuide } from "@/components/studio/SymbolsFieldGuide";

const MOBILE_LENSES: LensId[] = ["atlas", "debates", "reading", "artifacts", "studio"];

function LogosAtlasShell() {
  const { lang, lens, setLens } = useAtlas();
  const t = UI_STRINGS[lang];

  return (
    <div className="flex h-dvh w-screen flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Header />

      <main className="relative flex min-h-0 flex-1 overflow-hidden">
        {lens === "atlas" && <AtlasWorkspace />}
        {lens === "debates" && <DebatesAndEssaysView />}
        {lens === "reading" && <ReadingPrismView />}
        {lens === "artifacts" && <ArtifactsView />}
        {lens === "studio" && (
          <div className="h-full w-full flex-1 overflow-y-auto px-5 py-7 pb-24 md:px-10 md:py-9">
            <div className="mx-auto max-w-[1040px] space-y-6">
              <AcousticsStudio />
              <ReversePerspective />
              <SymbolsFieldGuide />
            </div>
          </div>
        )}

        {/* Flex-reflow Right Inspection Drawer (never overlaps canvas on desktop) */}
        <InspectionDrawer />
      </main>

      {/* Mobile Bottom Navigation Bar (<768px) */}
      <nav
        aria-label={lang === "ka" ? "მობილური ნავიგაცია" : "Mobile navigation"}
        className="fixed right-0 bottom-0 left-0 z-20 flex h-14 items-center justify-around gap-1 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 md:hidden"
      >
        {MOBILE_LENSES.map((id) => {
          const active = lens === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setLens(id)}
              className={[
                "flex-1 truncate rounded-lg px-1 py-2 text-center text-[10.5px] font-medium transition",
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

      {/* Overlays & Modals */}
      <WelcomeGuide />
      <CommandPalette />
      <CompassModal />
      <ChallengeModal />
      <AskAtlasModal />
      <TrailBuilderModal />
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
