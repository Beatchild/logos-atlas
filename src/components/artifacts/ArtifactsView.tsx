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
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[11px] tracking-[0.12em] text-[var(--accent-bright)] uppercase">
              {lang === "ka"
                ? "ფაზა 2 · სენსორული, არქეოლოგიური და ქართული ხიდი"
                : "PHASE 2 · ARCHAEOLOGY, ARCHITECTURE & THE GEORGIAN BRIDGE"}
            </div>
            <h1 className="font-display mt-1 text-[34px] leading-[1.1] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "არტეფაქტები და გეო-დროის რუკა" : "Artifacts & Geo-Chronological Atlas"}
            </h1>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
            {(
              [
                ["all", lang === "ka" ? "ყველა (10)" : "All (10)"],
                ["routes", lang === "ka" ? "ORBIS მარშრუტები" : "ORBIS Routes"],
                ["platezoom", lang === "ka" ? "IIIF ზუმი" : "IIIF Zoom"],
                ["geomap", lang === "ka" ? "გეორუკა" : "Geo-Map"],
                ["palimpsest", lang === "ka" ? "პალიმფსესტი" : "Palimpsest"],
                ["cathedral", lang === "ka" ? "ტაძრის რენტგენი" : "Cathedral X-Ray"],
                ["liturgy", lang === "ka" ? "დროის წრე" : "Liturgical Year"],
                ["alphabets", lang === "ka" ? "ანბანები" : "Alphabets"],
                ["preserved", lang === "ka" ? "მხოლოდ ქართულში" : "Only in Georgian"],
                ["archaeology", lang === "ka" ? "არქეოლოგია და ფრესკა" : "Archaeology & Fresco"],
                ["worlds", lang === "ka" ? "სამყაროები & მონასტერი" : "Worlds & Monastery"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={[
                  "rounded-full px-3 py-1 text-[12px] font-medium transition",
                  tab === k
                    ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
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
