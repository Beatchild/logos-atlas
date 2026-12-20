"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  ROTUNDA_SHELF_RADIUS,
  TIER_CAMERA_TARGETS,
  computeLibrary3DBookPlacements,
  type Library3DBookPlacement,
} from "@/domain/library3dLayout";
import { ALL_CHAPTER_COMMENTARIES } from "@/data/knowledge/bible-verse-commentaries";

type BookJsonMap = Record<string, Record<string, string>>;
const bookTextCache = new Map<string, BookJsonMap>();

function createMosaicFloorTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const bgGrad = ctx.createRadialGradient(cx, cy, 24, cx, cy, 512);
    bgGrad.addColorStop(0, "#2E2922");
    bgGrad.addColorStop(0.42, "#1E1C19");
    bgGrad.addColorStop(0.78, "#161513");
    bgGrad.addColorStop(1, "#0F0E0D");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    // Veined marble / travertine stone pattern
    for (let i = 0; i < 6500; i++) {
      const gx = Math.random() * size;
      const gy = Math.random() * size;
      ctx.fillStyle =
        i % 3 === 0 ? "rgba(244,234,213,0.032)" : "rgba(0,0,0,0.065)";
      ctx.fillRect(gx, gy, 2, 2);
    }

    // Checkerboard marble ring inlays
    const rings = [92, 168, 248, 330, 412, 482];
    rings.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle =
        idx % 2 === 0 ? "rgba(212,175,106,0.58)" : "rgba(244,234,213,0.16)";
      ctx.lineWidth = idx % 2 === 0 ? 3.5 : 1.5;
      ctx.stroke();
    });

    // 24 radial stone inlay rays
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI * 2) / 24;
      const isMajor = i % 2 === 0;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 92);
      ctx.lineTo(cx + Math.cos(a) * 482, cy + Math.sin(a) * 482);
      ctx.strokeStyle = isMajor
        ? "rgba(212,175,106,0.34)"
        : "rgba(244,234,213,0.08)";
      ctx.lineWidth = isMajor ? 2 : 1;
      ctx.stroke();
    }

    // Central 12-point Georgian-Byzantine compass rosette
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 12; i++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(12, -52);
      ctx.lineTo(0, -86);
      ctx.lineTo(-12, -52);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? "rgba(212,175,106,0.28)" : "rgba(244,234,213,0.12)";
      ctx.fill();
      ctx.strokeStyle = "rgba(212,175,106,0.65)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createTravertineTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#564E43";
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 3) {
      const alpha = 0.04 + Math.sin(y * 0.07) * 0.03;
      ctx.fillStyle =
        y % 6 === 0
          ? `rgba(245,235,215,${alpha})`
          : `rgba(22,19,16,${alpha * 1.3})`;
      ctx.fillRect(0, y, size, 2);
    }
    // Crisp classical fluting channels
    for (let x = 0; x < size; x += 24) {
      const g = ctx.createLinearGradient(x, 0, x + 24, 0);
      g.addColorStop(0, "rgba(0,0,0,0.34)");
      g.addColorStop(0.25, "rgba(255,244,224,0.12)");
      g.addColorStop(0.5, "rgba(255,244,224,0.18)");
      g.addColorStop(0.75, "rgba(255,244,224,0.08)");
      g.addColorStop(1, "rgba(0,0,0,0.34)");
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 24, size);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function createDomeTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#6E5538");
    grad.addColorStop(0.25, "#3E3328");
    grad.addColorStop(0.65, "#231F1B");
    grad.addColorStop(1, "#151412");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Pantheon-style stepped coffered panels with gold rosettes
    const cols = 16;
    const rows = 5;
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw;
        const y = r * rh;
        ctx.strokeStyle = "rgba(212,175,106,0.42)";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(x + 6, y + 6, cw - 12, rh - 12);

        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.fillRect(x + 12, y + 12, cw - 24, rh - 24);
        ctx.strokeStyle = "rgba(212,175,106,0.22)";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x + 16, y + 16, cw - 32, rh - 32);

        // Center gold rosette dot
        ctx.beginPath();
        ctx.arc(x + cw / 2, y + rh / 2, 5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(212,175,106,0.55)";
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
    grad.addColorStop(0, "#0A0908");
    grad.addColorStop(0.16, baseColor);
    grad.addColorStop(0.5, baseColor);
    grad.addColorStop(0.84, baseColor);
    grad.addColorStop(1, "#0A0908");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.09)";
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    // Embossed gold foil ribs + double fillet border
    ctx.fillStyle = "#D9B66F";
    [36, 56, 452, 472].forEach((y) => {
      ctx.fillRect(10, y, w - 20, 7);
    });

    // Gold diamond ornament
    ctx.save();
    ctx.translate(w / 2, 126);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = "#E2C27D";
    ctx.lineWidth = 3.2;
    ctx.strokeRect(-11, -11, 22, 22);
    ctx.restore();

    // Embossed gold spine code
    ctx.save();
    ctx.translate(w / 2, h / 2 + 24);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#F7EEDB";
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

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, "rgba(255, 232, 185, 1)");
    g.addColorStop(0.3, "rgba(235, 186, 108, 0.55)");
    g.addColorStop(0.7, "rgba(201, 149, 72, 0.14)");
    g.addColorStop(1, "rgba(201, 149, 72, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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

  // Open Book Reader state
  const [chapterNum, setChapterNum] = useState<number>(1);
  const [bookData, setBookData] = useState<BookJsonMap | null>(null);
  const [loadingBook, setLoadingBook] = useState<boolean>(false);

  // Cinematic Entry Camera: starts at z = 4.6 looking slightly up toward the chandelier & dome,
  // smoothly glides to eye-level center!
  const cameraTargetRef = useRef({
    x: 0,
    y: 2.55,
    z: 0.4,
    yaw: 0,
    pitch: 0.12,
    fov: 58,
  });
  const cameraCurrentRef = useRef({
    x: 0,
    y: 3.6,
    z: 5.2,
    yaw: -0.18,
    pitch: 0.34,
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
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const flyToWing = useCallback((wing: "center" | "OT" | "DC" | "NT") => {
    setActiveWing(wing);
    const t = TIER_CAMERA_TARGETS[wing];
    if (wing === "center") {
      cameraTargetRef.current.x = 0;
      cameraTargetRef.current.z = 0.4;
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

  // Load real Georgian Bible JSON when a book is opened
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

  // Keyboard shortcuts + WASD walking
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

  // Initialize High-Detail Three.js 3D Domed Rotunda Library
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0C0B0A");
    scene.fog = new THREE.FogExp2("#0C0B0A", 0.017);

    const camera = new THREE.PerspectiveCamera(64, width / height, 0.1, 120);
    camera.position.set(0, 3.6, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    // === PBR ENVIRONMENT MAP FOR GLEAMING ANTIQUE BRASS & MARBLE ===
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.45;

    // === LIGHTING ===
    const hemiLight = new THREE.HemisphereLight("#FCEAD2", "#1A1612", 0.52);
    scene.add(hemiLight);

    const oculusLight = new THREE.PointLight("#F8DAA8", 75, 42, 1.3);
    oculusLight.position.set(0, 15.8, 0);
    oculusLight.castShadow = true;
    oculusLight.shadow.mapSize.set(1024, 1024);
    scene.add(oculusLight);

    const chandelierLight = new THREE.PointLight("#F4C47A", 38, 28, 1.4);
    chandelierLight.position.set(0, 8.1, 0);
    scene.add(chandelierLight);

    // === SHARED ARCHITECTURAL MATERIALS ===
    const floorTex = createMosaicFloorTexture();
    const travertineTex = createTravertineTexture();
    const domeTex = createDomeTexture();
    const glowTex = createGlowSpriteTexture();

    const colMat = new THREE.MeshStandardMaterial({
      map: travertineTex,
      color: "#696054",
      roughness: 0.48,
      metalness: 0.12,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: "#221F1C",
      roughness: 0.72,
      metalness: 0.15,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: "#D4B06A",
      roughness: 0.22,
      metalness: 0.9,
    });
    const wroughtIronMat = new THREE.MeshStandardMaterial({
      color: "#1B1B1B",
      roughness: 0.38,
      metalness: 0.85,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: "#332217",
      roughness: 0.46,
      metalness: 0.12,
    });
    const warmBulbMat = new THREE.MeshBasicMaterial({
      color: "#FFE9BD",
    });

    // === 1. REFLECTIVE MOSAIC MARBLE FLOOR ===
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(14.8, 72),
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: 0.26,
        metalness: 0.35,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // === 2. OUTER ROTUNDA WALL, WALNUT BAY BACKING & PANTHEON COFFERED DOME ===
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(13.8, 13.8, 11.4, 64, 1, true),
      new THREE.MeshStandardMaterial({
        map: travertineTex,
        color: "#2A2520",
        roughness: 0.78,
        metalness: 0.08,
        side: THREE.BackSide,
      })
    );
    wall.position.y = 5.7;
    scene.add(wall);

    // Recessed Dark Walnut Bookshelf Backing (Lower + Upper Mezzanine)
    const lowerBack = new THREE.Mesh(
      new THREE.CylinderGeometry(ROTUNDA_SHELF_RADIUS + 0.46, ROTUNDA_SHELF_RADIUS + 0.46, 4.4, 64, 1, true),
      new THREE.MeshStandardMaterial({
        color: "#1B120C",
        roughness: 0.68,
        side: THREE.BackSide,
      })
    );
    lowerBack.position.y = 2.4;
    scene.add(lowerBack);

    const upperBack = new THREE.Mesh(
      new THREE.CylinderGeometry(ROTUNDA_SHELF_RADIUS + 0.56, ROTUNDA_SHELF_RADIUS + 0.56, 3.8, 64, 1, true),
      new THREE.MeshStandardMaterial({
        color: "#18100B",
        roughness: 0.72,
        side: THREE.BackSide,
      })
    );
    upperBack.position.y = 7.4;
    scene.add(upperBack);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(13.8, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.48),
      new THREE.MeshStandardMaterial({
        map: domeTex,
        roughness: 0.65,
        metalness: 0.22,
        side: THREE.BackSide,
      })
    );
    dome.position.y = 10.2;
    scene.add(dome);

    // Glowing Golden Sky Oculus & Double Brass Frame + Volumetric God-Ray
    const oculusDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.45, 48),
      new THREE.MeshBasicMaterial({ color: "#F6DFB5", side: THREE.DoubleSide })
    );
    oculusDisc.rotation.x = Math.PI / 2;
    oculusDisc.position.y = 19.2;
    scene.add(oculusDisc);

    const oculusRing = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.18, 16, 64), brassMat);
    oculusRing.rotation.x = Math.PI / 2;
    oculusRing.position.y = 19.0;
    scene.add(oculusRing);

    const godRay = new THREE.Mesh(
      new THREE.ConeGeometry(6.4, 19.2, 48, 1, true),
      new THREE.MeshBasicMaterial({
        color: "#F6D9A4",
        transparent: true,
        opacity: 0.052,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    godRay.position.set(0, 9.6, 0);
    scene.add(godRay);

    // === 3. GRAND BYZANTINE-GEORGIAN SUSPENDED BRONZE CHANDELIER (POLYELAIOS) ===
    const chandelierGroup = new THREE.Group();
    chandelierGroup.position.set(0, 8.6, 0);

    // Main outer + inner brass corona rings
    const outerCorona = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.08, 14, 64), brassMat);
    outerCorona.rotation.x = Math.PI / 2;
    chandelierGroup.add(outerCorona);

    const innerCorona = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.055, 12, 48), brassMat);
    innerCorona.rotation.x = Math.PI / 2;
    innerCorona.position.y = 0.35;
    chandelierGroup.add(innerCorona);

    // Central suspension rod to oculus
    const mainChain = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 10.2, 8), brassMat);
    mainChain.position.y = 5.4;
    chandelierGroup.add(mainChain);

    // 12 radial spokes, candle globes, and warm glow sprites
    const spokeGeo = new THREE.CylinderGeometry(0.022, 0.022, 2.85, 6);
    const globeGeo = new THREE.SphereGeometry(0.11, 12, 12);
    const spriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const sx = Math.sin(a) * 2.85;
      const sz = -Math.cos(a) * 2.85;

      const spoke = new THREE.Mesh(spokeGeo, brassMat);
      spoke.position.set(sx * 0.5, 0.18, sz * 0.5);
      spoke.rotation.z = Math.PI / 2;
      spoke.rotation.y = Math.PI / 2 - a;
      chandelierGroup.add(spoke);

      const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.22, 10), brassMat);
      holder.position.set(sx, 0.12, sz);
      chandelierGroup.add(holder);

      const globe = new THREE.Mesh(globeGeo, warmBulbMat);
      globe.position.set(sx, 0.3, sz);
      chandelierGroup.add(globe);

      const glow = new THREE.Sprite(spriteMat);
      glow.position.set(sx, 0.32, sz);
      glow.scale.set(0.85, 0.85, 1);
      chandelierGroup.add(glow);
    }
    scene.add(chandelierGroup);

    // === 4. 12 CLASSICAL COLUMNS + ARCHES + WALL SCONCES + 2-STORY MEZZANINE BALCONY ===
    const colShaftGeo = new THREE.CylinderGeometry(0.32, 0.37, 10.2, 24);
    const plinthGeo = new THREE.BoxGeometry(1.12, 0.55, 1.12);
    const torusBaseGeo = new THREE.TorusGeometry(0.42, 0.09, 10, 24);
    const capGeo = new THREE.CylinderGeometry(0.58, 0.35, 0.48, 24);
    const abacusGeo = new THREE.BoxGeometry(1.06, 0.16, 1.06);
    const archGeo = new THREE.TorusGeometry(1.64, 0.16, 12, 28, Math.PI);

    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const cx = Math.sin(a) * 12.25;
      const cz = -Math.cos(a) * 12.25;

      const shaft = new THREE.Mesh(colShaftGeo, colMat);
      shaft.position.set(cx, 5.4, cz);
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      scene.add(shaft);

      const plinth = new THREE.Mesh(plinthGeo, darkStoneMat);
      plinth.position.set(cx, 0.275, cz);
      scene.add(plinth);

      const torusBase = new THREE.Mesh(torusBaseGeo, brassMat);
      torusBase.rotation.x = Math.PI / 2;
      torusBase.position.set(cx, 0.62, cz);
      scene.add(torusBase);

      const cap = new THREE.Mesh(capGeo, brassMat);
      cap.position.set(cx, 10.65, cz);
      scene.add(cap);

      const abacus = new THREE.Mesh(abacusGeo, colMat);
      abacus.position.set(cx, 10.95, cz);
      scene.add(abacus);

      // Classical semicircular stone arch
      const midA = a + Math.PI / 12;
      const arch = new THREE.Mesh(archGeo, colMat);
      arch.position.set(Math.sin(midA) * 12.18, 8.35, -Math.cos(midA) * 12.18);
      arch.rotation.y = -midA;
      scene.add(arch);

      // Warm Brass Wall Sconce mounted inward on each column
      const sconceX = Math.sin(a) * 11.72;
      const sconceZ = -Math.cos(a) * 11.72;
      const sconceArm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.34, 8), brassMat);
      sconceArm.position.set(sconceX, 3.65, sconceZ);
      scene.add(sconceArm);

      const sconceBulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), warmBulbMat);
      sconceBulb.position.set(sconceX, 3.88, sconceZ);
      scene.add(sconceBulb);

      const sconceGlow = new THREE.Sprite(spriteMat);
      sconceGlow.position.set(sconceX, 3.88, sconceZ);
      sconceGlow.scale.set(0.9, 0.9, 1);
      scene.add(sconceGlow);
    }

    // 2nd-Story Mezzanine Balcony Walkway Slab + Wrought-Iron Balustrade (72 Instanced Balusters!)
    const balconySlab = new THREE.Mesh(
      new THREE.RingGeometry(10.15, 13.7, 72),
      new THREE.MeshStandardMaterial({
        color: "#29241E",
        roughness: 0.62,
        metalness: 0.14,
        side: THREE.DoubleSide,
      })
    );
    balconySlab.rotation.x = -Math.PI / 2;
    balconySlab.position.y = 5.15;
    scene.add(balconySlab);

    // Balcony cornice + walnut top handrail + lower brass rail
    [
      { y: 5.12, r: 10.18, tube: 0.14, mat: darkStoneMat },
      { y: 5.26, r: 10.22, tube: 0.045, mat: brassMat },
      { y: 6.18, r: 10.22, tube: 0.055, mat: walnutMat },
      { y: 6.23, r: 10.22, tube: 0.025, mat: brassMat },
      { y: 10.2, r: 12.15, tube: 0.16, mat: brassMat },
    ].forEach((ring) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(ring.r, ring.tube, 10, 96), ring.mat);
      m.rotation.x = Math.PI / 2;
      m.position.y = ring.y;
      scene.add(m);
    });

    // 72 Instanced Wrought-Iron Balusters + Brass Diamonds
    const balusterCount = 72;
    const balusterGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.92, 6);
    const balusterInst = new THREE.InstancedMesh(balusterGeo, wroughtIronMat, balusterCount);
    const diamondGeo = new THREE.OctahedronGeometry(0.065, 0);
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

    // Continuous Walnut Bookshelf Ledges (Lower + Upper Gallery)
    [0.52, 1.12, 2.38, 3.65, 4.35, 5.55, 6.55, 7.55, 8.55].forEach((shelfY) => {
      const r = shelfY > 5 ? ROTUNDA_SHELF_RADIUS + 0.18 : ROTUNDA_SHELF_RADIUS + 0.05;
      const shelf = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 10, 96), walnutMat);
      shelf.rotation.x = Math.PI / 2;
      shelf.position.y = shelfY;
      scene.add(shelf);
    });

    // === 5. 900+ INSTANCED ARCHIVAL VOLUMES FILLING UPPER & LOWER GALLERY BAYS ===
    const bgShelfRows = [
      { y: 0.84, r: ROTUNDA_SHELF_RADIUS + 0.04, count: 165 }, // lower floor row
      { y: 3.98, r: ROTUNDA_SHELF_RADIUS + 0.04, count: 165 }, // above main eye-level tier
      { y: 5.92, r: ROTUNDA_SHELF_RADIUS + 0.16, count: 190 }, // mezzanine tier 1
      { y: 6.92, r: ROTUNDA_SHELF_RADIUS + 0.16, count: 190 }, // mezzanine tier 2
      { y: 7.92, r: ROTUNDA_SHELF_RADIUS + 0.16, count: 190 }, // mezzanine tier 3
    ];
    const totalBgBooks = bgShelfRows.reduce((s, r) => s + r.count, 0);
    const bgBookGeo = new THREE.BoxGeometry(0.14, 0.62, 0.42);
    const bgBookMat = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      roughness: 0.62,
      metalness: 0.12,
    });
    const bgBooksInst = new THREE.InstancedMesh(bgBookGeo, bgBookMat, totalBgBooks);
    const bgPalette = [
      new THREE.Color("#4B2E24"),
      new THREE.Color("#334D54"),
      new THREE.Color("#5E442A"),
      new THREE.Color("#4A252E"),
      new THREE.Color("#2D3B4F"),
      new THREE.Color("#3F352C"),
      new THREE.Color("#61382D"),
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

    // === 6. CENTRAL BRONZE & WALNUT LECTERN ===
    const lecternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 0.22, 24), brassMat);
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
      new THREE.MeshStandardMaterial({ color: "#F4EAD5", roughness: 0.72 })
    );
    openScroll.position.set(0, 1.4, -4.38);
    openScroll.rotation.x = 0.28;
    scene.add(openScroll);

    // === 7. ALL 77 INTERACTIVE HERO BIBLE VOLUMES WITH EMBOSSED GOLD SPINES ===
    const spineTextures: THREE.CanvasTexture[] = [];
    const bookMeshes: Array<{
      mesh: THREE.Mesh;
      placement: Library3DBookPlacement;
      basePos: THREE.Vector3;
      inwardDir: THREE.Vector3;
      currentPull: number;
    }> = [];

    const pageEdgeMat = new THREE.MeshStandardMaterial({
      color: "#EFE4CC",
      roughness: 0.82,
      metalness: 0.02,
    });

    for (const p of placements) {
      const spineTex = createBookSpineTexture(p.book.code, p.spineColor);
      spineTextures.push(spineTex);

      const coverMat = new THREE.MeshStandardMaterial({
        color: p.spineColor,
        roughness: 0.52,
        metalness: 0.16,
      });
      const spineMat = new THREE.MeshStandardMaterial({
        map: spineTex,
        roughness: 0.36,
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

    // === 8. AMBIENT GOLDEN DUST MOTES ===
    const dustCount = 320;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = Math.random() * 11.5;
      const a = Math.random() * Math.PI * 2;
      dustPositions[i * 3] = Math.cos(a) * r;
      dustPositions[i * 3 + 1] = 0.8 + Math.random() * 15.5;
      dustPositions[i * 3 + 2] = Math.sin(a) * r;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: "#F3D399",
      size: 0.06,
      transparent: true,
      opacity: 0.52,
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
          Math.min(0.65, cameraTargetRef.current.pitch + dy * 0.0032)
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
          if (hitPlacement) {
            selectBookToOpen(hitPlacement);
          }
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

      // Gentle ambient motion on chandelier & dust
      chandelierGroup.rotation.y += 0.0005;
      dustPoints.rotation.y += 0.0004;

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

      renderer.render(scene, camera);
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
      travertineTex.dispose();
      domeTex.dispose();
      glowTex.dispose();
      spineTextures.forEach((t) => t.dispose());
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
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#0C0B0A] text-[#ECEAE4] select-none">
      {/* FULL-VIEWPORT 3D THREE.JS CANVAS */}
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
          className="pointer-events-auto flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center border border-white/[0.14] bg-[#1C1C1B]/90 backdrop-blur-sm transition hover:border-[#C9A962]"
        >
          <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
            <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <circle cx="28" cy="28" r="14" fill="none" stroke="rgba(201,169,98,0.22)" strokeWidth="0.8" />
            <g transform={`translate(${mapDotX}, ${mapDotY}) rotate(${hudState.headingDeg})`}>
              <path d="M 0,0 L -7,-16 A 16,16 0 0,1 7,-16 Z" fill="rgba(201,169,98,0.34)" />
              <circle cx="0" cy="0" r="2.6" fill="#F4EAD5" />
            </g>
          </svg>
        </button>

        <div className="pointer-events-auto flex flex-col gap-1 border border-white/[0.12] bg-[#1C1C1B]/88 px-3.5 py-2 backdrop-blur-sm">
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
            77 CANON VOLUMES · 900+ ARCHIVAL STACKS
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
              ? "border-[#C9A962] bg-[#C9A962]/20 text-[#F4EAD5]"
              : "border-white/[0.12] bg-[#1C1C1B]/85 text-[#9C9A94] hover:border-[#C9A962] hover:text-[#ECEAE4]"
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
          className="cursor-pointer border border-white/[0.12] bg-[#1C1C1B]/85 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#ECEAE4] backdrop-blur-sm transition hover:border-[#C9A962] hover:text-[#C9A962]"
        >
          {lang === "ka" ? "EN" : "KA"}
        </button>
      </div>

      {/* FLOATING HOVER BOOK NAMEPLATE */}
      {hoveredBook && !openBook && !catalogueOpen && (
        <div className="pointer-events-none fixed top-24 left-1/2 z-20 -translate-x-1/2 border border-[#C9A962]/55 bg-[#1C1C1B]/94 px-5 py-2.5 text-center backdrop-blur-sm">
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
          <div className="flex flex-wrap items-center justify-center gap-1 border border-white/[0.12] bg-[#1C1C1B]/92 p-1 backdrop-blur-sm">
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

          <div className="hidden font-mono text-[10px] tracking-[0.12em] text-[#9C9A94]/85 sm:block">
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
