"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import {
  ROTUNDA_SHELF_RADIUS,
  TIER_CAMERA_TARGETS,
  computeLibrary3DBookPlacements,
  type Library3DBookPlacement,
} from "@/domain/library3dLayout";
import {
  CINEMA_TOUR_ACTS,
  CINEMA_TOUR_DURATION_SEC,
  ROTUNDA_INTERACTIVE_ARTIFACTS,
  type RotundaInteractiveArtifact,
} from "@/domain/library3dArtifacts";
import { getDailyLectionary } from "@/domain/dailyLectionary";
import { ALL_CHAPTER_COMMENTARIES } from "@/data/knowledge/bible-verse-commentaries";

type BookJsonMap = Record<string, Record<string, string>>;
const bookTextCache = new Map<string, BookJsonMap>();

/** High-contrast Carrara marble & obsidian inlaid floor (Pantheon / Library of Babel feel) */
function createInlaidMarbleFloorTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    // Warm sunlit travertine cream base
    const baseGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
    baseGrad.addColorStop(0, "#E7DFCF");
    baseGrad.addColorStop(0.45, "#CFC5B2");
    baseGrad.addColorStop(0.82, "#ACA290");
    baseGrad.addColorStop(1, "#7B7366");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, size, size);

    // Alternating dark-slate & cream marble radial checkerboard tiles
    const rings = [88, 152, 224, 302, 384, 468];
    for (let rIdx = 0; rIdx < rings.length - 1; rIdx++) {
      const rIn = rings[rIdx];
      const rOut = rings[rIdx + 1];
      const segs = 24;
      for (let s = 0; s < segs; s++) {
        if ((rIdx + s) % 2 === 0) continue;
        const a0 = (s / segs) * Math.PI * 2;
        const a1 = ((s + 1) / segs) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, a0, a1);
        ctx.arc(cx, cy, rIn, a1, a0, true);
        ctx.closePath();
        ctx.fillStyle = "rgba(38, 35, 31, 0.72)";
        ctx.fill();
      }
    }

    // Subtle organic marble veins
    for (let i = 0; i < 60; i++) {
      ctx.beginPath();
      let x = Math.random() * size;
      let y = Math.random() * size;
      ctx.moveTo(x, y);
      for (let step = 0; step < 8; step++) {
        x += (Math.random() - 0.5) * 90;
        y += (Math.random() - 0.5) * 90;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        i % 2 === 0 ? "rgba(255,250,240,0.14)" : "rgba(60,52,42,0.12)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Crisp antique brass inlay rings
    rings.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = idx % 2 === 0 ? "#C9A55A" : "rgba(255,248,235,0.4)";
      ctx.lineWidth = idx % 2 === 0 ? 4 : 1.5;
      ctx.stroke();
    });

    // Central 12-point compass medallion in cream + brass
    ctx.beginPath();
    ctx.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx.fillStyle = "#26231F";
    ctx.fill();
    ctx.strokeStyle = "#D4AF6A";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 12; i++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(11, -48);
      ctx.lineTo(0, -82);
      ctx.lineTo(-11, -48);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? "#D4AF6A" : "#EAE2D2";
      ctx.fill();
    }
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Sunlit Carrara Fluted White Marble Texture (albedo + bump) */
function createCarraraMarbleTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");

  if (ctx && bCtx) {
    ctx.fillStyle = "#E9E2D4";
    ctx.fillRect(0, 0, size, size);
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);

    // Delicate grey-gold Carrara marble veining
    for (let i = 0; i < 42; i++) {
      ctx.beginPath();
      let x = Math.random() * size;
      let y = Math.random() * size;
      ctx.moveTo(x, y);
      for (let s = 0; s < 6; s++) {
        x += (Math.random() - 0.5) * 85;
        y += 30 + Math.random() * 55;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        i % 3 === 0 ? "rgba(176, 152, 112, 0.16)" : "rgba(110, 104, 96, 0.14)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // 20 sculpted classical flutes (both shading + real bump depth)
    const fluteW = size / 20;
    for (let x = 0; x < size; x += fluteW) {
      const g = ctx.createLinearGradient(x, 0, x + fluteW, 0);
      g.addColorStop(0, "rgba(75, 68, 58, 0.28)");
      g.addColorStop(0.2, "rgba(255, 252, 245, 0.18)");
      g.addColorStop(0.55, "rgba(255, 252, 245, 0.26)");
      g.addColorStop(0.85, "rgba(115, 106, 94, 0.18)");
      g.addColorStop(1, "rgba(75, 68, 58, 0.28)");
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, fluteW, size);

      const bg = bCtx.createLinearGradient(x, 0, x + fluteW, 0);
      bg.addColorStop(0, "#FFFFFF");
      bg.addColorStop(0.15, "#303030");
      bg.addColorStop(0.5, "#101010");
      bg.addColorStop(0.85, "#303030");
      bg.addColorStop(1, "#FFFFFF");
      bCtx.fillStyle = bg;
      bCtx.fillRect(x, 0, fluteW, size);
    }
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

/** Sunlit Coffered Pantheon Dome Texture with Warm Gold Rosettes */
function createSunlitDomeTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#E9DEC8");
    grad.addColorStop(0.28, "#C7B89E");
    grad.addColorStop(0.68, "#8F826E");
    grad.addColorStop(1, "#544C41");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const cols = 16;
    const rows = 5;
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw;
        const y = r * rh;
        // Stepped recessed coffer
        ctx.fillStyle = "rgba(42, 36, 28, 0.34)";
        ctx.fillRect(x + 7, y + 7, cw - 14, rh - 14);
        ctx.strokeStyle = "#D4AF6A";
        ctx.lineWidth = 2.2;
        ctx.strokeRect(x + 7, y + 7, cw - 14, rh - 14);

        ctx.fillStyle = "rgba(25, 21, 16, 0.36)";
        ctx.fillRect(x + 15, y + 15, cw - 30, rh - 30);
        ctx.strokeStyle = "rgba(212,175,106,0.45)";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x + 15, y + 15, cw - 30, rh - 30);

        // Golden rosette boss
        ctx.beginPath();
        ctx.arc(x + cw / 2, y + rh / 2, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#E5C176";
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createBookSpineTexture(code: string, baseColor: string): THREE.CanvasTexture {
  const w = 128;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#0C0A09");
    grad.addColorStop(0.16, baseColor);
    grad.addColorStop(0.5, baseColor);
    grad.addColorStop(0.84, baseColor);
    grad.addColorStop(1, "#0C0A09");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.09)";
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    ctx.fillStyle = "#E2BE74";
    [36, 56, 452, 472].forEach((y) => {
      ctx.fillRect(10, y, w - 20, 7);
    });

    ctx.save();
    ctx.translate(w / 2, 126);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = "#E8C780";
    ctx.lineWidth = 3.2;
    ctx.strokeRect(-11, -11, 22, 22);
    ctx.restore();

    ctx.save();
    ctx.translate(w / 2, h / 2 + 24);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#FAF2E1";
    ctx.font = "700 36px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(code, 0, 0);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Sculpted Classical Column Profile via LatheGeometry (Attic base + entasis shaft + capital) */
function createClassicalColumnGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.56, 0.0),
    new THREE.Vector2(0.56, 0.36),
    new THREE.Vector2(0.49, 0.42),
    new THREE.Vector2(0.52, 0.52), // lower torus
    new THREE.Vector2(0.44, 0.62), // scotia
    new THREE.Vector2(0.48, 0.72), // upper torus
    new THREE.Vector2(0.38, 0.84), // shaft base
    new THREE.Vector2(0.36, 5.2),  // gentle entasis swell
    new THREE.Vector2(0.32, 9.85), // shaft neck
    new THREE.Vector2(0.37, 9.95), // astragal
    new THREE.Vector2(0.54, 10.28), // echinus flare
    new THREE.Vector2(0.6, 10.42),  // abacus
    new THREE.Vector2(0.6, 10.65),
    new THREE.Vector2(0.01, 10.65),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

export function SacredLibrary3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const placements = useMemo(() => computeLibrary3DBookPlacements(), []);

  const [lang, setLang] = useState<"ka" | "en">("ka");
  const [hoveredBook, setHoveredBook] = useState<Library3DBookPlacement | null>(null);
  const [hoveredArtifact, setHoveredArtifact] = useState<RotundaInteractiveArtifact | null>(null);
  const [selectedArtifact, setSelectedArtifact] = useState<RotundaInteractiveArtifact | null>(null);
  const [openBook, setOpenBook] = useState<Library3DBookPlacement | null>(null);
  const [catalogueOpen, setCatalogueOpen] = useState<boolean>(false);
  const [catalogueTier, setCatalogueTier] = useState<"ALL" | "OT" | "DC" | "NT">("ALL");
  const [catalogueQuery, setCatalogueQuery] = useState<string>("");
  const [activeWing, setActiveWing] = useState<"center" | "OT" | "DC" | "NT">("center");
  const [hudState, setHudState] = useState({ headingDeg: 0, camX: 0, camZ: 0 });
  const [audioOn, setAudioOn] = useState<boolean>(false);
  const [atmosphere, setAtmosphere] = useState<"day" | "vespers">("day");
  const [tourActive, setTourActive] = useState<boolean>(false);
  const [tourSec, setTourSec] = useState<number>(0);
  const [modelProgress, setModelProgress] = useState<number>(0);
  const [modelReady, setModelReady] = useState<boolean>(false);

  const atmosphereRef = useRef<"day" | "vespers">("day");
  atmosphereRef.current = atmosphere;
  const tourActiveRef = useRef<boolean>(false);
  tourActiveRef.current = tourActive;
  const tourStartMsRef = useRef<number>(0);
  const tourLastActIdRef = useRef<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioGainRef = useRef<GainNode | null>(null);

  const [chapterNum, setChapterNum] = useState<number>(1);
  const [bookData, setBookData] = useState<BookJsonMap | null>(null);
  const [loadingBook, setLoadingBook] = useState<boolean>(false);

  // Cinematic Entry Glide: starts elevated looking up toward sunlit oculus & golden astrolabe
  const cameraTargetRef = useRef({
    x: 0,
    y: 2.55,
    z: 0.6,
    yaw: 0,
    pitch: 0.14,
    fov: 58,
  });
  const cameraCurrentRef = useRef({
    x: 0,
    y: 3.8,
    z: 5.8,
    yaw: -0.22,
    pitch: 0.36,
    fov: 64,
  });
  const keysPressedRef = useRef<Set<string>>(new Set());
  const openBookRef = useRef<Library3DBookPlacement | null>(null);
  openBookRef.current = openBook;
  const selectedArtifactRef = useRef<RotundaInteractiveArtifact | null>(null);
  selectedArtifactRef.current = selectedArtifact;
  const rebuildArcsRef = useRef<((artifact: RotundaInteractiveArtifact | null) => void) | null>(
    null
  );
  const dailyLectionary = useMemo(() => getDailyLectionary(), []);

  const toggleCathedralAudio = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!audioOn) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 420;
        filter.connect(master);

        [73.42, 110.0, 146.83, 220.0].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.value = freq;
          const g = ctx.createGain();
          g.gain.value = idx === 0 ? 0.22 : 0.09;
          osc.connect(g);
          g.connect(filter);
          osc.start();
        });

        audioCtxRef.current = ctx;
        audioGainRef.current = master;
      }
      if (audioCtxRef.current.state === "suspended") {
        void audioCtxRef.current.resume();
      }
      audioGainRef.current?.gain.setTargetAtTime(0.085, audioCtxRef.current.currentTime, 0.6);
      setAudioOn(true);
    } else {
      if (audioCtxRef.current && audioGainRef.current) {
        audioGainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.4);
      }
      setAudioOn(false);
    }
  }, [audioOn]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) void audioCtxRef.current.close();
    };
  }, []);

  const stopTour = useCallback(() => {
    setTourActive(false);
    tourLastActIdRef.current = null;
  }, []);

  const toggleCinemaTour = useCallback(() => {
    if (tourActiveRef.current) {
      stopTour();
      return;
    }
    setOpenBook(null);
    setCatalogueOpen(false);
    setSelectedArtifact(null);
    rebuildArcsRef.current?.(null);
    tourStartMsRef.current = performance.now();
    tourLastActIdRef.current = null;
    setTourSec(0);
    setTourActive(true);
  }, [stopTour]);

  const flyToWing = useCallback((wing: "center" | "OT" | "DC" | "NT") => {
    stopTour();
    setActiveWing(wing);
    const t = TIER_CAMERA_TARGETS[wing];
    if (wing === "center") {
      cameraTargetRef.current.x = 0;
      cameraTargetRef.current.z = 0.6;
      cameraTargetRef.current.y = 2.55;
      cameraTargetRef.current.yaw = t.yawRad;
      cameraTargetRef.current.pitch = 0.16;
      cameraTargetRef.current.fov = 60;
    } else {
      const dist = 5.6;
      cameraTargetRef.current.x = Math.sin(t.yawRad) * dist;
      cameraTargetRef.current.z = -Math.cos(t.yawRad) * dist;
      cameraTargetRef.current.y = 2.4;
      cameraTargetRef.current.yaw = t.yawRad;
      cameraTargetRef.current.pitch = -0.02;
      cameraTargetRef.current.fov = 52;
    }
  }, []);

  const selectBookToOpen = useCallback(
    (placement: Library3DBookPlacement, initialChapter = 1) => {
      setCatalogueOpen(false);
      setSelectedArtifact(null);
      rebuildArcsRef.current?.(null);
      const dist = 7.4;
      cameraTargetRef.current.x = Math.sin(placement.angleRad) * dist;
      cameraTargetRef.current.z = -Math.cos(placement.angleRad) * dist;
      cameraTargetRef.current.y = Math.max(2.0, placement.y);
      cameraTargetRef.current.yaw = placement.angleRad;
      cameraTargetRef.current.pitch = 0;
      cameraTargetRef.current.fov = 44;
      setActiveWing(placement.tier);
      setOpenBook(placement);
      setChapterNum(initialChapter);
    },
    []
  );

  const selectArtifact = useCallback(
    (artifact: RotundaInteractiveArtifact) => {
      setCatalogueOpen(false);
      if (artifact.kind === "codex") {
        // Open today's real Georgian Orthodox Daily Lectionary Gospel directly!
        const match =
          placements.find((p) => p.book.code === dailyLectionary.gospel.bookCode) ??
          placements.find((p) => p.book.code === "JHN") ??
          placements[0];
        if (match) {
          selectBookToOpen(match, dailyLectionary.gospel.chapter);
          return;
        }
      }

      setSelectedArtifact(artifact);
      rebuildArcsRef.current?.(artifact);

      // Glide camera toward the bust/globe so both the sculpture and its glowing golden light arcs are framed!
      const r = Math.hypot(artifact.x, artifact.z);
      if (r > 0.5) {
        const inwardScale = Math.max(0.15, (r - 4.0) / r);
        cameraTargetRef.current.x = artifact.x * inwardScale;
        cameraTargetRef.current.z = artifact.z * inwardScale;
        cameraTargetRef.current.y = 2.35;
        cameraTargetRef.current.yaw = Math.atan2(
          artifact.x - cameraTargetRef.current.x,
          -(artifact.z - cameraTargetRef.current.z)
        );
        cameraTargetRef.current.pitch = 0.04;
        cameraTargetRef.current.fov = 56;
      }
    },
    [dailyLectionary.gospel.bookCode, dailyLectionary.gospel.chapter, placements, selectBookToOpen]
  );

  const clearSelectedArtifact = useCallback(() => {
    setSelectedArtifact(null);
    rebuildArcsRef.current?.(null);
  }, []);

  const closeBook = useCallback(() => {
    setOpenBook(null);
    cameraTargetRef.current.fov = 54;
  }, []);

  useEffect(() => {
    if (!openBook) {
      setBookData(null);
      return;
    }
    const code = openBook.book.code;
    const cached = bookTextCache.get(code);
    if (cached) {
      setBookData(cached);
      setLoadingBook(false);
      return;
    }
    let cancelled = false;
    setLoadingBook(true);
    fetch(`/bible/ka/${code}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json: BookJsonMap | null) => {
        if (cancelled) return;
        if (json) {
          bookTextCache.set(code, json);
          setBookData(json);
        } else {
          setBookData(null);
        }
      })
      .catch(() => {
        if (!cancelled) setBookData(null);
      })
      .finally(() => {
        if (!cancelled) setLoadingBook(false);
      });
    return () => {
      cancelled = true;
    };
  }, [openBook]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        if (e.key === "Escape") setCatalogueOpen(false);
        return;
      }
      if (e.key === "Escape") {
        if (tourActiveRef.current) stopTour();
        else if (openBookRef.current) closeBook();
        else if (selectedArtifactRef.current) clearSelectedArtifact();
        else if (catalogueOpen) setCatalogueOpen(false);
        return;
      }
      if (e.key.toLowerCase() === "v" && !openBookRef.current) {
        setAtmosphere((m) => (m === "day" ? "vespers" : "day"));
        return;
      }
      if (e.key.toLowerCase() === "t" && !openBookRef.current) {
        toggleCinemaTour();
        return;
      }
      if (e.key.toLowerCase() === "b" && !openBookRef.current) {
        e.preventDefault();
        setCatalogueOpen((v) => !v);
        return;
      }
      if (!openBookRef.current && !catalogueOpen) {
        const lower = e.key.toLowerCase();
        if (lower === "0") flyToWing("center");
        else if (lower === "1") flyToWing("OT");
        else if (lower === "2") flyToWing("DC");
        else if (lower === "3") flyToWing("NT");
        else if (
          ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(lower)
        ) {
          keysPressedRef.current.add(lower);
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysPressedRef.current.delete(e.key.toLowerCase());
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [catalogueOpen, clearSelectedArtifact, closeBook, flyToWing, stopTour, toggleCinemaTour]);

  // === CINEMATIC THREE.JS + UNREAL BLOOM POST-PROCESSING PIPELINE ===
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#DCE8F4");

    const camera = new THREE.PerspectiveCamera(62, width / height, 0.1, 140);
    camera.position.set(0, 3.2, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    // Post-Processing: RenderPass -> restrained UnrealBloomPass -> OutputPass
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.24, // subtle cinema glow on lanterns & sunlit oculus only
      0.55,
      0.92
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    // PBR Environment Map for real-time gold/bronze reflections & 77 interactive volumes
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.85;

    // Warm interior lighting for the 77 interactive books & metallic brass elements
    const hemiLight = new THREE.HemisphereLight("#FFF6E5", "#3A2C1E", 1.15);
    scene.add(hemiLight);

    const sunDirLight = new THREE.DirectionalLight("#FFEAD0", 1.65);
    sunDirLight.position.set(6, 20, 5);
    scene.add(sunDirLight);

    const brassMat = new THREE.MeshStandardMaterial({
      color: "#DDB86B",
      roughness: 0.18,
      metalness: 0.94,
    });
    const bloomLanternMat = new THREE.MeshStandardMaterial({
      color: "#FFF6E2",
      emissive: "#FFD88E",
      emissiveIntensity: 2.1,
      roughness: 0.15,
    });

    // === 1. SUNLIT SKY DOME (Visible through 12 open clerestory windows & Pantheon oculus) ===
    const skyCanvas = document.createElement("canvas");
    skyCanvas.width = 512;
    skyCanvas.height = 512;
    const sctx = skyCanvas.getContext("2d");
    if (sctx) {
      const grad = sctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0.0, "#7FAEE0");
      grad.addColorStop(0.32, "#C4DCF2");
      grad.addColorStop(0.54, "#FBF1DC");
      grad.addColorStop(0.75, "#E9D9BE");
      grad.addColorStop(1.0, "#C7B69B");
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 512, 512);
    }
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(52, 32, 24),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide })
    );
    scene.add(skyDome);

    // Starlit Byzantine Vespers Night Sky Dome (Crossfades in smoothly during Vespers mode)
    const nightCanvas = document.createElement("canvas");
    nightCanvas.width = 1024;
    nightCanvas.height = 512;
    const nctx = nightCanvas.getContext("2d");
    if (nctx) {
      const ng = nctx.createLinearGradient(0, 0, 0, 512);
      ng.addColorStop(0.0, "#03050E");
      ng.addColorStop(0.45, "#090F22");
      ng.addColorStop(0.78, "#161B2E");
      ng.addColorStop(1.0, "#1B1612");
      nctx.fillStyle = ng;
      nctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 650; i++) {
        const sx = ((i * 197.3) % 1024);
        const sy = ((i * 89.7) % 360);
        const sr = i % 11 === 0 ? 1.8 : i % 3 === 0 ? 1.1 : 0.7;
        nctx.fillStyle =
          i % 7 === 0 ? "rgba(255, 224, 158, 0.92)" : "rgba(220, 234, 255, 0.8)";
        nctx.beginPath();
        nctx.arc(sx, sy, sr, 0, Math.PI * 2);
        nctx.fill();
      }
    }
    const nightSkyTex = new THREE.CanvasTexture(nightCanvas);
    nightSkyTex.colorSpace = THREE.SRGBColorSpace;
    const nightSkyMat = new THREE.MeshBasicMaterial({
      map: nightSkyTex,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const nightSkyDome = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 24), nightSkyMat);
    scene.add(nightSkyDome);

    // Warm flickering Vespers candlelight point light
    const vespersCandleLight = new THREE.PointLight("#FFAE52", 0, 26, 1.4);
    vespersCandleLight.position.set(0, 5.2, 0);
    scene.add(vespersCandleLight);

    // === 2. BLENDER 5.3 CYCLES-BAKED PANTHEON ROTUNDA (.glb) ===
    const gltfLoader = new GLTFLoader();
    let loadedModelRoot: THREE.Group | null = null;
    const bakedTintMaterials: THREE.MeshBasicMaterial[] = [];
    gltfLoader.load(
      "/models/logos-rotunda.glb",
      (gltf) => {
        loadedModelRoot = gltf.scene;
        loadedModelRoot.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const mat = child.material;
            if (mat && "map" in mat && mat.map) {
              mat.map.anisotropy = renderer.capabilities.getMaxAnisotropy();
            }
            if (mat instanceof THREE.MeshBasicMaterial) {
              bakedTintMaterials.push(mat);
            }
          }
        });
        scene.add(loadedModelRoot);
        setModelProgress(100);
        setModelReady(true);
      },
      (evt) => {
        if (evt.total > 0) {
          setModelProgress(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
        }
      },
      () => {
        setModelReady(true);
      }
    );

    // Volumetric Sunbeam Cone pouring from the open Pantheon Oculus
    const godRayMat = new THREE.MeshBasicMaterial({
      color: "#FFE8BE",
      transparent: true,
      opacity: 0.036,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const godRay = new THREE.Mesh(new THREE.ConeGeometry(5.6, 18.8, 48, 1, true), godRayMat);
    godRay.position.set(0, 9.4, 0);
    scene.add(godRay);

    // Nested Rotating Golden Armillary Astrolabe floating above the central octagonal marble pedestal
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.set(0, 3.15, 0);
    const astroRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.026, 14, 64), brassMat);
    const astroRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.022, 14, 64), brassMat);
    astroRing2.rotation.x = Math.PI / 3;
    const astroRing3 = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.018, 14, 64), brassMat);
    astroRing3.rotation.y = Math.PI / 3;
    const astroCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 1), bloomLanternMat);
    astrolabeGroup.add(astroRing1, astroRing2, astroRing3, astroCore);
    scene.add(astrolabeGroup);

    // === 7. ALL 77 INTERACTIVE HERO BIBLE VOLUMES ===
    const spineTextures: THREE.CanvasTexture[] = [];
    const bookMeshes: Array<{
      mesh: THREE.Mesh;
      placement: Library3DBookPlacement;
      basePos: THREE.Vector3;
      inwardDir: THREE.Vector3;
      currentPull: number;
    }> = [];

    const pageEdgeMat = new THREE.MeshStandardMaterial({
      color: "#F3E8D1",
      roughness: 0.8,
      metalness: 0.02,
    });

    for (const p of placements) {
      const spineTex = createBookSpineTexture(p.book.code, p.spineColor);
      spineTextures.push(spineTex);

      const coverMat = new THREE.MeshStandardMaterial({
        color: p.spineColor,
        roughness: 0.48,
        metalness: 0.16,
      });
      const spineMat = new THREE.MeshStandardMaterial({
        map: spineTex,
        roughness: 0.34,
        metalness: 0.34,
      });

      const geo = new THREE.BoxGeometry(p.thickness, p.height, 0.48);
      const mesh = new THREE.Mesh(geo, [
        coverMat,
        coverMat,
        pageEdgeMat,
        pageEdgeMat,
        spineMat,
        coverMat,
      ]);
      const shelfScale = 11.92 / ROTUNDA_SHELF_RADIUS;
      const bx = p.x * shelfScale;
      const bz = p.z * shelfScale;
      mesh.position.set(bx, p.y, bz);
      mesh.rotation.y = p.rotY;
      mesh.userData = { placement: p };

      scene.add(mesh);

      const basePos = new THREE.Vector3(bx, p.y, bz);
      const inwardDir = new THREE.Vector3(-bx, 0, -bz).normalize();
      bookMeshes.push({ mesh, placement: p, basePos, inwardDir, currentPull: 0 });
    }

    // === 8. SUNLIT GOLDEN DUST MOTES ===
    const dustCount = 280;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = Math.random() * 11;
      const a = Math.random() * Math.PI * 2;
      dustPositions[i * 3] = Math.cos(a) * r;
      dustPositions[i * 3 + 1] = 1.0 + Math.random() * 15.5;
      dustPositions[i * 3 + 2] = Math.sin(a) * r;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: "#FFF0CE",
      size: 0.055,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // === 9. INTERACTIVE 3D MUSEUM ARTIFACTS (6 MARBLE BUSTS + 2 CELESTIAL GLOBES + CENTRAL CODEX) ===
    const artifactColliders: THREE.Mesh[] = [];
    const artifactHalos: Array<{
      artifact: RotundaInteractiveArtifact;
      ring: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
    }> = [];

    const invisibleHitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    for (const art of ROTUNDA_INTERACTIVE_ARTIFACTS) {
      const hitGeo = new THREE.CylinderGeometry(art.hitRadius, art.hitRadius, art.hitHeight, 14);
      const hitMesh = new THREE.Mesh(hitGeo, invisibleHitMat);
      hitMesh.position.set(art.x, art.hitHeight * 0.5, art.z);
      hitMesh.userData = { artifact: art };
      scene.add(hitMesh);
      artifactColliders.push(hitMesh);

      const haloRadius = art.kind === "codex" ? 1.46 : art.kind === "globe" ? 0.56 : 0.52;
      const haloMat = new THREE.MeshBasicMaterial({
        color: art.accentHex,
        transparent: true,
        opacity: art.kind === "codex" ? 0.34 : 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const haloRing = new THREE.Mesh(
        new THREE.RingGeometry(haloRadius - 0.045, haloRadius, 40),
        haloMat
      );
      haloRing.rotation.x = -Math.PI / 2;
      haloRing.position.set(art.x, 0.025, art.z);
      scene.add(haloRing);
      artifactHalos.push({ artifact: art, ring: haloRing, mat: haloMat });
    }

    // === 10. 3D GLOWING GOLDEN BEZIER LIGHT ARCS (SCULPTURE -> LINKED BIBLE VOLUMES) ===
    const lightArcsGroup = new THREE.Group();
    scene.add(lightArcsGroup);
    const activeArcPulses: Array<{
      curve: THREE.QuadraticBezierCurve3;
      orb: THREE.Mesh;
      phase: number;
    }> = [];

    const clearLightArcs = () => {
      while (lightArcsGroup.children.length > 0) {
        const ch = lightArcsGroup.children[0];
        lightArcsGroup.remove(ch);
        if (ch instanceof THREE.Mesh) {
          ch.geometry.dispose();
          if (Array.isArray(ch.material)) ch.material.forEach((m) => m.dispose());
          else ch.material.dispose();
        }
      }
      activeArcPulses.length = 0;
    };

    const rebuildLightArcs = (artifact: RotundaInteractiveArtifact | null) => {
      clearLightArcs();
      if (!artifact) return;

      const start = new THREE.Vector3(artifact.x, artifact.arcOriginY, artifact.z);
      const color = new THREE.Color(artifact.accentHex);

      artifact.linkedBookCodes.forEach((code, idx) => {
        const targetBook = bookMeshes.find((b) => b.placement.book.code === code);
        if (!targetBook) return;
        const end = targetBook.basePos.clone().addScaledVector(targetBook.inwardDir, 0.48);
        const mid = start.clone().lerp(end, 0.5);
        mid.y = Math.max(start.y, end.y) + 2.2 + (idx % 3) * 0.55;

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.024, 8, false);
        const tubeMat = new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        lightArcsGroup.add(new THREE.Mesh(tubeGeo, tubeMat));

        // Animated luminous light pulse traveling along the arc toward the Bible volume!
        const orbGeo = new THREE.SphereGeometry(0.085, 12, 12);
        const orbMat = new THREE.MeshStandardMaterial({
          color: "#FFF9E8",
          emissive: color,
          emissiveIntensity: 3.2,
          roughness: 0.1,
        });
        const orb = new THREE.Mesh(orbGeo, orbMat);
        lightArcsGroup.add(orb);
        activeArcPulses.push({ curve, orb, phase: (idx * 0.27) % 1 });
      });
    };
    rebuildArcsRef.current = rebuildLightArcs;

    // === POINTER DRAG + RAYCASTING ===
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPointer = { x: 0, y: 0 };
    let hoveredIndex = -1;
    let hoveredArtifactId: string | null = null;

    const updatePointerNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (openBookRef.current) return;
      isDragging = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      lastPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerNdc(e.clientX, e.clientY);
      if (isDragging && !openBookRef.current) {
        const dx = e.clientX - lastPointer.x;
        const dy = e.clientY - lastPointer.y;
        lastPointer = { x: e.clientX, y: e.clientY };
        if (tourActiveRef.current && Math.hypot(dx, dy) > 2) {
          stopTour();
        }
        cameraTargetRef.current.yaw -= dx * 0.0042;
        cameraTargetRef.current.pitch = Math.max(
          -0.36,
          Math.min(0.68, cameraTargetRef.current.pitch + dy * 0.0032)
        );
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist < 6 && !openBookRef.current) {
        updatePointerNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(pointer, camera);
        const bookHits = raycaster.intersectObjects(
          bookMeshes.map((b) => b.mesh),
          false
        );
        if (bookHits.length > 0) {
          const hitPlacement = bookHits[0].object.userData?.placement as
            | Library3DBookPlacement
            | undefined;
          if (hitPlacement) {
            selectBookToOpen(hitPlacement);
            return;
          }
        }
        const artHits = raycaster.intersectObjects(artifactColliders, false);
        if (artHits.length > 0) {
          const hitArt = artHits[0].object.userData?.artifact as
            | RotundaInteractiveArtifact
            | undefined;
          if (hitArt) selectArtifact(hitArt);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (openBookRef.current) return;
      cameraTargetRef.current.fov = Math.max(
        34,
        Math.min(68, cameraTargetRef.current.fov + e.deltaY * 0.025)
      );
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // === ANIMATION LOOP ===
    let rafId = 0;
    let frameTick = 0;
    let atmosphereMix = 0;
    const dayTint = new THREE.Color("#FFFFFF");
    const vespersTint = new THREE.Color("#7E5D40");
    const dayRayColor = new THREE.Color("#FFE8BE");
    const vespersRayColor = new THREE.Color("#A8C5F0");
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      frameTick++;

      const cur = cameraCurrentRef.current;
      const tgt = cameraTargetRef.current;

      // Smooth Day <-> Vespers Candlelit Atmosphere Transition
      const targetAtmos = atmosphereRef.current === "vespers" ? 1 : 0;
      atmosphereMix += (targetAtmos - atmosphereMix) * 0.045;
      nightSkyMat.opacity = atmosphereMix;
      nightSkyDome.rotation.y += 0.00018;
      for (const bm of bakedTintMaterials) {
        bm.color.lerpColors(dayTint, vespersTint, atmosphereMix);
      }
      renderer.toneMappingExposure = 1.04 - atmosphereMix * 0.16;
      bloomPass.strength = 0.24 + atmosphereMix * 0.42;
      bloomPass.threshold = 0.92 - atmosphereMix * 0.2;
      hemiLight.intensity = 1.15 - atmosphereMix * 0.58;
      sunDirLight.intensity = 1.65 - atmosphereMix * 1.15;
      vespersCandleLight.intensity =
        atmosphereMix * (26 + Math.sin(frameTick * 0.09) * 3.5 + Math.cos(frameTick * 0.17) * 2.0);
      godRayMat.color.lerpColors(dayRayColor, vespersRayColor, atmosphereMix);
      godRayMat.opacity = 0.036 + atmosphereMix * 0.022;

      // 60-Second Choreographed Cinema Tour Autopilot
      if (tourActiveRef.current && !openBookRef.current) {
        const elapsed = (performance.now() - tourStartMsRef.current) / 1000;
        if (elapsed >= CINEMA_TOUR_DURATION_SEC) {
          stopTour();
          rebuildArcsRef.current?.(null);
          setSelectedArtifact(null);
        } else {
          const act =
            CINEMA_TOUR_ACTS.find((a) => elapsed >= a.startSec && elapsed < a.endSec) ??
            CINEMA_TOUR_ACTS[CINEMA_TOUR_ACTS.length - 1];
          tgt.x = act.x;
          tgt.y = act.y;
          tgt.z = act.z;
          tgt.yaw = act.yaw;
          tgt.pitch = act.pitch;
          tgt.fov = act.fov;

          if (tourLastActIdRef.current !== act.id) {
            tourLastActIdRef.current = act.id;
            const hlArt = act.highlightArtifactId
              ? ROTUNDA_INTERACTIVE_ARTIFACTS.find((a) => a.id === act.highlightArtifactId) ?? null
              : null;
            setSelectedArtifact(hlArt && hlArt.kind !== "codex" ? hlArt : null);
            rebuildArcsRef.current?.(hlArt);
          }
          if (frameTick % 10 === 0) {
            setTourSec(Math.min(CINEMA_TOUR_DURATION_SEC, elapsed));
          }
        }
      }

      if (!openBookRef.current && keysPressedRef.current.size > 0) {
        if (tourActiveRef.current) stopTour();
        const moveSpeed = 0.11;
        const turnSpeed = 0.028;
        const fwdX = Math.sin(tgt.yaw);
        const fwdZ = -Math.cos(tgt.yaw);
        const rightX = Math.cos(tgt.yaw);
        const rightZ = Math.sin(tgt.yaw);

        if (keysPressedRef.current.has("w") || keysPressedRef.current.has("arrowup")) {
          tgt.x += fwdX * moveSpeed;
          tgt.z += fwdZ * moveSpeed;
        }
        if (keysPressedRef.current.has("s") || keysPressedRef.current.has("arrowdown")) {
          tgt.x -= fwdX * moveSpeed;
          tgt.z -= fwdZ * moveSpeed;
        }
        if (keysPressedRef.current.has("a")) {
          tgt.x -= rightX * moveSpeed;
          tgt.z -= rightZ * moveSpeed;
        }
        if (keysPressedRef.current.has("d")) {
          tgt.x += rightX * moveSpeed;
          tgt.z += rightZ * moveSpeed;
        }
        if (keysPressedRef.current.has("arrowleft")) tgt.yaw -= turnSpeed;
        if (keysPressedRef.current.has("arrowright")) tgt.yaw += turnSpeed;

        const r = Math.hypot(tgt.x, tgt.z);
        if (r > 8.8) {
          tgt.x = (tgt.x / r) * 8.8;
          tgt.z = (tgt.z / r) * 8.8;
        }
      }

      cur.x += (tgt.x - cur.x) * 0.065;
      cur.y += (tgt.y - cur.y) * 0.065;
      cur.z += (tgt.z - cur.z) * 0.065;
      cur.yaw += (tgt.yaw - cur.yaw) * 0.08;
      cur.pitch += (tgt.pitch - cur.pitch) * 0.08;
      cur.fov += (tgt.fov - cur.fov) * 0.08;

      camera.position.set(cur.x, cur.y, cur.z);

      if (Math.abs(camera.fov - cur.fov) > 0.02) {
        camera.fov = cur.fov;
        camera.updateProjectionMatrix();
      }

      lookTarget.set(
        cur.x + Math.sin(cur.yaw) * Math.cos(cur.pitch) * 10,
        cur.y + Math.sin(cur.pitch) * 10,
        cur.z - Math.cos(cur.yaw) * Math.cos(cur.pitch) * 10
      );
      camera.lookAt(lookTarget);

      // Slow celestial motion on astrolabe & golden dust
      astroRing1.rotation.y += 0.004;
      astroRing2.rotation.x += 0.003;
      astroRing3.rotation.z -= 0.0035;
      astroCore.rotation.y += 0.008;
      dustPoints.rotation.y += 0.00035;

      if (frameTick % 8 === 0) {
        const deg = (((cur.yaw * 180) / Math.PI) % 360 + 360) % 360;
        setHudState({
          headingDeg: Math.round(deg),
          camX: cur.x,
          camZ: cur.z,
        });
      }

      // Animate traveling light pulses along active 3D golden arcs
      const tSec = frameTick * 0.016;
      for (const pulse of activeArcPulses) {
        const u = (tSec * 0.42 + pulse.phase) % 1;
        pulse.curve.getPointAt(u, pulse.orb.position);
      }

      // Gentle breathing glow on artifact floor halo rings
      const activeArtId = selectedArtifactRef.current?.id ?? null;
      for (const h of artifactHalos) {
        const isSel = h.artifact.id === activeArtId;
        const isHov = h.artifact.id === hoveredArtifactId;
        const targetOpacity = isSel
          ? 0.85
          : isHov
            ? 0.62
            : (h.artifact.kind === "codex" ? 0.32 : 0.18) + Math.sin(tSec * 1.8) * 0.05;
        h.mat.opacity += (targetOpacity - h.mat.opacity) * 0.12;
        const targetScale = isSel ? 1.14 : isHov ? 1.07 : 1.0;
        h.ring.scale.x += (targetScale - h.ring.scale.x) * 0.12;
        h.ring.scale.y = h.ring.scale.x;
      }

      if (!isDragging && !openBookRef.current) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(
          bookMeshes.map((b) => b.mesh),
          false
        );
        const nextIdx =
          hits.length > 0
            ? bookMeshes.findIndex((b) => b.mesh === hits[0].object)
            : -1;
        if (nextIdx !== hoveredIndex) {
          hoveredIndex = nextIdx;
          setHoveredBook(nextIdx >= 0 ? bookMeshes[nextIdx].placement : null);
        }

        let nextArt: RotundaInteractiveArtifact | null = null;
        if (nextIdx < 0) {
          const artHits = raycaster.intersectObjects(artifactColliders, false);
          if (artHits.length > 0) {
            nextArt =
              (artHits[0].object.userData?.artifact as RotundaInteractiveArtifact | undefined) ??
              null;
          }
        }
        const nextArtId = nextArt?.id ?? null;
        if (nextArtId !== hoveredArtifactId) {
          hoveredArtifactId = nextArtId;
          setHoveredArtifact(nextArt);
        }

        renderer.domElement.style.cursor =
          nextIdx >= 0 || nextArtId !== null ? "pointer" : "grab";
      }

      const linkedCodes = selectedArtifactRef.current?.linkedBookCodes;
      for (let i = 0; i < bookMeshes.length; i++) {
        const item = bookMeshes[i];
        const isLinked = linkedCodes ? linkedCodes.includes(item.placement.book.code) : false;
        const isActive =
          i === hoveredIndex ||
          isLinked ||
          openBookRef.current?.book.code === item.placement.book.code;
        const targetPull = isActive ? (isLinked ? 0.44 : 0.38) : 0;
        item.currentPull += (targetPull - item.currentPull) * 0.14;
        if (item.currentPull > 0.001 || isActive) {
          item.mesh.position
            .copy(item.basePos)
            .addScaledVector(item.inwardDir, item.currentPull);
        }
      }

      composer.render();
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      clearLightArcs();
      rebuildArcsRef.current = null;
      pmrem.dispose();
      envTex.dispose();
      skyTex.dispose();
      nightSkyTex.dispose();
      if (loadedModelRoot) scene.remove(loadedModelRoot);
      spineTextures.forEach((t) => t.dispose());
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [placements, selectArtifact, selectBookToOpen, stopTour]);

  const filteredCatalogue = useMemo(() => {
    const q = catalogueQuery.trim().toLowerCase();
    return placements.filter((p) => {
      if (catalogueTier !== "ALL" && p.tier !== catalogueTier) return false;
      if (!q) return true;
      return (
        p.book.ka.toLowerCase().includes(q) ||
        p.book.en.toLowerCase().includes(q) ||
        p.book.code.toLowerCase().includes(q)
      );
    });
  }, [placements, catalogueTier, catalogueQuery]);

  const availableChapters = useMemo(() => {
    if (!bookData) return [1];
    const nums = Object.keys(bookData)
      .map(Number)
      .filter((n) => Number.isFinite(n) && n > 0)
      .sort((a, b) => a - b);
    return nums.length > 0 ? nums : [1];
  }, [bookData]);

  const currentChapterVerses = useMemo(() => {
    if (!bookData) return [];
    const chMap = bookData[String(chapterNum)] ?? bookData[String(availableChapters[0])] ?? {};
    return Object.entries(chMap)
      .map(([v, text]) => ({ num: Number(v), text }))
      .sort((a, b) => a.num - b.num);
  }, [bookData, chapterNum, availableChapters]);

  const splitPoint = Math.ceil(currentChapterVerses.length / 2);
  const leftVerses = currentChapterVerses.slice(0, splitPoint);
  const rightVerses = currentChapterVerses.slice(splitPoint);

  const chapterCommentary = openBook
    ? ALL_CHAPTER_COMMENTARIES[`${openBook.book.code}.${chapterNum}`]
    : undefined;

  const currentChIdx = availableChapters.indexOf(chapterNum);

  const mapDotX = 28 + (hudState.camX / 12) * 20;
  const mapDotY = 28 + (hudState.camZ / 12) * 20;

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#1E1B17] text-[#ECEAE4] select-none">
      {/* FULL-VIEWPORT BLENDER 5.3 CYCLES-BAKED 3D ROTUNDA CANVAS */}
      <div
        ref={mountRef}
        className={`h-full w-full transition-[filter] duration-300 ${
          openBook ? "blur-[4px] brightness-75" : ""
        }`}
      />

      {/* SLEEK LOADING OVERLAY WHILE CYCLES-BAKED .GLB STREAMS IN */}
      {!modelReady && (
        <div className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-center bg-[#0D0C0B]/88 backdrop-blur-md transition-opacity duration-500">
          <div className="w-64 space-y-3 text-center">
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#D8B978] uppercase">
              BLENDER CYCLES · 3D ROTUNDA
            </p>
            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#D8B978] transition-all duration-200"
                style={{ width: `${Math.max(8, modelProgress)}%` }}
              />
            </div>
            <p className="font-mono text-[11px] tabular-nums text-[#A1A1AA]">
              {lang === "ka"
                ? `არქიტექტურის ჩატვირთვა… ${modelProgress}%`
                : `Loading Cycles Rotunda… ${modelProgress}%`}
            </p>
          </div>
        </div>
      )}

      {/* TOP-LEFT PERIMETER ARCHITECTURAL MINIMAP + COORDINATE PLATE */}
      <div className="pointer-events-none fixed top-4 left-4 z-20 flex items-center gap-2.5 sm:top-5 sm:left-6">
        <button
          type="button"
          onClick={() => flyToWing("center")}
          title={lang === "ka" ? "ცენტრში დაბრუნება [0]" : "Return to Rotunda Center [0]"}
          className="pointer-events-auto flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center border border-white/[0.16] bg-[#1C1C1B]/90 backdrop-blur-sm transition hover:border-[#C9A962]"
        >
          <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
            <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <circle cx="28" cy="28" r="14" fill="none" stroke="rgba(201,169,98,0.26)" strokeWidth="0.8" />
            <g transform={`translate(${mapDotX}, ${mapDotY}) rotate(${hudState.headingDeg})`}>
              <path d="M 0,0 L -7,-16 A 16,16 0 0,1 7,-16 Z" fill="rgba(201,169,98,0.38)" />
              <circle cx="0" cy="0" r="2.6" fill="#F4EAD5" />
            </g>
          </svg>
        </button>

        <div className="pointer-events-auto flex flex-col gap-1 border border-white/[0.14] bg-[#1C1C1B]/88 px-3.5 py-2 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="font-mono text-[11px] text-[#C9A962] transition hover:text-[#F4EAD5]"
            >
              ← {lang === "ka" ? "ატლასი" : "ATLAS"}
            </Link>
            <span className="h-3 w-px bg-white/15" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#ECEAE4]">
              ROTUNDA I · {String(hudState.headingDeg).padStart(3, "0")}°
            </span>
          </div>
          <div className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#9C9A94]">
            77 CANON VOLUMES · 900+ STACKS · BLOOM HDR
          </div>
        </div>
      </div>

      {/* TOP-RIGHT ATMOSPHERE (DAY/VESPERS), CATHEDRAL ACOUSTICS & LANGUAGE */}
      <div className="fixed top-4 right-4 z-20 flex items-center gap-1.5 sm:top-5 sm:right-6">
        <button
          type="button"
          onClick={() => setAtmosphere((m) => (m === "day" ? "vespers" : "day"))}
          title={lang === "ka" ? "მზიანი დილა ↔ მწუხრის ღამისთევა [V]" : "Sunlit Morning ↔ Candlelit Vespers [V]"}
          className={`cursor-pointer border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] backdrop-blur-sm transition ${
            atmosphere === "vespers"
              ? "border-[#D8B978] bg-[#D8B978]/25 text-[#FFF2D4]"
              : "border-white/[0.14] bg-[#1C1C1B]/88 text-[#ECEAE4] hover:border-[#C9A962] hover:text-[#C9A962]"
          }`}
        >
          {atmosphere === "vespers"
            ? lang === "ka"
              ? "☽ მწუხრი"
              : "☽ Vespers"
            : lang === "ka"
              ? "☀ დილა"
              : "☀ Morning"}
        </button>
        <button
          type="button"
          onClick={toggleCathedralAudio}
          className={`cursor-pointer border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] backdrop-blur-sm transition ${
            audioOn
              ? "border-[#C9A962] bg-[#C9A962]/25 text-[#F4EAD5]"
              : "border-white/[0.14] bg-[#1C1C1B]/88 text-[#9C9A94] hover:border-[#C9A962] hover:text-[#ECEAE4]"
          }`}
        >
          {audioOn
            ? lang === "ka"
              ? "■ აკუსტიკა"
              : "■ Sound On"
            : lang === "ka"
              ? "♪ აკუსტიკა"
              : "♪ Ambient"}
        </button>
        <button
          type="button"
          onClick={() => setLang((l) => (l === "ka" ? "en" : "ka"))}
          className="cursor-pointer border border-white/[0.14] bg-[#1C1C1B]/88 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#ECEAE4] backdrop-blur-sm transition hover:border-[#C9A962] hover:text-[#C9A962]"
        >
          {lang === "ka" ? "EN" : "KA"}
        </button>
      </div>

      {/* FLOATING HOVER BOOK NAMEPLATE */}
      {hoveredBook && !openBook && !catalogueOpen && (
        <div className="pointer-events-none fixed top-24 left-1/2 z-20 -translate-x-1/2 border border-[#C9A962]/60 bg-[#1C1C1B]/94 px-5 py-2.5 text-center backdrop-blur-sm">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9A962]">
            {hoveredBook.tier === "OT"
              ? lang === "ka"
                ? "ძველი აღთქმა"
                : "OLD TESTAMENT"
              : hoveredBook.tier === "DC"
                ? lang === "ka"
                  ? "დეუტეროკანონი"
                  : "DEUTEROCANON"
                : lang === "ka"
                  ? "ახალი აღთქმა"
                  : "NEW TESTAMENT"}{" "}
            · {hoveredBook.book.code} · {hoveredBook.chapters}{" "}
            {lang === "ka" ? "თავი" : "CH."}
          </div>
          <div className="font-serif mt-0.5 text-[18px] text-[#F4EAD5]">
            {lang === "ka" ? hoveredBook.book.ka : hoveredBook.book.en}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-[#9C9A94]">
            {lang === "ka" ? "დააკლიკე წიგნის გასაშლელად" : "Click volume to open spread"}
          </div>
        </div>
      )}

      {/* FLOATING HOVER ARTIFACT NAMEPLATE (BUSTS / GLOBES / CODEX) */}
      {hoveredArtifact && !hoveredBook && !openBook && !catalogueOpen && (
        <div className="pointer-events-none fixed top-24 left-1/2 z-20 -translate-x-1/2 border border-[#C9A962]/70 bg-[#1C1C1B]/94 px-5 py-2.5 text-center backdrop-blur-sm">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9A962]">
            {hoveredArtifact.kind === "bust"
              ? lang === "ka"
                ? "მარმარილოს ბიუსტი"
                : "MARBLE BUST"
              : hoveredArtifact.kind === "globe"
                ? lang === "ka"
                  ? "ბიბლიური გეოგრაფია"
                  : "SACRED GLOBE"
                : lang === "ka"
                  ? "დღის სახარება"
                  : "DAILY CODEX"}{" "}
            · {lang === "ka" ? hoveredArtifact.eraKa : hoveredArtifact.eraEn}
          </div>
          <div className="font-serif mt-0.5 text-[18px] text-[#F4EAD5]">
            {lang === "ka" ? hoveredArtifact.titleKa : hoveredArtifact.titleEn}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-[#9C9A94]">
            {hoveredArtifact.kind === "codex"
              ? lang === "ka"
                ? `დააკლიკე დღის საკითხავის გასახსნელად (${dailyLectionary.gospel.labelKa})`
                : `Click to open today's reading (${dailyLectionary.gospel.labelEn})`
              : lang === "ka"
                ? "დააკლიკე 3D სინათლის სხივებისა და წიგნების სანახავად"
                : "Click to illuminate linked Scripture arcs"}
          </div>
        </div>
      )}

      {/* ACTIVE ARTIFACT DOSSIER CARD (WHEN A BUST OR GLOBE IS CLICKED) */}
      {selectedArtifact && !openBook && !tourActive && (
        <div className="fixed bottom-24 left-4 z-20 w-[min(92vw,390px)] border border-[#C9A962]/45 bg-[#161513]/94 p-4 backdrop-blur-md sm:left-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C9A962]">
                {selectedArtifact.kind === "bust"
                  ? lang === "ka"
                    ? "ინტერტექსტუალური სხივები · ბიუსტი"
                    : "INTERTEXTUAL ARCS · BUST"
                  : lang === "ka"
                    ? "ბიბლიური გეოგრაფიის გლობუსი"
                    : "SACRED GEOGRAPHY GLOBE"}{" "}
                · {lang === "ka" ? selectedArtifact.eraKa : selectedArtifact.eraEn}
              </div>
              <h3 className="font-serif mt-0.5 text-[20px] text-[#F4EAD5]">
                {lang === "ka" ? selectedArtifact.titleKa : selectedArtifact.titleEn}
              </h3>
              <p className="text-[11.5px] text-[#A8A49B]">
                {lang === "ka" ? selectedArtifact.subtitleKa : selectedArtifact.subtitleEn}
              </p>
            </div>
            <button
              type="button"
              onClick={clearSelectedArtifact}
              aria-label="Close"
              className="cursor-pointer border border-white/15 px-2 py-0.5 font-mono text-[11px] text-[#9C9A94] transition hover:border-[#C9A962] hover:text-[#F4EAD5]"
            >
              ✕
            </button>
          </div>

          <p className="mt-2.5 border-l border-[#C9A962]/50 pl-2.5 font-serif text-[13px] italic leading-relaxed text-[#E3DDD0]">
            {lang === "ka" ? selectedArtifact.quoteKa : selectedArtifact.quoteEn}
          </p>

          <div className="mt-3">
            <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#9C9A94]">
              {lang === "ka"
                ? "განათებული ბიბლიური ტომები თაროებზე:"
                : "Illuminated Scripture Volumes:"}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {selectedArtifact.linkedBookCodes.map((code) => {
                const match = placements.find((p) => p.book.code === code);
                if (!match) return null;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => selectBookToOpen(match)}
                    className="cursor-pointer border border-[#C9A962]/45 bg-[#C9A962]/12 px-2.5 py-1 font-mono text-[10.5px] text-[#F4EAD5] transition hover:bg-[#C9A962] hover:text-[#161513]"
                  >
                    {lang === "ka" ? match.book.ka : match.book.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
            {selectedArtifact.nodeId ? (
              <Link
                href={`/node/${selectedArtifact.nodeId}`}
                className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C9A962] transition hover:text-[#F4EAD5]"
              >
                {lang === "ka" ? "სრული დოსიე ატლასში →" : "Full Atlas Dossier →"}
              </Link>
            ) : (
              <Link
                href="/reading"
                className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#7FD1D8] transition hover:text-[#F4EAD5]"
              >
                {lang === "ka" ? "ბიბლიური რუკის გახსნა →" : "Open Biblical Atlas →"}
              </Link>
            )}
            <span className="font-mono text-[9.5px] text-[#78756E]">[ESC]</span>
          </div>
        </div>
      )}

      {/* CINEMA TOUR SUBTITLE BANNER */}
      {tourActive && !openBook && (() => {
        const activeAct =
          CINEMA_TOUR_ACTS.find((a) => tourSec >= a.startSec && tourSec < a.endSec) ??
          CINEMA_TOUR_ACTS[CINEMA_TOUR_ACTS.length - 1];
        const pct = Math.min(100, (tourSec / CINEMA_TOUR_DURATION_SEC) * 100);
        return (
          <div className="pointer-events-none fixed bottom-24 left-1/2 z-20 w-[min(92vw,660px)] -translate-x-1/2 border border-[#C9A962]/50 bg-[#12110F]/92 px-5 py-3.5 text-center backdrop-blur-md">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A962]">
              {lang === "ka" ? activeAct.eyebrowKa : activeAct.eyebrowEn} ·{" "}
              {Math.ceil(CINEMA_TOUR_DURATION_SEC - tourSec)}s
            </div>
            <p className="font-serif mt-1 text-[15px] leading-snug text-[#F4EAD5] sm:text-[17px]">
              {lang === "ka" ? activeAct.captionKa : activeAct.captionEn}
            </p>
            <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#C9A962] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })()}

      {/* BOTTOM-CENTER MINIMALIST PERIMETER DOCK */}
      {!openBook && (
        <div className="fixed right-4 bottom-5 left-4 z-20 flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1 border border-white/[0.14] bg-[#1C1C1B]/92 p-1 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setCatalogueOpen((v) => !v)}
              className={`cursor-pointer px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition ${
                catalogueOpen
                  ? "bg-[#F4EAD5] text-[#1E1D1B]"
                  : "text-[#ECEAE4] hover:text-[#C9A962]"
              }`}
            >
              {lang === "ka" ? "კატალოგი" : "Catalogue"}{" "}
              <span className="ml-1 opacity-60">[B]</span>
            </button>

            <span className="h-4 w-px bg-white/15" />

            <button
              type="button"
              onClick={toggleCinemaTour}
              className={`cursor-pointer px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition ${
                tourActive
                  ? "bg-[#C9A962] text-[#161513]"
                  : "text-[#F4EAD5] hover:text-[#C9A962]"
              }`}
            >
              {tourActive
                ? lang === "ka"
                  ? "■ ტურის გაჩერება"
                  : "■ Stop Tour"
                : lang === "ka"
                  ? "▶ კინო-ტური"
                  : "▶ Cinema Tour"}
            </button>

            <span className="h-4 w-px bg-white/15" />

            <button
              type="button"
              onClick={() => {
                const codex = ROTUNDA_INTERACTIVE_ARTIFACTS.find((a) => a.kind === "codex");
                if (codex) selectArtifact(codex);
              }}
              className="cursor-pointer px-3 py-2 font-mono text-[11px] text-[#E8C77B] transition hover:text-[#FFF4DC]"
            >
              {lang === "ka" ? "დღის კოდექსი" : "Daily Codex"}
            </button>

            <span className="h-4 w-px bg-white/15" />

            {(["OT", "DC", "NT", "center"] as const).map((wing) => {
              const t = TIER_CAMERA_TARGETS[wing];
              const isAct = activeWing === wing;
              return (
                <button
                  key={wing}
                  type="button"
                  onClick={() => flyToWing(wing)}
                  className={`cursor-pointer px-3 py-2 font-mono text-[11px] transition ${
                    isAct
                      ? "border-b-2 border-[#C9A962] text-[#C9A962]"
                      : "text-[#9C9A94] hover:text-[#ECEAE4]"
                  }`}
                >
                  {lang === "ka" ? t.labelKa : t.labelEn}
                </button>
              );
            })}
          </div>

          <div className="hidden font-mono text-[10px] tracking-[0.12em] text-[#ECEAE4]/75 sm:block">
            {lang === "ka"
              ? "WASD — დარბაზში სიარული · მაუსით 360° მიმოხედვა · დაკლიკება წიგნზე გასაშლელად · [B] კატალოგი"
              : "WASD to walk · Drag to look 360° · Click any of 77 volumes to unfold · [B] Catalogue"}
          </div>
        </div>
      )}

      {/* ARCHITECTURAL SPLIT-PANE CATALOGUE MODAL */}
      {catalogueOpen && !openBook && (
        <div
          onClick={() => setCatalogueOpen(false)}
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/55 px-4 py-12"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full max-h-[78dvh] w-full max-w-[920px] flex-col overflow-hidden border border-white/[0.14] bg-[#1C1C1B] text-[#ECEAE4] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.1] bg-[#262624] px-5 py-3.5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A962]">
                  {lang === "ka" ? "კატალოგი · 77 წიგნი" : "CATALOGUE · 77 VOLUMES"}
                </div>
                <h2 className="font-serif text-[20px] text-[#F4EAD5]">
                  {lang === "ka"
                    ? "წმინდა ბიბლიოთეკის თაროები"
                    : "Shelves of the Sacred Rotunda"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCatalogueOpen(false)}
                className="cursor-pointer border border-white/15 px-3 py-1 font-mono text-[11px] text-[#9C9A94] hover:border-[#C9A962] hover:text-[#F4EAD5]"
              >
                ESC ×
              </button>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-12">
              <div className="border-b border-white/[0.1] bg-[#181817] p-3 md:col-span-4 md:border-r md:border-b-0">
                <input
                  type="text"
                  value={catalogueQuery}
                  onChange={(e) => setCatalogueQuery(e.target.value)}
                  placeholder={lang === "ka" ? "მოძებნე წიგნი..." : "Filter volumes..."}
                  className="mb-3 w-full border border-white/[0.12] bg-[#111110] px-3 py-2 font-mono text-[12px] text-[#ECEAE4] placeholder:text-[#787670] focus:border-[#C9A962] focus:outline-none"
                />

                <div className="space-y-0.5">
                  {(
                    [
                      { id: "ALL", ka: "ყველა წიგნი (77)", en: "All Volumes (77)" },
                      { id: "OT", ka: "ძველი აღთქმა (39)", en: "Old Testament (39)" },
                      { id: "DC", ka: "დეუტეროკანონი (11)", en: "Deuterocanon (11)" },
                      { id: "NT", ka: "ახალი აღთქმა (27)", en: "New Testament (27)" },
                    ] as const
                  ).map((item) => {
                    const active = catalogueTier === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCatalogueTier(item.id)}
                        className={`flex w-full cursor-pointer items-center justify-between border-l-2 px-3 py-2.5 text-left text-[13px] transition ${
                          active
                            ? "border-[#C9A962] bg-[#F4EAD5] font-medium text-[#1E1D1B]"
                            : "border-transparent text-[#B8B6AF] hover:bg-white/[0.04] hover:text-[#ECEAE4]"
                        }`}
                      >
                        <span>{lang === "ka" ? item.ka : item.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="min-h-0 overflow-y-auto divide-y divide-white/[0.08] md:col-span-8">
                {filteredCatalogue.map((p) => (
                  <button
                    key={p.book.code}
                    type="button"
                    onClick={() => selectBookToOpen(p)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3 text-left transition hover:bg-white/[0.04]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="h-5 w-2.5 shrink-0 border border-[#C9A962]/50"
                        style={{ backgroundColor: p.spineColor }}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[14px] font-medium text-[#ECEAE4]">
                          {lang === "ka" ? p.book.ka : p.book.en}
                        </div>
                        <div className="font-mono text-[10.5px] text-[#9C9A94]">
                          {p.book.code} · BAY {p.bayNumber} · {p.chapters}{" "}
                          {lang === "ka" ? "თავი" : "chapters"}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#C9A962]">
                      {lang === "ka" ? "გაშლა →" : "Unfold →"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TACTILE 2-PAGE WARM-PARCHMENT OPEN BOOK SPREAD */}
      {openBook && (
        <div
          onClick={closeBook}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/45 p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[82dvh] w-full max-w-[1060px] grid-cols-1 overflow-hidden border border-[#C9A962]/50 bg-[#F4EAD5] text-[#1E1D1B] shadow-[0_28px_80px_rgba(0,0,0,0.75)] md:grid-cols-2"
          >
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-10 -translate-x-1/2 md:block"
              style={{
                background:
                  "linear-gradient(90deg, rgba(30,29,27,0) 0%, rgba(30,29,27,0.14) 50%, rgba(30,29,27,0) 100%)",
              }}
            />

            <div className="flex min-h-0 flex-col overflow-y-auto border-b border-[#1E1D1B]/12 p-6 sm:p-9 md:border-r md:border-b-0">
              <div className="flex items-center justify-between border-b border-[#1E1D1B]/15 pb-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#7A5C38]">
                <span>
                  {openBook.book.code} · {lang === "ka" ? "თავი" : "CH."} {chapterNum}
                </span>
                <span>p. {chapterNum * 2 - 1}</span>
              </div>

              <h2 className="font-serif mt-4 text-[24px] leading-tight font-semibold text-[#1E1D1B]">
                {lang === "ka" ? openBook.book.ka : openBook.book.en}{" "}
                <span className="text-[#8C652D]">{chapterNum}</span>
              </h2>

              {chapterCommentary && (
                <div className="mt-3 border-l-2 border-[#8C652D] pl-3.5 text-[13px] leading-[1.68] text-[#45413A]">
                  <div className="font-semibold text-[#1E1D1B]">
                    {lang === "ka" ? chapterCommentary.titleKa : chapterCommentary.titleEn}
                  </div>
                  <p className="mt-1">
                    {lang === "ka" ? chapterCommentary.summaryKa : chapterCommentary.summaryEn}
                  </p>
                </div>
              )}

              <div className="mt-5 space-y-2.5 font-serif text-[15px] leading-[1.85] text-[#1E1D1B] select-text">
                {loadingBook ? (
                  <p className="font-mono text-[12px] text-[#7A5C38]">
                    {lang === "ka" ? "იშლება პერგამენტი..." : "Unfolding manuscript..."}
                  </p>
                ) : (
                  leftVerses.map((v) => (
                    <p key={v.num}>
                      <sup className="mr-1.5 font-mono text-[10px] font-semibold text-[#8C652D]">
                        {v.num}
                      </sup>
                      {v.text}
                    </p>
                  ))
                )}
              </div>
            </div>

            <div className="flex min-h-0 flex-col overflow-y-auto p-6 sm:p-9">
              <div className="flex items-center justify-between border-b border-[#1E1D1B]/15 pb-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#7A5C38]">
                <span>{lang === "ka" ? "LOGOS ATLAS · 77-წიგნიანი კანონი" : "LOGOS ATLAS · 77-BOOK CANON"}</span>
                <span>p. {chapterNum * 2}</span>
              </div>

              <div className="mt-5 flex-1 space-y-2.5 font-serif text-[15px] leading-[1.85] text-[#1E1D1B] select-text">
                {rightVerses.map((v) => (
                  <p key={v.num}>
                    <sup className="mr-1.5 font-mono text-[10px] font-semibold text-[#8C652D]">
                      {v.num}
                    </sup>
                    {v.text}
                  </p>
                ))}
              </div>

              {chapterCommentary && (
                <div className="mt-6 border-t border-[#1E1D1B]/15 pt-3.5 text-[12.5px] italic text-[#5A544A]">
                  — {lang === "ka" ? chapterCommentary.takeawayKa : chapterCommentary.takeawayEn}
                </div>
              )}
            </div>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-3 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={currentChIdx <= 0}
              onClick={() =>
                currentChIdx > 0 && setChapterNum(availableChapters[currentChIdx - 1])
              }
              className="cursor-pointer border border-white/15 bg-[#1C1C1B]/90 px-3.5 py-2 font-mono text-[11px] text-[#ECEAE4] transition hover:border-[#C9A962] hover:text-[#C9A962] disabled:opacity-35"
            >
              ← {lang === "ka" ? "წინა თავი" : "Prev Ch."}
            </button>

            <div className="border border-[#C9A962]/40 bg-[#1C1C1B]/90 px-4 py-2 font-mono text-[11px] tabular-nums text-[#F4EAD5]">
              {lang === "ka" ? "თავი" : "CH."} {chapterNum} /{" "}
              {availableChapters[availableChapters.length - 1] ?? 1}
            </div>

            <button
              type="button"
              disabled={currentChIdx < 0 || currentChIdx >= availableChapters.length - 1}
              onClick={() =>
                currentChIdx < availableChapters.length - 1 &&
                setChapterNum(availableChapters[currentChIdx + 1])
              }
              className="cursor-pointer border border-white/15 bg-[#1C1C1B]/90 px-3.5 py-2 font-mono text-[11px] text-[#ECEAE4] transition hover:border-[#C9A962] hover:text-[#C9A962] disabled:opacity-35"
            >
              {lang === "ka" ? "შემდეგი თავი" : "Next Ch."} →
            </button>

            <button
              type="button"
              onClick={closeBook}
              className="cursor-pointer border border-[#C9A962]/50 bg-[#1C1C1B]/90 px-3.5 py-2 font-mono text-[11px] text-[#C9A962] transition hover:bg-[#C9A962] hover:text-[#1C1C1B]"
            >
              {lang === "ka" ? "თაროზე დაბრუნება [Esc]" : "Return to Shelf [Esc]"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
