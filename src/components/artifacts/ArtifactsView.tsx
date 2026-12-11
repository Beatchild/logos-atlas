"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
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

type ArtifactTab = "all" | "routes" | "platezoom" | "geomap" | "palimpsest" | "cathedral" | "liturgy" | "alphabets" | "preserved" | "archaeology" | "worlds";

export function ArtifactsView() {
  const { lang } = useAtlas();
  const [tab, setTab] = useState<ArtifactTab>("all");

  return (
    <div className="h-full w-full flex-1 overflow-y-auto px-5 py-7 pb-24 md:px-10 md:py-9">
      <div className="mx-auto max-w-[1120px] space-y-6">
        <div className="space-y-4 border-b border-[var(--border-hairline)] pb-4">
          <h1 className="font-display text-[34px] leading-[1.1] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka" ? "არტეფაქტები და გეო-დროის რუკა" : "Artifacts & Geo-Chronological Atlas"}
          </h1>

          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-3">
            {(
              [
                ["all", lang === "ka" ? "ყველა" : "All"],
                ["routes", lang === "ka" ? "ხელნაწერთა გზები" : "Manuscript Routes"],
                ["platezoom", lang === "ka" ? "პალეოგრაფია" : "Palaeography"],
                ["geomap", lang === "ka" ? "გეორუკა" : "Geo-Map"],
                ["palimpsest", lang === "ka" ? "პალიმფსესტი" : "Palimpsest"],
                ["cathedral", lang === "ka" ? "ტაძრის რენტგენი" : "Cathedral X-Ray"],
                ["liturgy", lang === "ka" ? "დროის წრე" : "Liturgical Year"],
                ["alphabets", lang === "ka" ? "ანბანები" : "Alphabets"],
                ["preserved", lang === "ka" ? "მხოლოდ ქართულში" : "Only in Georgian"],
                ["archaeology", lang === "ka" ? "არქეოლოგია" : "Archaeology"],
                ["worlds", lang === "ka" ? "სამყაროები" : "Worlds"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={[
                  "cursor-pointer border-b-2 pb-1 text-[12.5px] transition",
                  tab === k
                    ? "border-[var(--border-strong)] font-semibold text-[var(--text-primary)]"
                    : "border-transparent font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {(tab === "all" || tab === "routes") && <ManuscriptRoutesLab />}
        {(tab === "all" || tab === "platezoom") && <ArchivalPlateZoom />}
        {(tab === "all" || tab === "geomap") && <GeoTimeMap />}
        {(tab === "all" || tab === "palimpsest") && <PalimpsestLab />}
        {(tab === "all" || tab === "cathedral") && <CathedralXRay />}
        {(tab === "all" || tab === "liturgy") && <LiturgicalWheel />}
        {(tab === "all" || tab === "alphabets") && <AlphabetsLab />}
        {(tab === "all" || tab === "preserved") && <PreservedInGeorgian />}
        {(tab === "all" || tab === "archaeology") && <ArchaeologyAndFresco />}
        {(tab === "all" || tab === "worlds") && <ForgottenWorldsAndMonastery />}
      </div>
    </div>
  );
}
