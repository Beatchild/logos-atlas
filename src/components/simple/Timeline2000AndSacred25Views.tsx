"use client";

import React, { useMemo, useState } from "react";
import {
  MASTER_TIMELINE_2000,
  type TimelineEraBucket,
  type TimelineTrack,
} from "@/data/knowledge/timeline-2000-years";
import {
  GEORGIA_50_SACRED_SITES,
  type SacredZoneId,
} from "@/data/knowledge/georgia-25-sacred-sites";
import { GEORGIAN_ARCHITECTURE_EVOLUTION } from "@/data/knowledge/georgian-architecture-evolution";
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
  { id: "all", ka: "ყველა (50)", en: "All (50)" },
  { id: "kartli", ka: "ქართლი და მცხეთა (10)", en: "Kartli & Mtskheta (10)" },
  { id: "kakheti", ka: "კახეთი და მთა (10)", en: "Kakheti & Mountain (10)" },
  { id: "west", ka: "დასავლეთი და სვანეთი (10)", en: "West & Svaneti (10)" },
  { id: "tao", ka: "ტაო-კლარჯეთი და სამცხე (10)", en: "Tao-Klarjeti & Samtskhe (10)" },
  { id: "diaspora", ka: "დიასპორა (10)", en: "Diaspora (10)" },
];

const SITE_IMAGES: Record<string, string> = {
  svetitskhoveli: "/plates/svetitskhoveli.jpg",
  "bolnisi-sioni": "/plates/bolnisi-sioni.jpg",
  alaverdi: "/plates/alaverdi-monastery.jpg",
  gelati: "/plates/gelati-monastery.jpg",
  kintsvisi: "/plates/kintsvisi-archangel.jpg",
  "cross-monastery-site": "/plates/jerusalem-cross.jpg",
  "sinai-catherine": "/plates/sinai-monastery.jpg",
};

export function Georgia25SacredSitesView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [zone, setZone] = useState<"all" | SacredZoneId>("all");
  const [siteQuery, setSiteQuery] = useState<string>("");

  const visible = useMemo(() => {
    const q = siteQuery.trim().toLowerCase();
    return GEORGIA_50_SACRED_SITES.filter((s) => {
      if (zone !== "all" && s.zone !== zone) return false;
      if (!q) return true;
      return (
        s.nameKa.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.regionKa.toLowerCase().includes(q) ||
        s.summaryKa.toLowerCase().includes(q)
      );
    });
  }, [zone, siteQuery]);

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
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "საქართველოს წმინდა მემკვიდრეობა · 50 ძეგლი და მონასტერი"
              : "Georgian Sacred Heritage · 50 Monasteries & Diaspora Centers"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "საქართველოსა და დიასპორის 50 წმინდა ძეგლი"
              : "50 Great Spiritual Centers of Georgia & the Diaspora"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "სვეტიცხოვლიდან, ყინწვისიდან და გელათიდან — ოშკამდე, უშგულის ლამარიამდე, ათონის ივერონამდე, იერუსალიმამდე და ბირ ელ-ყუტამდე."
              : "From Svetitskhoveli, Kintsvisi, and Gelati to Oshki, Ushguli, Mount Athos, Jerusalem, and Bir el-Qutt."}
          </p>
        </div>

        <input
          type="search"
          value={siteQuery}
          onChange={(e) => setSiteQuery(e.target.value)}
          placeholder={lang === "ka" ? "მოძებნე ძეგლი ან რეგიონი..." : "Search site or region..."}
          className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-64"
        />
      </div>

      {/* Zone Pills */}
      <div className="flex flex-wrap gap-2">
        {ZONE_TABS.map((z) => (
          <button
            key={z.id}
            type="button"
            data-active={zone === z.id ? "true" : "false"}
            onClick={() => setZone(z.id)}
            className="btn-ed-chip"
          >
            {lang === "ka" ? z.ka : z.en}
          </button>
        ))}
      </div>

      {/* Uniform-Height Featured Landmarks with Photography */}
      {featuredSites.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredSites.map((site) => (
            <article
              key={site.id}
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-hover)]"
            >
              <div>
                <div className="relative h-40 w-full overflow-hidden border-b border-[var(--border-hairline)]">
                  <img
                    src={SITE_IMAGES[site.id]}
                    alt={lang === "ka" ? site.nameKa : site.nameEn}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  {site.unesco && (
                    <span className="absolute top-2.5 right-2.5 rounded-full bg-black/75 px-2.5 py-0.5 font-mono-num text-[9.5px] text-white backdrop-blur-sm">
                      UNESCO
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-[16.5px] font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? site.nameKa : site.nameEn}
                    </h3>
                    <span className="shrink-0 font-mono-num text-[11px] text-[var(--text-muted)]">
                      {site.century}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] font-medium text-[var(--accent)]">
                    {lang === "ka" ? site.regionKa : site.regionEn}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? site.summaryKa : site.summaryEn}
                  </p>
                </div>
              </div>
              <div className="flex justify-end border-t border-[var(--border-hairline)] px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(site.nodeId);
                  }}
                  className="btn-ed-ghost h-7 px-2 text-xs"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Clean Hairline Regional Directory */}
      {directorySites.length > 0 && (
        <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
            {lang === "ka"
              ? `სულიერი ცენტრების სრული რეესტრი (${directorySites.length})`
              : `Regional Directory (${directorySites.length})`}
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
            {directorySites.map((site) => (
              <article
                key={site.id}
                className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-[15.5px] font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? site.nameKa : site.nameEn}
                    </h3>
                    <span className="shrink-0 font-mono-num text-[11px] text-[var(--text-muted)]">
                      {site.century}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] font-medium text-[var(--accent)]">
                    {lang === "ka" ? site.regionKa : site.regionEn}
                    {site.unesco ? " · UNESCO" : ""}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? site.summaryKa : site.summaryEn}
                  </p>
                </div>
                <div className="mt-2.5 flex justify-start">
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(site.nodeId);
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

      {/* 8-Stage Georgian Sacred Architecture Evolution Guide */}
      <div className="mt-12 border-t border-[var(--border-hairline)] pt-8">
        <div className="pb-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ქართული ხუროთმოძღვრების ევოლუცია · V–XII საუკუნეები"
              : "Evolution of Georgian Sacred Architecture · 5th–12th Centuries"}
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka"
              ? "ბოლნისის ბაზილიკიდან გელათის აკადემიამდე"
              : "From Bolnisi Basilica to Gelati Academy"}
          </h3>
          <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "რვა საკვანძო არქიტექტურული ნაბიჯი, რომელმაც ქართული გუმბათოვანი ტაძრის მსოფლიო კანონი შექმნა."
              : "Eight pivotal architectural milestones that shaped the classical Georgian domed cathedral canon."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          {GEORGIAN_ARCHITECTURE_EVOLUTION.map((st) => (
            <article
              key={st.id}
              className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-xs font-medium text-[var(--accent)]">
                    {st.stageNum} · {st.year}
                  </span>
                  <span className="text-[11.5px] text-[var(--text-muted)]">
                    {lang === "ka" ? st.typeKa : st.typeEn}
                  </span>
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? st.monumentKa : st.monumentEn}
                  <span className="ml-2 text-xs font-normal text-[var(--text-muted)]">
                    {lang === "ka" ? st.locationKa : st.locationEn}
                  </span>
                </h4>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? st.innovationKa : st.innovationEn}
                </p>
                <p className="mt-2 border-l-2 border-[var(--accent-border)] pl-3 text-xs italic text-[var(--text-muted)]">
                  {lang === "ka" ? st.symbolismKa : st.symbolismEn}
                </p>
              </div>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(st.nodeId);
                  }}
                  className="btn-ed-ghost -ml-2 h-7 px-2 text-xs"
                >
                  {lang === "ka" ? "გახსენი ატლასში" : "Open in Atlas"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
