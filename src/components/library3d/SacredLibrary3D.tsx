"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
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
  const [openBook, setOpenBook] = useState<Library3DBookPlacement | null>(null);
  const [catalogueOpen, setCatalogueOpen] = useState<boolean>(false);
  const [catalogueTier, setCatalogueTier] = useState<"ALL" | "OT" | "DC" | "NT">("ALL");
  const [catalogueQuery, setCatalogueQuery] = useState<string>("");
  const [activeWing, setActiveWing] = useState<"center" | "OT" | "DC" | "NT">("center");
  const [hudState, setHudState] = useState({ headingDeg: 0, camX: 0, camZ: 0 });
  const [audioOn, setAudioOn] = useState<boolean>(false);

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

  const flyToWing = useCallback((wing: "center" | "OT" | "DC" | "NT") => {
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

  const selectBookToOpen = useCallback((placement: Library3DBookPlacement) => {
    setCatalogueOpen(false);
    const dist = 7.4;
    cameraTargetRef.current.x = Math.sin(placement.angleRad) * dist;
    cameraTargetRef.current.z = -Math.cos(placement.angleRad) * dist;
    cameraTargetRef.current.y = Math.max(2.0, placement.y);
    cameraTargetRef.current.yaw = placement.angleRad;
    cameraTargetRef.current.pitch = 0;
    cameraTargetRef.current.fov = 44;
    setActiveWing(placement.tier);
    setOpenBook(placement);
    setChapterNum(1);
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
        if (openBookRef.current) closeBook();
        else if (catalogueOpen) setCatalogueOpen(false);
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
  }, [catalogueOpen, closeBook, flyToWing]);

  // === CINEMATIC THREE.JS + UNREAL BLOOM POST-PROCESSING PIPELINE ===
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1E1B17");
    scene.fog = new THREE.FogExp2("#1E1B17", 0.011);

    const camera = new THREE.PerspectiveCamera(64, width / height, 0.1, 120);
    camera.position.set(0, 3.8, 5.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Post-Processing: RenderPass -> UnrealBloomPass -> OutputPass
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.38, // restrained cinema bloom strength
      0.62, // warm spread radius
      0.84  // high threshold so only sunlit oculus, candles & sconces bloom
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    // PBR Environment Map for gleaming Carrara marble & burnished brass
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.72;

    // === SUNLIT ARCHITECTURAL LIGHTING ===
    const hemiLight = new THREE.HemisphereLight("#FFF5E4", "#362C22", 0.95);
    scene.add(hemiLight);

    // Diagonal Afternoon Sunbeam from Oculus
    const sunDirLight = new THREE.DirectionalLight("#FFE8C2", 2.1);
    sunDirLight.position.set(5, 22, 4);
    sunDirLight.castShadow = true;
    sunDirLight.shadow.mapSize.set(1024, 1024);
    sunDirLight.shadow.camera.near = 2;
    sunDirLight.shadow.camera.far = 36;
    sunDirLight.shadow.camera.left = -14;
    sunDirLight.shadow.camera.right = 14;
    sunDirLight.shadow.camera.top = 14;
    sunDirLight.shadow.camera.bottom = -14;
    scene.add(sunDirLight);

    const chandelierLight = new THREE.PointLight("#FFD89A", 42, 30, 1.35);
    chandelierLight.position.set(0, 8.6, 0);
    scene.add(chandelierLight);

    // === PROCEDURAL PBR TEXTURES & MATERIALS ===
    const floorTex = createInlaidMarbleFloorTexture();
    const { map: marbleMap, bumpMap: marbleBump } = createCarraraMarbleTextures();
    const domeTex = createSunlitDomeTexture();

    const marbleMat = new THREE.MeshStandardMaterial({
      map: marbleMap,
      bumpMap: marbleBump,
      bumpScale: 0.045,
      color: "#F3EDE0",
      roughness: 0.34,
      metalness: 0.08,
    });
    const travertineArchMat = new THREE.MeshStandardMaterial({
      color: "#D8CEBC",
      roughness: 0.46,
      metalness: 0.06,
    });
    const darkMarbleMat = new THREE.MeshStandardMaterial({
      color: "#2B2723",
      roughness: 0.32,
      metalness: 0.22,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: "#DDB86B",
      roughness: 0.2,
      metalness: 0.92,
    });
    const wroughtIronMat = new THREE.MeshStandardMaterial({
      color: "#1F1E1D",
      roughness: 0.35,
      metalness: 0.85,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: "#3B2619",
      roughness: 0.42,
      metalness: 0.1,
    });
    // High-emissive warm lantern material (triggers crisp UnrealBloom!)
    const bloomLanternMat = new THREE.MeshStandardMaterial({
      color: "#FFF4DC",
      emissive: "#FFD68A",
      emissiveIntensity: 2.2,
      roughness: 0.15,
    });

    // === 1. POLISHED INLAID MARBLE FLOOR ===
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(14.8, 72),
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: 0.18,
        metalness: 0.24,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // === 2. OUTER NEOCLASSICAL WALL, WALNUT ALCOVES & SUNLIT PANTHEON DOME ===
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(13.8, 13.8, 11.4, 64, 1, true),
      new THREE.MeshStandardMaterial({
        color: "#CFC5B3",
        roughness: 0.58,
        metalness: 0.06,
        side: THREE.BackSide,
      })
    );
    wall.position.y = 5.7;
    scene.add(wall);

    const lowerBack = new THREE.Mesh(
      new THREE.CylinderGeometry(ROTUNDA_SHELF_RADIUS + 0.46, ROTUNDA_SHELF_RADIUS + 0.46, 4.4, 64, 1, true),
      new THREE.MeshStandardMaterial({
        color: "#22160F",
        roughness: 0.65,
        side: THREE.BackSide,
      })
    );
    lowerBack.position.y = 2.4;
    scene.add(lowerBack);

    const upperBack = new THREE.Mesh(
      new THREE.CylinderGeometry(ROTUNDA_SHELF_RADIUS + 0.56, ROTUNDA_SHELF_RADIUS + 0.56, 3.8, 64, 1, true),
      new THREE.MeshStandardMaterial({
        color: "#1F140E",
        roughness: 0.68,
        side: THREE.BackSide,
      })
    );
    upperBack.position.y = 7.4;
    scene.add(upperBack);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(13.8, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.48),
      new THREE.MeshStandardMaterial({
        map: domeTex,
        roughness: 0.52,
        metalness: 0.14,
        side: THREE.BackSide,
      })
    );
    dome.position.y = 10.2;
    scene.add(dome);

    // Sunlit Sky Oculus (Triggers gentle golden cinema bloom!)
    const oculusDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.5, 48),
      new THREE.MeshStandardMaterial({
        color: "#FFF6E3",
        emissive: "#FFE5B4",
        emissiveIntensity: 1.85,
        side: THREE.DoubleSide,
      })
    );
    oculusDisc.rotation.x = Math.PI / 2;
    oculusDisc.position.y = 19.2;
    scene.add(oculusDisc);

    const oculusRing = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.2, 16, 64), brassMat);
    oculusRing.rotation.x = Math.PI / 2;
    oculusRing.position.y = 19.0;
    scene.add(oculusRing);

    const godRay = new THREE.Mesh(
      new THREE.ConeGeometry(6.5, 19.2, 48, 1, true),
      new THREE.MeshBasicMaterial({
        color: "#FFE5B5",
        transparent: true,
        opacity: 0.042,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    godRay.position.set(0, 9.6, 0);
    scene.add(godRay);

    // === 3. SCULPTED 3D ROTATING GOLDEN ARMILLARY ASTROLABE + BRONZE CHANDELIER ===
    const chandelierGroup = new THREE.Group();
    chandelierGroup.position.set(0, 9.1, 0);

    const outerCorona = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.085, 14, 64), brassMat);
    outerCorona.rotation.x = Math.PI / 2;
    chandelierGroup.add(outerCorona);

    const innerCorona = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.055, 12, 48), brassMat);
    innerCorona.rotation.x = Math.PI / 2;
    innerCorona.position.y = 0.38;
    chandelierGroup.add(innerCorona);

    const mainChain = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 9.8, 8), brassMat);
    mainChain.position.y = 5.1;
    chandelierGroup.add(mainChain);

    const spokeGeo = new THREE.CylinderGeometry(0.022, 0.022, 3.0, 6);
    const globeGeo = new THREE.SphereGeometry(0.115, 14, 14);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const sx = Math.sin(a) * 3.0;
      const sz = -Math.cos(a) * 3.0;

      const spoke = new THREE.Mesh(spokeGeo, brassMat);
      spoke.position.set(sx * 0.5, 0.2, sz * 0.5);
      spoke.rotation.z = Math.PI / 2;
      spoke.rotation.y = Math.PI / 2 - a;
      chandelierGroup.add(spoke);

      const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.095, 0.24, 10), brassMat);
      holder.position.set(sx, 0.12, sz);
      chandelierGroup.add(holder);

      const globe = new THREE.Mesh(globeGeo, bloomLanternMat);
      globe.position.set(sx, 0.32, sz);
      chandelierGroup.add(globe);
    }
    scene.add(chandelierGroup);

    // Nested Rotating Golden Armillary Astrolabe floating gracefully at center (y = 5.9m)
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.set(0, 5.9, 0);
    const astroRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.032, 12, 64), brassMat);
    const astroRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.026, 12, 64), brassMat);
    astroRing2.rotation.x = Math.PI / 3;
    const astroRing3 = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.022, 12, 64), brassMat);
    astroRing3.rotation.y = Math.PI / 3;
    const astroCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 1), bloomLanternMat);
    astrolabeGroup.add(astroRing1, astroRing2, astroRing3, astroCore);
    scene.add(astrolabeGroup);

    // === 4. 12 SCULPTED CARRARA MARBLE COLUMNS (LatheGeometry) + ARCHES + CLERESTORY WINDOWS ===
    const sculptedColGeo = createClassicalColumnGeometry();
    const archGeo = new THREE.TorusGeometry(1.64, 0.17, 14, 32, Math.PI);
    const windowGlowMat = new THREE.MeshStandardMaterial({
      color: "#FFF1D4",
      emissive: "#FFD99B",
      emissiveIntensity: 1.15,
      roughness: 0.2,
    });

    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const cx = Math.sin(a) * 12.25;
      const cz = -Math.cos(a) * 12.25;

      const col = new THREE.Mesh(sculptedColGeo, marbleMat);
      col.position.set(cx, 0, cz);
      col.castShadow = true;
      col.receiveShadow = true;
      scene.add(col);

      // Classical semicircular travertine arch
      const midA = a + Math.PI / 12;
      const arch = new THREE.Mesh(archGeo, travertineArchMat);
      arch.position.set(Math.sin(midA) * 12.18, 8.65, -Math.cos(midA) * 12.18);
      arch.rotation.y = -midA;
      scene.add(arch);

      // Illuminated Clerestory Arched Window above each bay
      const winMesh = new THREE.Mesh(new THREE.CircleGeometry(0.95, 24, 0, Math.PI), windowGlowMat);
      winMesh.position.set(Math.sin(midA) * 13.45, 9.15, -Math.cos(midA) * 13.45);
      winMesh.rotation.y = Math.atan2(-Math.sin(midA), Math.cos(midA));
      scene.add(winMesh);

      // Warm Glowing Brass Wall Sconce on every column
      const sconceX = Math.sin(a) * 11.72;
      const sconceZ = -Math.cos(a) * 11.72;
      const sconceArm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.055, 0.36, 10), brassMat);
      sconceArm.position.set(sconceX, 3.7, sconceZ);
      scene.add(sconceArm);

      const sconceBulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 12), bloomLanternMat);
      sconceBulb.position.set(sconceX, 3.94, sconceZ);
      scene.add(sconceBulb);
    }

    // 2nd-Story Marble Mezzanine Balcony + Wrought-Iron & Diamond-Brass Balustrade
    const balconySlab = new THREE.Mesh(
      new THREE.RingGeometry(10.15, 13.7, 72),
      new THREE.MeshStandardMaterial({
        color: "#DDD4C3",
        roughness: 0.42,
        metalness: 0.1,
        side: THREE.DoubleSide,
      })
    );
    balconySlab.rotation.x = -Math.PI / 2;
    balconySlab.position.y = 5.15;
    scene.add(balconySlab);

    [
      { y: 5.12, r: 10.18, tube: 0.15, mat: darkMarbleMat },
      { y: 5.28, r: 10.22, tube: 0.045, mat: brassMat },
      { y: 6.18, r: 10.22, tube: 0.06, mat: walnutMat },
      { y: 6.24, r: 10.22, tube: 0.025, mat: brassMat },
      { y: 10.65, r: 12.15, tube: 0.18, mat: brassMat },
    ].forEach((ring) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(ring.r, ring.tube, 12, 96), ring.mat);
      m.rotation.x = Math.PI / 2;
      m.position.y = ring.y;
      scene.add(m);
    });

    const balusterCount = 72;
    const balusterGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.92, 6);
    const balusterInst = new THREE.InstancedMesh(balusterGeo, wroughtIronMat, balusterCount);
    const diamondGeo = new THREE.OctahedronGeometry(0.068, 0);
    const diamondInst = new THREE.InstancedMesh(diamondGeo, brassMat, balusterCount);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < balusterCount; i++) {
      const a = (i * Math.PI * 2) / balusterCount;
      const bx = Math.sin(a) * 10.22;
      const bz = -Math.cos(a) * 10.22;
      dummy.position.set(bx, 5.72, bz);
      dummy.rotation.set(0, a, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      balusterInst.setMatrixAt(i, dummy.matrix);
      diamondInst.setMatrixAt(i, dummy.matrix);
    }
    scene.add(balusterInst);
    scene.add(diamondInst);

    // Continuous Walnut Bookshelf Ledges
    [0.52, 1.12, 2.38, 3.65, 4.35, 5.55, 6.55, 7.55, 8.55].forEach((shelfY) => {
      const r = shelfY > 5 ? ROTUNDA_SHELF_RADIUS + 0.18 : ROTUNDA_SHELF_RADIUS + 0.05;
      const shelf = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 10, 96), walnutMat);
      shelf.rotation.x = Math.PI / 2;
      shelf.position.y = shelfY;
      scene.add(shelf);
    });

    // === 5. 900+ INSTANCED ARCHIVAL VOLUMES ===
    const bgShelfRows = [
      { y: 0.84, r: ROTUNDA_SHELF_RADIUS + 0.04, count: 165 },
      { y: 3.98, r: ROTUNDA_SHELF_RADIUS + 0.04, count: 165 },
      { y: 5.92, r: ROTUNDA_SHELF_RADIUS + 0.16, count: 190 },
      { y: 6.92, r: ROTUNDA_SHELF_RADIUS + 0.16, count: 190 },
      { y: 7.92, r: ROTUNDA_SHELF_RADIUS + 0.16, count: 190 },
    ];
    const totalBgBooks = bgShelfRows.reduce((s, r) => s + r.count, 0);
    const bgBookGeo = new THREE.BoxGeometry(0.14, 0.62, 0.42);
    const bgBookMat = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      roughness: 0.58,
      metalness: 0.12,
    });
    const bgBooksInst = new THREE.InstancedMesh(bgBookGeo, bgBookMat, totalBgBooks);
    const bgPalette = [
      new THREE.Color("#6B3B2B"),
      new THREE.Color("#31575E"),
      new THREE.Color("#7B5A36"),
      new THREE.Color("#5E2D39"),
      new THREE.Color("#334661"),
      new THREE.Color("#4C4136"),
      new THREE.Color("#7A4535"),
    ];

    let instIdx = 0;
    for (const row of bgShelfRows) {
      for (let i = 0; i < row.count; i++) {
        const a = (i / row.count) * Math.PI * 2;
        const jitterR = ((i * 37) % 10) * 0.008;
        const bx = Math.sin(a) * (row.r + jitterR);
        const bz = -Math.cos(a) * (row.r + jitterR);
        const hScale = 0.78 + ((i * 19 + instIdx) % 9) * 0.042;
        const wScale = 0.72 + ((i * 13 + instIdx) % 7) * 0.085;

        dummy.position.set(bx, row.y + (hScale - 1) * 0.25, bz);
        dummy.rotation.set(0, Math.atan2(-bx, -bz), 0);
        dummy.scale.set(wScale, hScale, 1);
        dummy.updateMatrix();
        bgBooksInst.setMatrixAt(instIdx, dummy.matrix);
        bgBooksInst.setColorAt(instIdx, bgPalette[(i * 7 + instIdx) % bgPalette.length]);
        instIdx++;
      }
    }
    bgBooksInst.instanceMatrix.needsUpdate = true;
    if (bgBooksInst.instanceColor) bgBooksInst.instanceColor.needsUpdate = true;
    scene.add(bgBooksInst);

    // === 6. CENTRAL MARBLE & BRASS LECTERN ===
    const lecternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.84, 0.22, 24), brassMat);
    lecternBase.position.set(0, 0.11, -4.4);
    scene.add(lecternBase);

    const lecternStem = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 1.18, 16), walnutMat);
    lecternStem.position.set(0, 0.74, -4.4);
    scene.add(lecternStem);

    const lecternTop = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 0.76), walnutMat);
    lecternTop.position.set(0, 1.35, -4.4);
    lecternTop.rotation.x = 0.28;
    scene.add(lecternTop);

    const openScroll = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.045, 0.58),
      new THREE.MeshStandardMaterial({ color: "#F7EEDB", roughness: 0.7 })
    );
    openScroll.position.set(0, 1.4, -4.38);
    openScroll.rotation.x = 0.28;
    scene.add(openScroll);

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
      mesh.position.set(p.x, p.y, p.z);
      mesh.rotation.y = p.rotY;
      mesh.userData = { placement: p };

      scene.add(mesh);

      const basePos = new THREE.Vector3(p.x, p.y, p.z);
      const inwardDir = new THREE.Vector3(-p.x, 0, -p.z).normalize();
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

    // === POINTER DRAG + RAYCASTING ===
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPointer = { x: 0, y: 0 };
    let hoveredIndex = -1;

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
        const hits = raycaster.intersectObjects(
          bookMeshes.map((b) => b.mesh),
          false
        );
        if (hits.length > 0) {
          const hitPlacement = hits[0].object.userData?.placement as
            | Library3DBookPlacement
            | undefined;
          if (hitPlacement) selectBookToOpen(hitPlacement);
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
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      frameTick++;

      const cur = cameraCurrentRef.current;
      const tgt = cameraTargetRef.current;

      if (!openBookRef.current && keysPressedRef.current.size > 0) {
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

      // Slow celestial motion on astrolabe, chandelier & golden dust
      chandelierGroup.rotation.y += 0.00045;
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
          renderer.domElement.style.cursor = nextIdx >= 0 ? "pointer" : "grab";
        }
      }

      for (let i = 0; i < bookMeshes.length; i++) {
        const item = bookMeshes[i];
        const isActive =
          i === hoveredIndex ||
          openBookRef.current?.book.code === item.placement.book.code;
        const targetPull = isActive ? 0.38 : 0;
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
      pmrem.dispose();
      envTex.dispose();
      floorTex.dispose();
      marbleMap.dispose();
      marbleBump.dispose();
      domeTex.dispose();
      spineTextures.forEach((t) => t.dispose());
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [placements, selectBookToOpen]);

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
      {/* FULL-VIEWPORT 3D THREE.JS + UNREAL BLOOM CANVAS */}
      <div
        ref={mountRef}
        className={`h-full w-full transition-[filter] duration-300 ${
          openBook ? "blur-[4px] brightness-75" : ""
        }`}
      />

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

      {/* TOP-RIGHT CATHEDRAL ACOUSTICS & LANGUAGE */}
      <div className="fixed top-4 right-4 z-20 flex items-center gap-1.5 sm:top-5 sm:right-6">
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
