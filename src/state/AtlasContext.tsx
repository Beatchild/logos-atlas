"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { computeKnockoutImpact, computePageRank, computeShortestPath, filterEdges } from "@/domain/graph";
import { buildObsidianMarkdown } from "@/domain/markdownExport";
import { buildAtlasUrlQuery, parseAtlasUrlParams } from "@/domain/urlState";
import { filterNodesByCanon } from "@/domain/versification";
import { trackEvent } from "@/lib/analytics";
import {
  ERA_COLORS_DARK,
  ERA_COLORS_LIGHT,
  type AtlasEdge,
  type AtlasNode,
  type CanonMode,
  type EdgeRelationType,
  type EngineMode,
  type EraId,
  type LensId,
  type Locale,
  type ThemeMode,
} from "@/domain/types";

interface AtlasContextValue {
  lang: Locale;
  theme: ThemeMode;
  canon: CanonMode;
  simpleMode: boolean;
  lens: LensId;
  engine: EngineMode;
  arcFilter: EdgeRelationType | "all";
  eraFilter: EraId | null;
  lifeTheme: string;
  timeCutoff: number;
  timePlaying: boolean;
  selectedNodeId: string | null;
  selectedLinkId: string | null;
  knockedOutId: string | null;
  shortestPath: string[] | null;
  pathFrom: string;
  pathTo: string;
  pathBarOpen: boolean;
  guideOpen: boolean;
  cmdOpen: boolean;
  compassOpen: boolean;
  challengeOpen: boolean;
  askOpen: boolean;
  trailOpen: boolean;
  dailyVisible: boolean;
  tourActive: boolean;
  tourStep: number;
  activePassageId: string;
  exploredIds: string[];

  visibleNodes: AtlasNode[];
  visibleEdges: AtlasEdge[];
  pageRanks: Record<string, number>;
  knockoutImpact: { directLinks: number; affectedNodes: Set<string>; impactPercent: number };
  eraColors: Record<EraId, string>;

  toggleLang: () => void;
  toggleTheme: () => void;
  toggleCanon: () => void;
  setSimpleMode: (v: boolean) => void;
  setLens: (lens: LensId) => void;
  setEngine: (engine: EngineMode) => void;
  setArcFilter: (f: EdgeRelationType | "all") => void;
  toggleEraFilter: (era: EraId) => void;
  setLifeTheme: (id: string) => void;
  setTimeCutoff: (y: number) => void;
  toggleTimePlay: () => void;
  startHistoryUnfold: () => void;
  selectNode: (id: string) => void;
  selectLink: (id: string) => void;
  closeDrawer: () => void;
  toggleKnockout: (id: string | null) => void;
  setPathFrom: (id: string) => void;
  setPathTo: (id: string) => void;
  setPathBarOpen: (v: boolean) => void;
  runShortestPath: (fromOverride?: string, toOverride?: string) => void;
  clearShortestPath: () => void;
  setGuideOpen: (v: boolean) => void;
  setCmdOpen: (v: boolean) => void;
  setCompassOpen: (v: boolean) => void;
  setChallengeOpen: (v: boolean) => void;
  setAskOpen: (v: boolean) => void;
  setTrailOpen: (v: boolean) => void;
  setDailyVisible: (v: boolean) => void;
  startTour: () => void;
  stopTour: () => void;
  goTourStep: (step: number) => void;
  openReadingPassage: (passageId: string) => void;
  isNodeInLifeTheme: (id: string) => boolean;
  resetExplored: () => void;
  exportObsidianNotes: () => void;
}

const AtlasContext = createContext<AtlasContextValue | null>(null);

export function AtlasProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Locale>("ka");
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [canon, setCanon] = useState<CanonMode>(77);
  const [simpleMode, setSimpleModeState] = useState<boolean>(false);
  const setSimpleMode = useCallback((v: boolean) => {
    setSimpleModeState(v);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem("logos-atlas-simple-mode", v ? "1" : "0");
      } catch {
        // ignore storage errors
      }
    }
  }, []);
  const [lens, setLens] = useState<LensId>("atlas");
  const [engine, setEngine] = useState<EngineMode>("circos");
  const [arcFilter, setArcFilter] = useState<EdgeRelationType | "all">("all");
  const [eraFilter, setEraFilter] = useState<EraId | null>(null);
  const [lifeTheme, setLifeTheme] = useState<string>("all");
  const [timeCutoff, setTimeCutoffState] = useState<number>(2000);
  const [timePlaying, setTimePlaying] = useState<boolean>(false);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedLinkId, setSelectedLinkId] = useState<string | null>(null);
  const [knockedOutId, setKnockedOutId] = useState<string | null>(null);
  const [shortestPath, setShortestPath] = useState<string[] | null>(null);
  const [pathFrom, setPathFrom] = useState<string>("gen-1");
  const [pathTo, setPathTo] = useState<string>("petritsi");
  const [pathBarOpen, setPathBarOpen] = useState<boolean>(false);

  const [guideOpen, setGuideOpenState] = useState<boolean>(true);
  const setGuideOpen = useCallback((v: boolean) => {
    setGuideOpenState(v);
    if (!v && typeof window !== "undefined") {
      try {
        window.localStorage.setItem("logos-atlas-cover-seen", "1");
      } catch {
        // ignore storage errors
      }
    }
  }, []);
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);
  const [compassOpen, setCompassOpen] = useState<boolean>(false);
  const [challengeOpen, setChallengeOpen] = useState<boolean>(false);
  const [askOpen, setAskOpen] = useState<boolean>(false);
  const [trailOpen, setTrailOpen] = useState<boolean>(false);
  const [dailyVisible, setDailyVisible] = useState<boolean>(true);
  const [tourActive, setTourActive] = useState<boolean>(false);
  const [tourStep, setTourStep] = useState<number>(0);
  const [activePassageId, setActivePassageId] = useState<string>("john");
  const [exploredIds, setExploredIds] = useState<string[]>([]);
  const hydratedRef = useRef<boolean>(false);
  const hasAutoUnfoldedRef = useRef<boolean>(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Hydrate URL deep-link state + Fog-of-War explored progress + cover persistence on client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("logos-atlas-explored-v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setExploredIds(parsed.filter((x): x is string => typeof x === "string" && Boolean(NODE_BY_ID[x])));
        }
      }
      if (window.localStorage.getItem("logos-atlas-cover-seen") === "1") {
        setGuideOpenState(false);
      }
      if (window.localStorage.getItem("logos-atlas-simple-mode") === "1") {
        setSimpleModeState(true);
      }
    } catch {
      // ignore storage errors
    }

    const applyUrlFromLocation = () => {
      const sp = new URLSearchParams(window.location.search);
      const modeParam = sp.get("mode");
      if (modeParam === "simple") {
        setSimpleModeState(true);
        setGuideOpenState(false);
      } else if (modeParam === "full") {
        setSimpleModeState(false);
        setGuideOpenState(false);
      }
      const urlState = parseAtlasUrlParams(window.location.search);
      if (urlState.lang) setLang(urlState.lang);
      if (urlState.theme) setTheme(urlState.theme);
      if (urlState.canon) setCanon(urlState.canon);
      if (urlState.lens) setLens(urlState.lens);
      if (urlState.engine) setEngine(urlState.engine);
      if (urlState.node && NODE_BY_ID[urlState.node]) {
        setSelectedNodeId(urlState.node);
        setGuideOpenState(false);
        setDailyVisible(false);
      } else if (hydratedRef.current) {
        setSelectedNodeId(null);
      }
      if (urlState.from && urlState.to && NODE_BY_ID[urlState.from] && NODE_BY_ID[urlState.to]) {
        setPathFrom(urlState.from);
        setPathTo(urlState.to);
        const p = computeShortestPath(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, urlState.from, urlState.to, {
          canon: urlState.canon ?? 77,
        });
        setShortestPath(p);
        setGuideOpenState(false);
      }
    };

    applyUrlFromLocation();
    hydratedRef.current = true;

    window.addEventListener("popstate", applyUrlFromLocation);
    return () => window.removeEventListener("popstate", applyUrlFromLocation);
  }, []);

  // Sync key interactive state back to shareable URL query string
  useEffect(() => {
    if (!hydratedRef.current || typeof window === "undefined") return;
    if (window.location.pathname !== "/") return;
    if (simpleMode) {
      const sp = new URLSearchParams();
      sp.set("mode", "simple");
      if (lang !== "ka") sp.set("lang", lang);
      if (theme !== "light") sp.set("theme", theme);
      window.history.replaceState(null, "", `${window.location.pathname}?${sp.toString()}`);
      return;
    }
    const query = buildAtlasUrlQuery({
      node: selectedNodeId ?? undefined,
      lens,
      canon,
      lang,
      theme,
      engine,
      from: shortestPath && shortestPath.length > 1 ? shortestPath[0] : undefined,
      to: shortestPath && shortestPath.length > 1 ? shortestPath[shortestPath.length - 1] : undefined,
    });
    const nextUrl = `${window.location.pathname}${query}`;
    window.history.replaceState(null, "", nextUrl);
  }, [simpleMode, selectedNodeId, lens, canon, lang, theme, engine, shortestPath]);

  // Persist Fog-of-War explored nodes
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem("logos-atlas-explored-v1", JSON.stringify(exploredIds));
    } catch {
      // ignore storage errors
    }
  }, [exploredIds]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;
  }, [lang, theme]);

  // Register lightweight Offline PWA Service Worker (#98)
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setGuideOpen(false);
        setCmdOpen(false);
        setCompassOpen(false);
        setChallengeOpen(false);
        setAskOpen(false);
        setTrailOpen(false);
        setSelectedNodeId(null);
        setSelectedLinkId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const stopTimePlay = useCallback(() => {
    setTimePlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => () => stopTimePlay(), [stopTimePlay]);

  const visibleNodes = useMemo(
    () => filterNodesByCanon(KNOWLEDGE_GRAPH.nodes, canon),
    [canon]
  );

  const visibleEdges = useMemo(
    () =>
      filterEdges(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, {
        canon,
        relationFilter: arcFilter,
      }),
    [canon, arcFilter]
  );

  const pageRanks = useMemo(
    () => computePageRank(visibleNodes, visibleEdges),
    [visibleNodes, visibleEdges]
  );

  const knockoutImpact = useMemo(
    () => computeKnockoutImpact(visibleNodes, visibleEdges, knockedOutId),
    [visibleNodes, visibleEdges, knockedOutId]
  );

  const eraColors = theme === "dark" ? ERA_COLORS_DARK : ERA_COLORS_LIGHT;

  const isNodeInLifeTheme = useCallback(
    (id: string) => {
      if (lifeTheme === "all") return true;
      const found = KNOWLEDGE_GRAPH.lifeThemes.find((lt) => lt.id === lifeTheme);
      return !found || found.nodes.includes(id);
    },
    [lifeTheme]
  );

  const toggleCanon = useCallback(() => {
    setCanon((prev) => {
      const next: CanonMode = prev === 77 ? 66 : 77;
      if (next === 66) {
        if (selectedNodeId && NODE_BY_ID[selectedNodeId]?.isDeuterocanonical) {
          setSelectedNodeId(null);
        }
        if (knockedOutId && NODE_BY_ID[knockedOutId]?.isDeuterocanonical) {
          setKnockedOutId(null);
        }
        if (shortestPath?.some((id) => NODE_BY_ID[id]?.isDeuterocanonical)) {
          const recomputed = computeShortestPath(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, pathFrom, pathTo, {
            canon: 66,
            knockedOutId,
          });
          setShortestPath(recomputed);
        }
      }
      return next;
    });
  }, [knockedOutId, pathFrom, pathTo, selectedNodeId, shortestPath]);

  const selectNode = useCallback(
    (id: string) => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setTimePlaying(false);
        setTimeCutoffState(2000);
      }
      setSelectedNodeId(id);
      setSelectedLinkId(null);
      setDailyVisible(false);
      setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      const node = NODE_BY_ID[id];
      if (node) {
        trackEvent("atlas_node_inspect", { node_id: id, era: node.era, canon, lang, engine });
      }
    },
    [canon, lang, engine]
  );

  const selectLink = useCallback((id: string) => {
    setSelectedLinkId(id);
    setSelectedNodeId(null);
    setDailyVisible(false);
  }, []);

  const closeDrawer = useCallback(() => {
    setSelectedNodeId(null);
    setSelectedLinkId(null);
  }, []);

  const toggleKnockout = useCallback(
    (id: string | null) => {
      setKnockedOutId((prev) => {
        const next = id === null || prev === id ? null : id;
        if (shortestPath) {
          const updated = computeShortestPath(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, pathFrom, pathTo, {
            canon,
            knockedOutId: next,
          });
          setShortestPath(updated);
        }
        if (next) {
          const impact = computeKnockoutImpact(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, next);
          trackEvent("atlas_knockout_toggle", { node_id: next, impact_percent: impact.impactPercent });
        }
        return next;
      });
    },
    [canon, pathFrom, pathTo, shortestPath]
  );

  const runShortestPath = useCallback(
    (fromOverride?: string, toOverride?: string) => {
      const f = fromOverride ?? pathFrom;
      const to = toOverride ?? pathTo;
      if (fromOverride) setPathFrom(fromOverride);
      if (toOverride) setPathTo(toOverride);
      const p = computeShortestPath(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, f, to, {
        canon,
        knockedOutId,
      });
      setShortestPath(p);
      trackEvent("atlas_shortest_path", {
        from_id: f,
        to_id: to,
        hops: p ? Math.max(0, p.length - 1) : 0,
      });
    },
    [canon, knockedOutId, pathFrom, pathTo]
  );

  const clearShortestPath = useCallback(() => setShortestPath(null), []);

  const setTimeCutoff = useCallback(
    (y: number) => {
      stopTimePlay();
      setTimeCutoffState(y);
    },
    [stopTimePlay]
  );

  const startHistoryUnfold = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTimeCutoffState(2000);
      return;
    }
    stopTimePlay();
    setTimeCutoffState(-1400);
    setTimePlaying(true);
    timerRef.current = setInterval(() => {
      setTimeCutoffState((cur) => {
        const next = cur + 40;
        if (next >= 2000) {
          stopTimePlay();
          return 2000;
        }
        return next;
      });
    }, 70);
  }, [stopTimePlay]);

  // Automatically begin with the 3,500-year history unfolding animation on first entry to Full Atlas
  useEffect(() => {
    if (!hydratedRef.current || hasAutoUnfoldedRef.current) return;
    if (typeof window === "undefined" || window.location.pathname !== "/") return;
    if (guideOpen || simpleMode || lens !== "atlas" || engine !== "circos") return;
    if (selectedNodeId || selectedLinkId || shortestPath || tourActive) {
      hasAutoUnfoldedRef.current = true;
      return;
    }
    hasAutoUnfoldedRef.current = true;
    const delayId = setTimeout(() => {
      startHistoryUnfold();
    }, 180);
    return () => clearTimeout(delayId);
  }, [guideOpen, simpleMode, lens, engine, selectedNodeId, selectedLinkId, shortestPath, tourActive, startHistoryUnfold]);

  const toggleTimePlay = useCallback(() => {
    if (timePlaying) {
      stopTimePlay();
      return;
    }
    setTimeCutoffState((prev) => (prev >= 1960 ? -1400 : prev));
    setTimePlaying(true);
    timerRef.current = setInterval(() => {
      setTimeCutoffState((cur) => {
        const next = cur + 60;
        if (next >= 2000) {
          stopTimePlay();
          return 2000;
        }
        return next;
      });
    }, 90);
  }, [stopTimePlay, timePlaying]);

  const applyTourStep = useCallback(
    (stepIndex: number) => {
      const stop = KNOWLEDGE_GRAPH.tourStops[stepIndex];
      if (!stop) return;
      setTourStep(stepIndex);
      if (stop.type === "node") {
        setShortestPath(null);
        setSelectedNodeId(stop.target);
        setSelectedLinkId(null);
      } else {
        setSelectedNodeId(null);
        setSelectedLinkId(null);
        runShortestPath(stop.from, stop.to);
      }
    },
    [runShortestPath]
  );

  const startTour = useCallback(() => {
    setGuideOpen(false);
    setLens("atlas");
    setEngine("circos");
    setKnockedOutId(null);
    setEraFilter(null);
    setLifeTheme("all");
    setTimeCutoff(2000);
    setDailyVisible(false);
    setTourActive(true);
    applyTourStep(0);
  }, [applyTourStep, setTimeCutoff]);

  const stopTour = useCallback(() => {
    setTourActive(false);
  }, []);

  const openReadingPassage = useCallback((passageId: string) => {
    setActivePassageId(passageId);
    setLens("reading");
    setSelectedNodeId(null);
    setSelectedLinkId(null);
  }, []);

  const resetExplored = useCallback(() => {
    setExploredIds([]);
  }, []);

  const exportObsidianNotes = useCallback(() => {
    const md = buildObsidianMarkdown({
      exploredIds,
      nodes: visibleNodes,
      edges: visibleEdges,
      shortestPath,
      lang,
      canon,
    });
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logos-atlas-study-notes-${lang}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    trackEvent("export_trigger", { format: "obsidian_md" });
  }, [exploredIds, visibleNodes, visibleEdges, shortestPath, lang, canon]);

  const value: AtlasContextValue = {
    lang,
    theme,
    canon,
    simpleMode,
    lens,
    engine,
    arcFilter,
    eraFilter,
    lifeTheme,
    timeCutoff,
    timePlaying,
    selectedNodeId,
    selectedLinkId,
    knockedOutId,
    shortestPath,
    pathFrom,
    pathTo,
    pathBarOpen,
    guideOpen,
    cmdOpen,
    compassOpen,
    challengeOpen,
    askOpen,
    trailOpen,
    dailyVisible,
    tourActive,
    tourStep,
    activePassageId,
    exploredIds,
    visibleNodes,
    visibleEdges,
    pageRanks,
    knockoutImpact,
    eraColors,
    toggleLang: () => setLang((p) => (p === "ka" ? "en" : "ka")),
    toggleTheme: () => setTheme((p) => (p === "dark" ? "light" : "dark")),
    toggleCanon,
    setSimpleMode,
    setLens,
    setEngine,
    setArcFilter,
    toggleEraFilter: (era) => setEraFilter((p) => (p === era ? null : era)),
    setLifeTheme,
    setTimeCutoff,
    toggleTimePlay,
    startHistoryUnfold,
    selectNode,
    selectLink,
    closeDrawer,
    toggleKnockout,
    setPathFrom,
    setPathTo,
    setPathBarOpen,
    runShortestPath,
    clearShortestPath,
    setGuideOpen,
    setCmdOpen,
    setCompassOpen,
    setChallengeOpen,
    setAskOpen,
    setTrailOpen,
    setDailyVisible,
    startTour,
    stopTour,
    goTourStep: applyTourStep,
    openReadingPassage,
    isNodeInLifeTheme,
    resetExplored,
    exportObsidianNotes,
  };

  return <AtlasContext.Provider value={value}>{children}</AtlasContext.Provider>;
}

export function useAtlas(): AtlasContextValue {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error("useAtlas must be used inside AtlasProvider");
  return ctx;
}
