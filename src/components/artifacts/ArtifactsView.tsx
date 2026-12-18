"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useAtlas } from "@/state/AtlasContext";
import { ScrollProgressHairline } from "@/components/ui/EditorialMotion";
import {
  AnimatedChurchCrossSection,
  AnimatedManuscriptCorridorSvg,
} from "./AnimatedSacredVisuals";
import { AnimatedWorldGeoAtlas } from "./AnimatedWorldGeoAtlas";
import { HistoricalJourneysMapView } from "./HistoricalJourneysMapView";
const GeorgiaPilgrimagePlannerView = dynamic(
  () => import("./GeorgiaPilgrimagePlannerView").then((m) => m.GeorgiaPilgrimagePlannerView),
  { ssr: false }
);
const MuseumExhibitionsView = dynamic(
  () => import("./MuseumExhibitionsView").then((m) => m.MuseumExhibitionsView),
  { ssr: false }
);
import { GeorgianScriptConverterLab } from "./GeorgianScriptConverterLab";
import { OpenKnowledgeDataPortal } from "./OpenKnowledgeDataPortal";
import { MuseumPlateHotspotInspector } from "./MuseumPlateHotspotInspector";
import { GeoTimeMap } from "./GeoTimeMap";
import { PalimpsestLab } from "./PalimpsestLab";
import { CathedralXRay } from "./CathedralXRay";
import { LiturgicalWheel } from "./LiturgicalWheel";
import { AlphabetsLab } from "./AlphabetsLab";
import { PreservedInGeorgian } from "./PreservedInGeorgian";
import { ArchaeologyAndFresco } from "./ArchaeologyAndFresco";
import { ForgottenWorldsAndMonastery } from "./ForgottenWorldsAndMonastery";
import { ManuscriptRoutesLab } from "./ManuscriptRoutesLab";
import { ArchivalPlateZoom } from "./ArchivalPlateZoom";
import { AssyrianFathersSection } from "@/components/simple/GrandChristianExpansion";
import { GeorgianMonumentsSection } from "@/components/simple/MonumentalExpansionViews";
import { OpenDataAndEmbedPanel, SacredSymbolsFieldGuideSection } from "@/components/simple/LivingReferenceViews";
import {
  DiscoveryMapAndQrPosterSection,
  GeorgianGospelsMarginaliaSection,
  MasterpieceXRaySection,
  SacredGeoMapSection,
} from "@/components/simple/GeorgiaArtClassroomViews";
import {
  GlobalWorldsAndDialogueSection,
  ManuscriptRestorerSection,
} from "@/components/simple/CouncilSimulatorAndRestorer";
import {
  GlobalMultilingualBridgeSection,
  IiifManuscriptShowcase,
} from "@/components/simple/IIIFAndMultilingualSection";
import { ReversePerspectiveDemo } from "@/components/simple/OpticsNotationConnectionLab";
import { VineAndEcologySection } from "@/components/simple/CivilizationVineCanonViews";
import { PilgrimageRoutesSection } from "@/components/simple/CovenantsVirtuesPilgrimageViews";
import {
  GeorgianScriptsLabSection,
  IconographyDecoderSection,
} from "@/components/simple/PsalterIconographyScriptsViews";
import { GeorgiansInHolyLandSection } from "@/components/simple/HolyLandHoursScienceViews";
import {
  GeorgianStatecraftSection,
  SacredArchitectureStylesSection,
} from "@/components/simple/GenresArchitectureStatecraftViews";
import {
  GeorgianSpiritualPoetrySection,
  GeorgianTenRegionsSection,
} from "@/components/simple/GeorgiaRegionsNumbersPoetryViews";
import { ChristianInstitutionsSection } from "@/components/simple/EthicsInstitutionsKidsViews";

type ArtifactGroup = "map" | "manuscripts" | "cathedral" | "archaeology";

export function ArtifactsView() {
  const { lang } = useAtlas();
  const [group, setGroup] = useState<ArtifactGroup>("map");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const groups: Array<{ id: ArtifactGroup; ka: string; en: string }> = [
    { id: "map", ka: "გეორუკა და გზები", en: "Geo-Map & Routes" },
    { id: "manuscripts", ka: "ხელნაწერები და ქართული", en: "Manuscripts & Georgia" },
    { id: "cathedral", ka: "ტაძარი და ლიტურგია", en: "Cathedral & Liturgy" },
    { id: "archaeology", ka: "არქეოლოგია და სამყაროები", en: "Archaeology & Worlds" },
  ];

  return (
    <div
      ref={scrollRef}
      className="h-full w-full flex-1 overflow-y-auto px-5 pb-24 md:px-10"
    >
      <ScrollProgressHairline containerRef={scrollRef} />
      <div className="mx-auto max-w-[1060px] space-y-6 pt-6 md:pt-7">
        {/* Clean Single-Row Group Switcher (4 groups instead of 11 tabs) */}
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-end">
          <h1 className="font-display text-[28px] leading-[1.1] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[32px]">
            {lang === "ka" ? "არტეფაქტები და გეო-დროის რუკა" : "Artifacts & Geo-Chronological Atlas"}
          </h1>

          <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
            {groups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroup(g.id)}
                className={`cursor-pointer whitespace-nowrap rounded-[5px] px-3 py-1.5 text-[12px] transition ${
                  group === g.id
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(20,19,17,0.08)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {g[lang]}
              </button>
            ))}
          </div>
        </div>

        {group === "map" && (
          <div className="space-y-6">
            <MuseumExhibitionsView />
            <GeorgiaPilgrimagePlannerView />
            <HistoricalJourneysMapView />
            <AnimatedWorldGeoAtlas />
            <GeoTimeMap />
            <SacredGeoMapSection />
            <PilgrimageRoutesSection />
            <AnimatedManuscriptCorridorSvg />
            <GeorgiansInHolyLandSection />
            <GeorgianTenRegionsSection />
            <ManuscriptRoutesLab />
          </div>
        )}

        {group === "manuscripts" && (
          <div className="space-y-6">
            <GeorgianScriptConverterLab />
            <ArchivalPlateZoom />
            <ManuscriptRestorerSection />
            <GeorgianGospelsMarginaliaSection />
            <IiifManuscriptShowcase />
            <AssyrianFathersSection />
            <GeorgianStatecraftSection />
            <GeorgianSpiritualPoetrySection />
            <VineAndEcologySection />
            <PalimpsestLab />
            <GeorgianScriptsLabSection />
            <AlphabetsLab />
            <PreservedInGeorgian />
          </div>
        )}

        {group === "cathedral" && (
          <div className="space-y-6">
            <AnimatedChurchCrossSection />
            <MuseumPlateHotspotInspector />
            <CathedralXRay />
            <ReversePerspectiveDemo />
            <IconographyDecoderSection />
            <SacredArchitectureStylesSection />
            <MasterpieceXRaySection />
            <GeorgianMonumentsSection />
            <SacredSymbolsFieldGuideSection />
            <LiturgicalWheel />
          </div>
        )}

        {group === "archaeology" && (
          <div className="space-y-6">
            <ArchaeologyAndFresco />
            <ChristianInstitutionsSection />
            <GlobalWorldsAndDialogueSection />
            <ForgottenWorldsAndMonastery />
            <DiscoveryMapAndQrPosterSection />
            <GlobalMultilingualBridgeSection />
            <OpenKnowledgeDataPortal />
            <OpenDataAndEmbedPanel />
          </div>
        )}
      </div>
    </div>
  );
}
