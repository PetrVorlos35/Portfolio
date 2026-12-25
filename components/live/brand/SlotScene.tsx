"use client";

/**
 * The week as a grid of free slots (rings). Bookings drop in as filled discs, then:
 *  - "hero": four of the slots fly into the wordmark and its strokes grow in;
 *  - "finale": every slot fills, column by column, and stays clickable.
 * Everything is built from the real logo geometry (geometry.ts), in logo units scaled by 0.01.
 */
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BOOKD, finalMark, type Part } from "./geometry";
import { MarkSvg } from "./drawings";

type Mode = "hero" | "finale";
type Role = "bowlB" | "oBooked" | "oFree" | "bowlD" | null;

const U = 0.01; // logo unit → world unit
const PITCH = 78; // slot spacing in logo units
const S = 16; // stroke
const RING_R = 22; // ring centre-line radius (30 - 16/2)

const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 4);
const easeInOut = (x: number) => {
  const t = Math.min(Math.max(x, 0), 1);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};
const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);

// Seeded random so server-less reloads look the same each visit.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export default function SlotScene({ mode, label, replayKey = 0 }: { mode: Mode; label: string; replayKey?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Without WebGL the constructor throws; show the drawn logo instead of taking the page down.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- WebGL support is only known once we try
      setFlat(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(-3, 4, 6);
    scene.add(key);

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    const root = new THREE.Group();
    scene.add(root);
    const stage = new THREE.Group(); // tilted by the pointer
    root.add(stage);

    const white = new THREE.MeshStandardMaterial({ color: new THREE.Color(BOOKD.paper), roughness: 0.34, metalness: 0.02, envMapIntensity: 0.9 });
    // Inkoust must read as Inkoust: little environment light, so the face keeps its hue.
    const accent = new THREE.MeshStandardMaterial({ color: new THREE.Color(BOOKD.accent), roughness: 0.42, metalness: 0, envMapIntensity: 0.32 });
    const ringGeo = new THREE.TorusGeometry(RING_R, S / 2, 28, 96);
    const discGeo = new THREE.CylinderGeometry(29, 29, S, 96);
    discGeo.rotateX(Math.PI / 2);
    const disposables: { dispose(): void }[] = [white, accent, ringGeo, discGeo, envTex, pmrem, renderer];

    // ---- grid ----
    const portrait = el.clientWidth < el.clientHeight * 0.9;
    const cols = portrait ? 5 : 9;
    const rows = portrait ? 7 : 5;
    const rand = rng(mode === "hero" ? 11122026 : 2026);

    type Slot = { ring: THREE.Mesh; disc: THREE.Mesh; gx: number; gy: number; col: number; row: number; booked: boolean; bookAt: number; role: Role; tx: number; ty: number; seed: number };
    const slots: Slot[] = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const gx = (col - (cols - 1) / 2) * PITCH;
        const gy = ((rows - 1) / 2 - row) * PITCH;
        const ring = new THREE.Mesh(ringGeo, white);
        const disc = new THREE.Mesh(discGeo, accent);
        disc.position.z = 1;
        const g = new THREE.Group();
        g.add(ring, disc);
        stage.add(g);
        const booked = mode === "finale" ? true : rand() < 0.42;
        const bookAt = mode === "finale" ? 0.9 + col * 0.16 + row * 0.05 + rand() * 0.08 : 0.9 + rand() * 1.4;
        slots.push({ ring, disc, gx, gy, col, row, booked, bookAt, role: null, tx: gx, ty: gy, seed: rand() });
        ring.userData.slot = slots.length - 1;
        disc.userData.slot = slots.length - 1;
      }
    }

    // ---- wordmark targets (hero only) ----
    const mark = finalMark();
    const markCx = mark.width / 2;
    const toWorldX = (x: number) => x - markCx;
    const toWorldY = (y: number) => 50 - y;
    const lines: { mesh: THREE.Mesh; from: THREE.Vector3; dir: THREE.Vector3; len: number; delay: number }[] = [];
    if (mode === "hero") {
      const bowls = mark.parts.filter((p) => p.t !== "line") as Exclude<Part, { t: "line" }>[];
      const roles: Role[] = ["bowlB", "oBooked", "oFree", "bowlD"];
      const taken = new Set<number>();
      bowls.forEach((b, i) => {
        const role = roles[i];
        const tx = toWorldX(b.cx);
        const ty = toWorldY(b.cy);
        const wantBooked = role === "oBooked";
        let best = -1;
        let bestD = Infinity;
        slots.forEach((s, k) => {
          if (taken.has(k) || s.booked !== wantBooked) return;
          const d = (s.gx - tx) ** 2 + (s.gy - ty) ** 2;
          if (d < bestD) { bestD = d; best = k; }
        });
        if (best < 0) best = slots.findIndex((_, k) => !taken.has(k));
        taken.add(best);
        const s = slots[best];
        s.role = role;
        s.booked = wantBooked;
        s.tx = tx;
        s.ty = ty;
      });
      let li = 0;
      for (const p of mark.parts) {
        if (p.t !== "line") continue;
        const a = new THREE.Vector3(toWorldX(p.x1), toWorldY(p.y1), 0);
        const b = new THREE.Vector3(toWorldX(p.x2), toWorldY(p.y2), 0);
        const len = a.distanceTo(b);
        const geo = new THREE.CapsuleGeometry(S / 2, len, 10, 32);
        disposables.push(geo);
        const mesh = new THREE.Mesh(geo, white);
        mesh.visible = false;
        stage.add(mesh);
        lines.push({ mesh, from: a, dir: b.clone().sub(a).normalize(), len, delay: li++ * 0.07 });
      }
    }

    // ---- layout ----
    const fit = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const gridW = cols * PITCH * U * 1.08;
      const gridH = rows * PITCH * U * 1.3;
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const dist = Math.max(gridH / 2 / tan, gridW / 2 / (tan * camera.aspect));
      camera.position.set(0, 0, dist);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    fit();
    root.scale.setScalar(U);

    // ---- pointer ----
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => { pointer.tx = 0; pointer.ty = 0; };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    // Finale: a click books or frees a slot.
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const toggled = new Map<number, number>(); // slot → time of toggle
    // Which slot is under the pointer. In the hero only the two o's answer, once the logo stands.
    const pick = (e: PointerEvent) => {
      if (mode === "hero" && clock < END - 0.6) return -1;
      const r = el.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
      ray.setFromCamera(ndc, camera);
      const pool = mode === "hero" ? slots.filter((s) => s.role === "oFree" || s.role === "oBooked") : slots;
      const hit = ray.intersectObjects(pool.flatMap((s) => [s.ring, s.disc]), false)[0];
      return hit ? (hit.object.userData.slot as number) : -1;
    };
    const onHover = (e: PointerEvent) => {
      el.style.cursor = pick(e) >= 0 ? "pointer" : "";
    };
    el.addEventListener("pointermove", onHover);
    const onClick = (e: PointerEvent) => {
      const i = pick(e);
      if (i < 0) return;
      slots[i].booked = !slots[i].booked;
      toggled.set(i, clock);
      wake();
    };
    el.addEventListener("pointerdown", onClick);

    // ---- frame ----
    const END = mode === "hero" ? 5.2 : 0.9 + cols * 0.16 + rows * 0.05 + 1;
    let clock = reduce ? END + 10 : 0;
    let last = performance.now();
    let raf = 0;
    let visible = false;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduce) clock += dt;
      const t = clock;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      stage.rotation.y = reduce ? 0 : pointer.x * 0.28;
      stage.rotation.x = reduce ? 0 : pointer.y * 0.2;

      const assemble = mode === "hero" ? easeInOut((t - 2.7) / 1.3) : 0;
      const zoom = mode === "hero" ? 1 + 0.85 * assemble : 1;
      stage.scale.setScalar(zoom);

      for (let i = 0; i < slots.length; i++) {
        const s = slots[i];
        const g = s.ring.parent!;
        const appear = easeOut((t - (s.col * 0.05 + s.row * 0.03)) / 0.6);
        const sinceToggle = toggled.has(i) ? t - toggled.get(i)! : Infinity;
        let fill = s.booked ? easeOut((t - s.bookAt) / 0.45) : 0;
        if (sinceToggle < Infinity) fill = reduce ? (s.booked ? 1 : 0) : s.booked ? easeOut(sinceToggle / 0.35) : 1 - easeOut(sinceToggle / 0.3);
        const float = reduce ? 0 : Math.sin(t * 1.1 + s.seed * 6.28) * 3;

        if (mode === "hero" && s.role) {
          g.position.set(s.gx + (s.tx - s.gx) * assemble, s.gy + (s.ty - s.gy) * assemble, float * (1 - assemble) + 8 * Math.sin(assemble * Math.PI));
          g.scale.setScalar(Math.max(appear, 0.0001));
          // a flip on the way in, and a quick bow when someone books or frees it
          g.rotation.y = Math.sin(assemble * Math.PI) * 0.9 + (sinceToggle < 0.6 ? Math.sin((sinceToggle / 0.6) * Math.PI) * 0.7 : 0);
        } else if (mode === "hero") {
          const out = easeInOut((t - 2.5 - s.seed * 0.35) / 0.8);
          g.position.set(s.gx * (1 + out * 0.35), s.gy * (1 + out * 0.35), float - out * 260);
          g.scale.setScalar(Math.max(appear * (1 - out), 0.0001));
          g.visible = out < 0.999;
        } else {
          g.position.set(s.gx, s.gy, float);
          g.scale.setScalar(Math.max(appear, 0.0001));
          // a booked slot bows once as it fills
          g.rotation.x = Math.sin(clamp01(fill) * Math.PI) * 0.6;
        }
        s.disc.scale.setScalar(Math.max(fill, 0.0001));
        s.disc.visible = fill > 0.001;
        // the ring hides under its disc
        s.ring.visible = fill < 0.98;
      }

      for (const l of lines) {
        const p = easeOut((t - 3.6 - l.delay) / 0.7);
        l.mesh.visible = p > 0.001;
        const half = (l.len * p) / 2;
        l.mesh.position.copy(l.from).addScaledVector(l.dir, half);
        l.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), l.dir);
        l.mesh.scale.set(1, Math.max(p, 0.0001), 1);
      }

      renderer.render(scene, camera);
      // With reduced motion one frame is enough; otherwise keep breathing while on screen.
      if (visible && !reduce) raf = requestAnimationFrame(frame);
      else raf = 0;
    };

    const wake = () => {
      if (!raf && (visible || reduce)) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    // Finale starts its clock the first time it scrolls into view.
    let started = mode === "hero" || reduce;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && document.visibilityState === "visible";
      if (entry.isIntersecting && !started) {
        started = true;
        clock = 0;
      }
      if (visible) wake();
    }, { threshold: 0.25 });
    io.observe(el);
    const onVis = () => {
      visible = document.visibilityState === "visible" && el.getBoundingClientRect().bottom > 0;
      if (visible) wake();
    };
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => {
      fit();
      if (!raf) renderer.render(scene, camera);
    });
    ro.observe(el);
    // first paint even before the observer fires
    renderer.render(scene, camera);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onClick);
      el.removeEventListener("pointermove", onHover);
      disposables.forEach((d) => d.dispose());
      renderer.domElement.remove();
    };
  }, [mode, replayKey]);

  return <div ref={host} className={`bb-scene bb-scene--${mode}`} role="img" aria-label={flat ? "bookd" : label}>{flat && <MarkSvg className="bb-flat" ink="#fff" />}</div>;
}
