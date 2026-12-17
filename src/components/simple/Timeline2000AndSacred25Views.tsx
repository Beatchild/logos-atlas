"use client";

import React, { useMemo, useState } from "react";
import {
  MASTER_TIMELINE_2000,
  type TimelineEraBucket,
  type TimelineTrack,
} from "@/data/knowledge/timeline-2000-years";
import {
  GEORGIA_25_SACRED_SITES,
  type SacredZoneId,
} from "@/data/knowledge/georgia-25-sacred-sites";
import { useAtlas } from "@/state/AtlasContext";

const ERA_BUCKETS: Array<{ id: "all" | TimelineEraBucket; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (60)", en: "All (60)" },
  { id: "c1_3", ka: "I–III სს.", en: "1st–3rd c." },
  { id: "c4_6", ka: "IV–VI სს.", en: "4th–6th c." },
  { id: "c7_10", ka: "VII–X სს.", en: "7th–10th c." },
  { id: "c11_13", ka: "XI–XIII სს.", en: "11th–13th c." },
  { id: "c14_18", ka: "XIV–XVIII სს.", en: "14th–18th c." },
  { id: "c19_21", ka: "XIX–XXI სს.", en: "19th–21st c." },
];

export function MasterTimeline2000View() {
  const { lang, setLens, selectNode } = useAtlas();
  const [era, setEra] = useState<"all" | TimelineEraBucket>("all");
  const [track, setTrack] = useState<"all" | TimelineTrack>("all");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_TIMELINE_2000.filter((ev) => {
      if (era !== "all" && ev.era !== era) return false;
      if (track !== "all" && ev.track !== track) return false;
      if (!q) return true;
      return (
        ev.titleKa.toLowerCase().includes(q) ||
        ev.titleEn.toLowerCase().includes(q) ||
        ev.descKa.toLowerCase().includes(q) ||
        ev.descEn.toLowerCase().includes(q) ||
        ev.year.toLowerCase().includes(q)
      );
    });
  }, [era, track, query]);

  return (
    <section
      id="master-timeline-2000"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? "2,000-წლიანი სინქრონული ქრონოლოგია · 33 AD – 2026 · 60 მოვლენა"
              : "2,000-YEAR SYNCHRONIZED TIMELINE · 33 AD – 2026 · 60 MILESTONES"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
            {lang === "ka"
              ? "მსოფლიო და საქართველო: ქრისტიანული ისტორიის ქრონიკა"
              : "World & Georgia: 2,000 Years of Christian History"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            {lang === "ka"
              ? "ნახე პარალელურად, რა ხდებოდა მსოფლიო კრებებზე, ევროპასა და საქართველოში სულთმოფენობიდან დღემდე."
              : "Explore parallel milestones across the global Church and Georgia from Pentecost to the digital era."}
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "ka" ? "ძიება ქრონოლოგიაში..." : "Search timeline..."}
          className="w-full rounded-md border border-white/[0.12] bg-[#09090B] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-[#E5A95C] sm:w-60"
        />
      </div>

      {/* Filters */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {ERA_BUCKETS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setEra(b.id)}
              className={`rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                era === b.id
                  ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/20 hover:text-white"
              }`}
            >
              {lang === "ka" ? b.ka : b.en}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#09090B] p-1">
          {(
            [
              { id: "all", ka: "ორივე", en: "Both" },
              { id: "georgia", ka: "საქართველო", en: "Georgia" },
              { id: "world", ka: "მსოფლიო", en: "World" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTrack(t.id)}
              className={`rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                track === t.id
                  ? "bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {lang === "ka" ? t.ka : t.en}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline List */}
      <div className="mt-5 max-h-[520px] space-y-2 overflow-y-auto pr-1">
        {filtered.map((ev) => (
          <div
            key={ev.id}
            className="flex flex-col justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5 transition-colors hover:border-white/[0.18] sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <div className="min-w-[84px] shrink-0">
                <div className="font-mono text-xs font-semibold tabular-nums text-[#E5A95C]">
                  {ev.year}
                </div>
                <span
                  className={`mt-1 inline-block rounded px-1.5 py-0.5 font-mono text-[9px] uppercase ${
                    ev.track === "georgia"
                      ? "bg-[#E5A95C]/15 text-[#E5A95C]"
                      : "bg-white/[0.06] text-zinc-400"
                  }`}
                >
                  {ev.track === "georgia"
                    ? lang === "ka"
                      ? "საქართველო"
                      : "Georgia"
                    : lang === "ka"
                    ? "მსოფლიო"
                    : "World"}
                </span>
              </div>
              <div>
                <h3 className="text-sm font-medium text-white">
                  {lang === "ka" ? ev.titleKa : ev.titleEn}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {lang === "ka" ? ev.descKa : ev.descEn}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(ev.nodeId);
              }}
              className="shrink-0 self-start rounded border border-white/[0.1] bg-[#18181B] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition-colors hover:border-[#E5A95C]/50 hover:text-[#E5A95C] sm:self-center"
            >
              {lang === "ka" ? "ატლასზე →" : "Atlas →"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

const ZONE_TABS: Array<{ id: "all" | SacredZoneId; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (25)", en: "All (25)" },
  { id: "kartli", ka: "ქართლი და მცხეთა", en: "Kartli & Mtskheta" },
  { id: "kakheti", ka: "კახეთი და მთა", en: "Kakheti & Mountain" },
  { id: "west", ka: "დასავლეთი", en: "West Georgia" },
  { id: "tao", ka: "ტაო-კლარჯეთი და სამცხე", en: "Tao-Klarjeti & Samtskhe" },
  { id: "diaspora", ka: "დიასპორა (ათონი · სინა)", en: "Diaspora (Athos · Sinai)" },
];

const SITE_IMAGES: Record<string, string> = {
  svetitskhoveli: "/plates/svetitskhoveli.jpg",
  "bolnisi-sioni": "/plates/bolnisi-sioni.jpg",
  alaverdi: "/plates/alaverdi-monastery.jpg",
  gelati: "/plates/gelati-monastery.jpg",
  "cross-monastery-site": "/plates/jerusalem-cross.jpg",
  "sinai-catherine": "/plates/sinai-monastery.jpg",
};

export function Georgia25SacredSitesView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [zone, setZone] = useState<"all" | SacredZoneId>("all");

  const visible = useMemo(() => {
    if (zone === "all") return GEORGIA_25_SACRED_SITES;
    return GEORGIA_25_SACRED_SITES.filter((s) => s.zone === zone);
  }, [zone]);

  const featuredSites = useMemo(
    () => visible.filter((s) => Boolean(SITE_IMAGES[s.id])),
    [visible]
  );
  const directorySites = useMemo(
    () => visible.filter((s) => !SITE_IMAGES[s.id]),
    [visible]
  );

  return (
    <section
      id="georgia-25-sacred-sites"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="border-b border-white/[0.08] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
          {lang === "ka"
            ? "წმინდა ადგილების ატლასი · 25 მონასტერი, ტაძარი და დიასპორის ცენტრი"
            : "ATLAS OF SACRED SITES · 25 GEORGIAN MONASTERIES & DIASPORA CENTERS"}
        </p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
          {lang === "ka"
            ? "საქართველოსა და დიასპორის 25 დიდი სულიერი ცენტრი"
            : "25 Great Spiritual Centers of Georgia & the Diaspora"}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
          {lang === "ka"
            ? "სვეტიცხოვლიდან და გელათიდან — ოშკამდე, ათონის ივერონამდე, იერუსალიმის ჯვრის მონასტრამდე, სინას მთამდე და პეტრიწონამდე."
            : "From Svetitskhoveli and Gelati to Oshki, Mount Athos (Iviron), Jerusalem's Cross Monastery, Mount Sinai, and Bachkovo."}
        </p>
      </div>

      {/* Zone Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {ZONE_TABS.map((z) => (
          <button
            key={z.id}
            type="button"
            onClick={() => setZone(z.id)}
            className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
              zone === z.id
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/20 hover:text-white"
            }`}
          >
            {lang === "ka" ? z.ka : z.en}
          </button>
        ))}
      </div>

      {/* Uniform-Height Featured Landmarks with Photography */}
      {featuredSites.length > 0 && (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredSites.map((site) => (
            <article
              key={site.id}
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#09090B] transition-colors hover:border-[#E5A95C]/40"
            >
              <div>
                <div className="relative h-36 w-full overflow-hidden border-b border-white/[0.06] bg-[#111113]">
                  <img
                    src={SITE_IMAGES[site.id]}
                    alt={lang === "ka" ? site.nameKa : site.nameEn}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-medium text-white">
                      {lang === "ka" ? site.nameKa : site.nameEn}
                    </h3>
                    <div className="flex shrink-0 items-center gap-1">
                      {site.unesco && (
                        <span className="rounded bg-[#E5A95C]/20 px-1.5 py-0.5 font-mono text-[9px] text-[#E5A95C]">
                          UNESCO
                        </span>
                      )}
                      <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                        {site.century}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[#E5A95C]/80">
                    {lang === "ka" ? site.regionKa : site.regionEn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {lang === "ka" ? site.summaryKa : site.summaryEn}
                  </p>
                </div>
              </div>
              <div className="flex justify-end border-t border-white/[0.06] px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(site.nodeId);
                  }}
                  className="font-mono text-[10px] text-[#E5A95C] hover:underline"
                >
                  {lang === "ka" ? "ატლასზე გახსნა →" : "Open in Atlas →"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Uniform-Height Regional Directory */}
      {directorySites.length > 0 && (
        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
            {lang === "ka" ? "სულიერი ცენტრების სრული რეესტრი" : "REGIONAL DIRECTORY"}
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {directorySites.map((site) => (
              <article
                key={site.id}
                className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#09090B] p-4 transition-colors hover:border-white/[0.18]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-medium text-white">
                      {lang === "ka" ? site.nameKa : site.nameEn}
                    </h3>
                    <div className="flex shrink-0 items-center gap-1">
                      {site.unesco && (
                        <span className="rounded bg-[#E5A95C]/20 px-1.5 py-0.5 font-mono text-[9px] text-[#E5A95C]">
                          UNESCO
                        </span>
                      )}
                      <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                        {site.century}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[#E5A95C]/80">
                    {lang === "ka" ? site.regionKa : site.regionEn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {lang === "ka" ? site.summaryKa : site.summaryEn}
                  </p>
                </div>
                <div className="mt-3 flex justify-end border-t border-white/[0.06] pt-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(site.nodeId);
                    }}
                    className="font-mono text-[10px] text-[#E5A95C] hover:underline"
                  >
                    {lang === "ka" ? "ატლასზე გახსნა →" : "Open in Atlas →"}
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
