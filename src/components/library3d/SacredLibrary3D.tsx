"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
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
    ctx.fillStyle = "#161615";
    ctx.fillRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;

    // Subtle travertine radial tiles
    for (let r = 80; r <= 490; r += 68) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = r % 136 === 0 ? "rgba(201,169,98,0.42)" : "rgba(255,255,255,0.08)";
      ctx.lineWidth = r % 136 === 0 ? 3 : 1.5;
      ctx.stroke();
    }

    // 12 architectural radial compass rays
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 80, cy + Math.sin(a) * 80);
      ctx.lineTo(cx + Math.cos(a) * 490, cy + Math.sin(a) * 490);
      ctx.strokeStyle = "rgba(201,169,98,0.22)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Central brass rosette
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(201,169,98,0.16)";
    ctx.fill();
    ctx.strokeStyle = "rgba(201,169,98,0.65)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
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
    grad.addColorStop(0, "#3A2F24");
    grad.addColorStop(0.35, "#23201C");
    grad.addColorStop(1, "#141413");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Coffered ribs
    ctx.strokeStyle = "rgba(201,169,98,0.22)";
    ctx.lineWidth = 2;
    for (let x = 0; x <= w; x += w / 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 64; y < h; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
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
  const [headingDeg, setHeadingDeg] = useState<number>(0);

  // Open Book Reader state
  const [chapterNum, setChapterNum] = useState<number>(1);
  const [bookData, setBookData] = useState<BookJsonMap | null>(null);
  const [loadingBook, setLoadingBook] = useState<boolean>(false);

  // Camera target refs shared between React UI and Three.js animation loop
  const cameraTargetRef = useRef({
    yaw: 0,
    pitch: 0.08,
    radius: 0.01, // standing near center, gently orbiting look direction
    fov: 58,
  });
  const cameraCurrentRef = useRef({
    yaw: 0,
    pitch: 0.08,
    fov: 58,
  });
  const openBookRef = useRef<Library3DBookPlacement | null>(null);
  openBookRef.current = openBook;

  const flyToWing = useCallback((wing: "center" | "OT" | "DC" | "NT") => {
    setActiveWing(wing);
    const t = TIER_CAMERA_TARGETS[wing];
    cameraTargetRef.current.yaw = t.yawRad;
    cameraTargetRef.current.pitch = t.pitchRad;
    cameraTargetRef.current.fov = wing === "center" ? 60 : 50;
  }, []);

  const selectBookToOpen = useCallback((placement: Library3DBookPlacement) => {
    setCatalogueOpen(false);
    // Smoothly turn camera toward the book's exact shelf angle and gently zoom in
    cameraTargetRef.current.yaw = placement.angleRad;
    cameraTargetRef.current.pitch = (placement.y - 2.3) * 0.09;
    cameraTargetRef.current.fov = 42;
    setActiveWing(placement.tier);
    setOpenBook(placement);
    setChapterNum(1);
  }, []);

  const closeBook = useCallback(() => {
    setOpenBook(null);
    cameraTargetRef.current.fov = 56;
  }, []);

  // Load real Georgian Bible JSON when a book is opened in the Parchment Spread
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

  // Keyboard shortcuts: B = Catalogue, 1/2/3/0 = Wings, Esc = Close, Arrows = Chapters / Orbit
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        if (e.key === "Escape") {
          setCatalogueOpen(false);
        }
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
        if (e.key === "0") flyToWing("center");
        else if (e.key === "1") flyToWing("OT");
        else if (e.key === "2") flyToWing("DC");
        else if (e.key === "3") flyToWing("NT");
        else if (e.key === "ArrowLeft") cameraTargetRef.current.yaw -= 0.25;
        else if (e.key === "ArrowRight") cameraTargetRef.current.yaw += 0.25;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [catalogueOpen, closeBook, flyToWing]);

  // Initialize Three.js 3D Domed Rotunda Library
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0E0E0D");
    scene.fog = new THREE.FogExp2("#0E0E0D", 0.022);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 100);
    camera.position.set(0, 2.55, 0.01);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // === LIGHTING (Warm Architectural Illumination) ===
    const ambient = new THREE.AmbientLight("#F5E6CC", 0.55);
    scene.add(ambient);

    const oculusLight = new THREE.PointLight("#F3CFA0", 48, 34, 1.4);
    oculusLight.position.set(0, 14.5, 0);
    scene.add(oculusLight);

    const galleryWarm1 = new THREE.PointLight("#D9A86C", 18, 22, 1.5);
    galleryWarm1.position.set(6.5, 4.2, 0);
    scene.add(galleryWarm1);

    const galleryWarm2 = new THREE.PointLight("#C7A778", 18, 22, 1.5);
    galleryWarm2.position.set(-6.5, 4.2, 0);
    scene.add(galleryWarm2);

    const galleryWarm3 = new THREE.PointLight("#94B3C8", 14, 22, 1.5);
    galleryWarm3.position.set(0, 4.2, 6.5);
    scene.add(galleryWarm3);

    // === 1. MOSAIC FLOOR ===
    const floorTex = createMosaicFloorTexture();
    const floorGeo = new THREE.CircleGeometry(14.5, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.42,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    // === 2. OUTER ROTUNDA WALL & COFFERED DOME ===
    const wallGeo = new THREE.CylinderGeometry(13.6, 13.6, 10.5, 48, 1, true);
    const wallMat = new THREE.MeshStandardMaterial({
      color: "#1B1A18",
      roughness: 0.85,
      metalness: 0.08,
      side: THREE.BackSide,
    });
    const wall = new THREE.Mesh(wallGeo, wallMat);
    wall.position.y = 5.25;
    scene.add(wall);

    const domeTex = createDomeTexture();
    const domeGeo = new THREE.SphereGeometry(13.6, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.48);
    const domeMat = new THREE.MeshStandardMaterial({
      map: domeTex,
      roughness: 0.78,
      metalness: 0.15,
      side: THREE.BackSide,
    });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.y = 9.5;
    scene.add(dome);

    // Glowing Oculus Ring at Zenith
    const oculusGeo = new THREE.TorusGeometry(2.3, 0.14, 16, 48);
    const oculusMat = new THREE.MeshStandardMaterial({
      color: "#C9A962",
      emissive: "#E5BA73",
      emissiveIntensity: 0.65,
      roughness: 0.3,
      metalness: 0.8,
    });
    const oculusRing = new THREE.Mesh(oculusGeo, oculusMat);
    oculusRing.rotation.x = Math.PI / 2;
    oculusRing.position.y = 18.2;
    scene.add(oculusRing);

    // === 3. 12 FLUTED ARCHITECTURAL STONE COLUMNS + BRASS BALUSTRADES ===
    const colMat = new THREE.MeshStandardMaterial({
      color: "#36332E",
      roughness: 0.62,
      metalness: 0.12,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: "#C9A962",
      roughness: 0.32,
      metalness: 0.82,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: "#2E2118",
      roughness: 0.55,
      metalness: 0.1,
    });

    const colShaftGeo = new THREE.CylinderGeometry(0.32, 0.36, 9.6, 16);
    const colBaseGeo = new THREE.BoxGeometry(0.95, 0.5, 0.95);
    const colCapGeo = new THREE.CylinderGeometry(0.52, 0.34, 0.42, 16);

    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const cx = Math.sin(a) * 12.25;
      const cz = -Math.cos(a) * 12.25;

      const shaft = new THREE.Mesh(colShaftGeo, colMat);
      shaft.position.set(cx, 5.05, cz);
      scene.add(shaft);

      const base = new THREE.Mesh(colBaseGeo, colMat);
      base.position.set(cx, 0.25, cz);
      scene.add(base);

      const cap = new THREE.Mesh(colCapGeo, brassMat);
      cap.position.set(cx, 9.95, cz);
      scene.add(cap);
    }

    // Continuous Walnut Shelving Cornices & Brass Gallery Rings
    [1.12, 2.38, 3.65, 5.8, 9.6].forEach((ringY, idx) => {
      const torusGeo = new THREE.TorusGeometry(
        idx < 3 ? ROTUNDA_SHELF_RADIUS + 0.15 : 12.1,
        idx >= 3 ? 0.12 : 0.08,
        10,
        96
      );
      const mesh = new THREE.Mesh(torusGeo, idx === 3 || idx === 4 ? brassMat : walnutMat);
      mesh.rotation.x = Math.PI / 2;
      mesh.position.y = ringY;
      scene.add(mesh);
    });

    // === 4. CENTRAL BRONZE & WALNUT LECTERN ===
    const lecternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 0.18, 24), brassMat);
    lecternBase.position.set(0, 0.09, -4.4);
    scene.add(lecternBase);

    const lecternStem = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.15, 16), walnutMat);
    lecternStem.position.set(0, 0.72, -4.4);
    scene.add(lecternStem);

    const lecternTop = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.72), walnutMat);
    lecternTop.position.set(0, 1.32, -4.4);
    lecternTop.rotation.x = 0.28;
    scene.add(lecternTop);

    const openScroll = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.04, 0.56),
      new THREE.MeshStandardMaterial({ color: "#F4EAD5", roughness: 0.75 })
    );
    openScroll.position.set(0, 1.37, -4.38);
    openScroll.rotation.x = 0.28;
    scene.add(openScroll);

    // === 5. ALL 77 INTERACTIVE BIBLE VOLUMES ===
    const bookMeshes: Array<{
      mesh: THREE.Mesh;
      placement: Library3DBookPlacement;
      basePos: THREE.Vector3;
      inwardDir: THREE.Vector3;
      currentPull: number;
    }> = [];

    const foilBandMat = new THREE.MeshStandardMaterial({
      color: "#D4AF6A",
      roughness: 0.3,
      metalness: 0.85,
    });

    for (const p of placements) {
      const geo = new THREE.BoxGeometry(p.thickness, p.height, 0.48);
      const mat = new THREE.MeshStandardMaterial({
        color: p.spineColor,
        roughness: 0.58,
        metalness: 0.14,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(p.x, p.y, p.z);
      mesh.rotation.y = p.rotY;
      mesh.userData = { placement: p };

      // Gold foil spine bands (top & bottom)
      const bandGeo = new THREE.BoxGeometry(p.thickness + 0.008, 0.045, 0.49);
      const bandTop = new THREE.Mesh(bandGeo, foilBandMat);
      bandTop.position.y = p.height * 0.34;
      mesh.add(bandTop);

      const bandBot = new THREE.Mesh(bandGeo, foilBandMat);
      bandBot.position.y = -p.height * 0.34;
      mesh.add(bandBot);

      scene.add(mesh);

      const basePos = new THREE.Vector3(p.x, p.y, p.z);
      const inwardDir = new THREE.Vector3(-p.x, 0, -p.z).normalize();
      bookMeshes.push({ mesh, placement: p, basePos, inwardDir, currentPull: 0 });
    }

    // === 6. AMBIENT GOLDEN DUST MOTES ===
    const dustCount = 240;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = Math.random() * 11;
      const a = Math.random() * Math.PI * 2;
      dustPositions[i * 3] = Math.cos(a) * r;
      dustPositions[i * 3 + 1] = 0.8 + Math.random() * 14;
      dustPositions[i * 3 + 2] = Math.sin(a) * r;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: "#E8C988",
      size: 0.06,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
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
          -0.32,
          Math.min(0.55, cameraTargetRef.current.pitch + dy * 0.0032)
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

      // Smooth damped camera flight
      const cur = cameraCurrentRef.current;
      const tgt = cameraTargetRef.current;
      cur.yaw += (tgt.yaw - cur.yaw) * 0.085;
      cur.pitch += (tgt.pitch - cur.pitch) * 0.085;
      cur.fov += (tgt.fov - cur.fov) * 0.085;

      if (Math.abs(camera.fov - cur.fov) > 0.02) {
        camera.fov = cur.fov;
        camera.updateProjectionMatrix();
      }

      lookTarget.set(
        Math.sin(cur.yaw) * Math.cos(cur.pitch) * 10,
        2.55 + Math.sin(cur.pitch) * 10,
        -Math.cos(cur.yaw) * Math.cos(cur.pitch) * 10
      );
      camera.lookAt(lookTarget);

      // Gentle ambient dust drift
      dustPoints.rotation.y += 0.00045;

      // Update compass heading every 10 frames
      if (frameTick % 10 === 0) {
        const deg = (((cur.yaw * 180) / Math.PI) % 360 + 360) % 360;
        setHeadingDeg(Math.round(deg));
      }

      // Raycast hover detection when not dragging or reading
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

      // Smooth book glide-out animation on hover/open
      for (let i = 0; i < bookMeshes.length; i++) {
        const item = bookMeshes[i];
        const isActive =
          i === hoveredIndex ||
          openBookRef.current?.book.code === item.placement.book.code;
        const targetPull = isActive ? 0.34 : 0;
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
      floorTex.dispose();
      domeTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [placements, selectBookToOpen]);

  // Filtered catalogue list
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

  // Open Book chapter verses split cleanly across Left & Right parchment pages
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

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#0E0E0D] text-[#ECEAE4] select-none">
      {/* FULL-VIEWPORT 3D THREE.JS CANVAS */}
      <div
        ref={mountRef}
        className={`h-full w-full transition-[filter] duration-300 ${
          openBook ? "blur-[4px] brightness-75" : ""
        }`}
      />

      {/* TOP-LEFT PERIMETER COORDINATE PLATE (95% viewport open) */}
      <div className="pointer-events-none fixed top-4 left-4 z-20 flex flex-col gap-2 sm:top-5 sm:left-6">
        <div className="pointer-events-auto flex items-center gap-3 border border-white/[0.12] bg-[#1C1C1B]/85 px-3.5 py-2 backdrop-blur-sm">
          <Link
            href="/"
            className="font-mono text-[11px] text-[#C9A962] transition hover:text-[#F4EAD5]"
          >
            ← {lang === "ka" ? "ატლასი" : "ATLAS"}
          </Link>
          <span className="h-3.5 w-px bg-white/15" />
          <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#ECEAE4]">
            ROTUNDA I · 77 VOLUMES · {String(headingDeg).padStart(3, "0")}°
          </div>
        </div>
      </div>

      {/* TOP-RIGHT LANGUAGE & HINT PLATE */}
      <div className="fixed top-4 right-4 z-20 flex items-center gap-2 sm:top-5 sm:right-6">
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
        <div className="pointer-events-none fixed top-20 left-1/2 z-20 -translate-x-1/2 border border-[#C9A962]/50 bg-[#1C1C1B]/92 px-4 py-2.5 text-center backdrop-blur-sm">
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
            · BAY {hoveredBook.bayNumber} · {hoveredBook.chapters}{" "}
            {lang === "ka" ? "თავი" : "CH."}
          </div>
          <div className="font-serif mt-0.5 text-[17px] text-[#F4EAD5]">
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
          <div className="flex flex-wrap items-center justify-center gap-1 border border-white/[0.12] bg-[#1C1C1B]/90 p-1 backdrop-blur-sm">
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

          <div className="hidden font-mono text-[10px] tracking-[0.12em] text-[#9C9A94]/80 sm:block">
            {lang === "ka"
              ? "გააცურე მაუსი 360° მოსაბრუნებლად · დააკლიკე ნებისმიერ 77 წიგნზე გასაშლელად · [B] კატალოგი"
              : "Drag to look 360° · Scroll to zoom · Click any of 77 volumes to unfold · [B] Catalogue"}
          </div>
        </div>
      )}

      {/* ARCHITECTURAL SPLIT-PANE CATALOGUE MODAL (#1C1C1B + #C9A962 + #F4EAD5) */}
      {catalogueOpen && !openBook && (
        <div
          onClick={() => setCatalogueOpen(false)}
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/55 px-4 py-12"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full max-h-[78dvh] w-full max-w-[920px] flex-col overflow-hidden border border-white/[0.14] bg-[#1C1C1B] text-[#ECEAE4] shadow-2xl"
          >
            {/* Header */}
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

            {/* Split Pane */}
            <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-12">
              {/* Left Rail — Warm Parchment Active Bar + 2px Gold Left Border */}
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

              {/* Right Pane — Crisp 1px Row Dividers */}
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

      {/* TACTILE 2-PAGE WARM-PARCHMENT OPEN BOOK SPREAD (#F4EAD5) */}
      {openBook && (
        <div
          onClick={closeBook}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/45 p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[82dvh] w-full max-w-[1060px] grid-cols-1 overflow-hidden border border-[#C9A962]/50 bg-[#F4EAD5] text-[#1E1D1B] shadow-[0_28px_80px_rgba(0,0,0,0.75)] md:grid-cols-2"
          >
            {/* Center Book Gutter Shadow (Desktop) */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-10 -translate-x-1/2 md:block"
              style={{
                background:
                  "linear-gradient(90deg, rgba(30,29,27,0) 0%, rgba(30,29,27,0.14) 50%, rgba(30,29,27,0) 100%)",
              }}
            />

            {/* LEFT PAGE: Title, Commentary & First Half of Chapter */}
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

            {/* RIGHT PAGE: Second Half of Chapter + Chapter Takeaway */}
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

          {/* OUTER PERIMETER BOOK CONTROLS */}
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
