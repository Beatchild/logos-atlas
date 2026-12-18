"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CIVILIZATION_ERAS_6,
  COMPARISON_AXES,
  FEATURED_ERA_PAIRS,
  STARTER_PLAYLISTS,
  STUDY_PLAYLIST_CATALOG,
  decodePlaylistToken,
  encodePlaylistToken,
  type PlaylistItemDef,
} from "@/domain/eraAndPlaylists";
import { useAtlas } from "@/state/AtlasContext";

const PLAYLIST_STORAGE_KEY = "logos_custom_playlist_v15";

export function EraComparatorAndPlaylistsView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [tab, setTab] = useState<"eras" | "playlists">("eras");

  // Era Comparator state
  const [eraAId, setEraAId] = useState<string>("classical-athens");
  const [eraBId, setEraBId] = useState<string>("georgian-golden-age");

  // Study Playlists state
  const [playlistTitle, setPlaylistTitle] = useState<string>(STARTER_PLAYLISTS[0].titleKa);
  const [selectedIds, setSelectedIds] = useState<string[]>(STARTER_PLAYLISTS[0].itemIds);
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const token = params.get("pl");
    if (token) {
      const decoded = decodePlaylistToken(token);
      if (decoded) {
        setPlaylistTitle(decoded.title);
        setSelectedIds(decoded.itemIds);
        setTab("playlists");
        return;
      }
    }
    try {
      const raw = localStorage.getItem(PLAYLIST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { title?: string; ids?: string[] };
        if (parsed.title && Array.isArray(parsed.ids) && parsed.ids.length > 0) {
          setPlaylistTitle(parsed.title);
          setSelectedIds(parsed.ids);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        PLAYLIST_STORAGE_KEY,
        JSON.stringify({ title: playlistTitle, ids: selectedIds })
      );
    } catch {
      // ignore
    }
  }, [playlistTitle, selectedIds]);

  const eraA = useMemo(
    () => CIVILIZATION_ERAS_6.find((e) => e.id === eraAId) ?? CIVILIZATION_ERAS_6[1],
    [eraAId]
  );
  const eraB = useMemo(
    () => CIVILIZATION_ERAS_6.find((e) => e.id === eraBId) ?? CIVILIZATION_ERAS_6[3],
    [eraBId]
  );

  const selectedItems = useMemo(
    () =>
      selectedIds
        .map((id) => STUDY_PLAYLIST_CATALOG.find((c) => c.id === id))
        .filter((x): x is PlaylistItemDef => Boolean(x)),
    [selectedIds]
  );

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const openPlaylistItem = (item: PlaylistItemDef) => {
    if (item.bookCode && item.chapter) {
      setLens("reading");
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("logos-bible-jump", {
            detail: { bookCode: item.bookCode, chapter: item.chapter, verse: 1 },
          })
        );
        document.getElementById("reading-full-bible")?.scrollIntoView({ behavior: "smooth" });
      }, 180);
    } else if (item.nodeId) {
      setLens("atlas");
      selectNode(item.nodeId);
    } else if (item.kind === "chant") {
      setLens("studio");
    }
  };

  const copyShareUrl = () => {
    if (typeof window === "undefined" || !navigator.clipboard) return;
    const token = encodePlaylistToken(playlistTitle || "LOGOS Playlist", selectedIds);
    const url = `${window.location.origin}/?lens=debates&pl=${token}#debates-era-playlists`;
    navigator.clipboard
      .writeText(url)
      .then(() => {
        setCopiedMsg(lang === "ka" ? "✓ გაზიარების ბმული დაკოპირდა!" : "✓ Share link copied!");
        window.setTimeout(() => setCopiedMsg(null), 2200);
      })
      .catch(() => {});
  };

  const copyMarkdown = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    const md = [
      `# ${playlistTitle}`,
      "",
      ...selectedItems.map(
        (item, idx) =>
          `${idx + 1}. **${lang === "ka" ? item.titleKa : item.titleEn}** (${item.refLabel})`
      ),
    ].join("\n");
    navigator.clipboard
      .writeText(md)
      .then(() => {
        setCopiedMsg(lang === "ka" ? "✓ Markdown დაკოპირდა!" : "✓ Markdown copied!");
        window.setTimeout(() => setCopiedMsg(null), 2200);
      })
      .catch(() => {});
  };

  return (
    <section
      id="debates-era-playlists"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? "ეპოქების 6-ღერძიანი მატრიცა · გაზიარებადი სასწავლო ფლეილისტები"
              : "6-AXIS ERA COMPARISON MATRIX · SHAREABLE STUDY PLAYLISTS"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "ცივილიზაციების შედარება და პირადი სასწავლო კრებულები"
              : "Civilizational Era Comparator & Curated Study Playlists"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "შეადარე ნებისმიერი ორი ეპოქა გვერდიგვერდ 6 ფილოსოფიურ ღერძზე ან ააწყვე საკუთარი სასწავლო კრებული ერთი ბმულით გასაზიარებლად."
              : "Compare any two civilizational epochs across 6 philosophical axes, or curate and share a custom study playlist via URL."}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab("eras")}
            className={`btn-ed-chip ${
              tab === "eras"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka" ? "ეპოქების მატრიცა (6×6)" : "Era Matrix (6×6)"}
          </button>
          <button
            type="button"
            onClick={() => setTab("playlists")}
            className={`btn-ed-chip ${
              tab === "playlists"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka"
              ? `სასწავლო ფლეილისტი (${selectedItems.length})`
              : `Study Playlist (${selectedItems.length})`}
          </button>
        </div>
      </div>

      {/* TAB 1: 6-AXIS ERA COMPARATOR */}
      {tab === "eras" && (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-[1fr_auto_1fr]">
            <select
              value={eraAId}
              onChange={(e) => setEraAId(e.target.value)}
              aria-label="Era A"
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[13px] font-medium text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
            >
              {CIVILIZATION_ERAS_6.map((e) => (
                <option key={e.id} value={e.id}>
                  {lang === "ka" ? e.nameKa : e.nameEn} ({e.span})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                setEraAId(eraBId);
                setEraBId(eraAId);
              }}
              className="btn-ed-secondary px-4"
              title="Swap"
            >
              ⇄
            </button>

            <select
              value={eraBId}
              onChange={(e) => setEraBId(e.target.value)}
              aria-label="Era B"
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[13px] font-medium text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
            >
              {CIVILIZATION_ERAS_6.map((e) => (
                <option key={e.id} value={e.id}>
                  {lang === "ka" ? e.nameKa : e.nameEn} ({e.span})
                </option>
              ))}
            </select>
          </div>

          {/* 4 Quick Pairs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "კლასიკური შედარებები:" : "Classic Pairs:"}
            </span>
            {FEATURED_ERA_PAIRS.map((p) => {
              const active = eraAId === p.a && eraBId === p.b;
              return (
                <button
                  key={`${p.a}-${p.b}`}
                  type="button"
                  onClick={() => {
                    setEraAId(p.a);
                    setEraBId(p.b);
                  }}
                  className={`btn-ed-chip text-[11.5px] ${
                    active
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : ""
                  }`}
                >
                  {lang === "ka" ? p.ka : p.en}
                </button>
              );
            })}
          </div>

          {/* 6-Axis Side-by-Side Comparison Rows */}
          <div className="space-y-2.5">
            {COMPARISON_AXES.map((axis) => (
              <div
                key={axis.key}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  {lang === "ka" ? axis.ka : axis.en}
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:divide-x md:divide-[var(--border-hairline)]">
                  <div className="pr-0 md:pr-4">
                    <div className="text-[11.5px] font-semibold text-[var(--text-muted)]">
                      {lang === "ka" ? eraA.nameKa : eraA.nameEn} · {eraA.span}
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-primary)]">
                      {eraA.axes[axis.key][lang]}
                    </p>
                  </div>
                  <div className="pl-0 md:pl-4">
                    <div className="text-[11.5px] font-semibold text-[var(--text-muted)]">
                      {lang === "ka" ? eraB.nameKa : eraB.nameEn} · {eraB.span}
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-primary)]">
                      {eraB.axes[axis.key][lang]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: SHAREABLE STUDY PLAYLISTS */}
      {tab === "playlists" && (
        <div className="mt-4 space-y-4">
          {/* Starter Presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "მზა კრებულები:" : "Starters:"}
            </span>
            {STARTER_PLAYLISTS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => {
                  setPlaylistTitle(lang === "ka" ? sp.titleKa : sp.titleEn);
                  setSelectedIds(sp.itemIds);
                }}
                className="btn-ed-chip text-[11.5px]"
              >
                {lang === "ka" ? sp.titleKa : sp.titleEn}
              </button>
            ))}
          </div>

          {/* Playlist Title & Share Actions */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              type="text"
              value={playlistTitle}
              onChange={(e) => setPlaylistTitle(e.target.value)}
              placeholder={lang === "ka" ? "კრებულის სათაური..." : "Playlist title..."}
              className="flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[13.5px] font-medium text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
            />
            <button
              type="button"
              disabled={selectedItems.length === 0}
              onClick={copyShareUrl}
              className="btn-ed-primary shrink-0 disabled:opacity-40"
            >
              {lang === "ka" ? "გაზიარების ბმული" : "Copy Share URL"}
            </button>
            <button
              type="button"
              disabled={selectedItems.length === 0}
              onClick={copyMarkdown}
              className="btn-ed-secondary shrink-0 disabled:opacity-40"
            >
              Markdown
            </button>
          </div>

          {copiedMsg && (
            <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-2 font-mono text-[12px] text-[var(--accent)]">
              {copiedMsg}
            </div>
          )}

          {/* Active Playlist Items */}
          {selectedItems.length > 0 && (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
              <div className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                {lang === "ka"
                  ? `შენი კრებული (${selectedItems.length} ელემენტი)`
                  : `YOUR PLAYLIST (${selectedItems.length} ITEMS)`}
              </div>
              <div className="space-y-2">
                {selectedItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="mr-2 font-mono text-[11px] text-[var(--accent)]">
                        {idx + 1}.
                      </span>
                      <span className="text-[13px] font-medium text-[var(--text-primary)]">
                        {lang === "ka" ? item.titleKa : item.titleEn}
                      </span>
                      <span className="ml-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                        {item.refLabel}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openPlaylistItem(item)}
                        className="btn-ed-ghost text-[11.5px] text-[var(--accent)]"
                      >
                        {lang === "ka" ? "გახსნა →" : "Open →"}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        className="btn-ed-ghost text-[12px] text-[var(--text-muted)]"
                        title="Remove"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Catalog Picker */}
          <div>
            <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {lang === "ka"
                ? "დაამატე ან ამოშალე ელემენტები კატალოგიდან:"
                : "ADD OR REMOVE ITEMS FROM CATALOG:"}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {STUDY_PLAYLIST_CATALOG.map((item) => {
                const picked = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`btn-ed-chip text-[11.5px] ${
                      picked
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : ""
                    }`}
                  >
                    {picked ? "✓ " : "+ "}
                    {lang === "ka" ? item.titleKa : item.titleEn}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
