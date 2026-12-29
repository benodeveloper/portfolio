"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh, MeshStandardMaterial } from "three";
import { CanvasTexture, MathUtils, SRGBColorSpace } from "three";

/**
 * A tower built from the stack I work on: the cloud is the foundation, the browser is the top floor.
 * Floors are listed from the ground up.
 */
const floors = [
  { label: "AWS · GitHub Actions", stone: "#b4532f", sign: "#24150e", w: 1.9, d: 1.7, shift: 0.0, turn: 0.0 },
  { label: "Docker", stone: "#e2b36e", sign: "#24150e", w: 1.75, d: 1.6, shift: 0.18, turn: 0.1 },
  { label: "Reverb · Redis", stone: "#c4623a", sign: "#24150e", w: 1.7, d: 1.55, shift: -0.12, turn: -0.08 },
  { label: "Laravel 11", stone: "#efc47e", sign: "#24150e", w: 1.65, d: 1.5, shift: 0.14, turn: 0.12 },
  { label: "Browser · React", stone: "#e8d8bf", sign: "#24150e", w: 1.55, d: 1.45, shift: -0.06, turn: -0.05 },
];
const H = 1.05; // floor height
const TOWER_PX = 380; // height kept free for the tower under the hero text on phones

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return still;
}

/** 0 at the top of the page, 1 once the hero has scrolled away. */
function useScrollProgress() {
  const progress = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      progress.current = MathUtils.clamp(window.scrollY / (window.innerHeight * 0.9), 0, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

/** A small seeded random, so the lit windows are the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Paints one floor's facade: stone, brick courses, a window grid and a sign with the layer's name. */
function useFacade(label: string, stone: string, sign: string, seed: number) {
  const [maps, setMaps] = useState<{ map: CanvasTexture; glow: CanvasTexture } | null>(null);

  useEffect(() => {
    let alive = true;
    let made: CanvasTexture[] = [];
    document.fonts.ready.then(() => {
      if (!alive) return;
      const W = 640;
      const Hh = 400;
      const rand = seeded(seed * 9973 + 7);
      const face = document.createElement("canvas");
      const lit = document.createElement("canvas");
      face.width = lit.width = W;
      face.height = lit.height = Hh;
      const f = face.getContext("2d");
      const g = lit.getContext("2d");
      if (!f || !g) return;

      f.fillStyle = stone;
      f.fillRect(0, 0, W, Hh);
      // brick courses and a little grain
      f.fillStyle = "rgba(36,21,14,0.10)";
      for (let y = 6; y < Hh; y += 12) f.fillRect(0, y, W, 2);
      for (let i = 0; i < 900; i++) {
        f.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(36,21,14,0.07)";
        f.fillRect(rand() * W, rand() * Hh, 2, 2);
      }
      // a slab line at the top of the floor
      f.fillStyle = "rgba(255,248,236,0.55)";
      f.fillRect(0, 0, W, 10);

      g.fillStyle = "#000";
      g.fillRect(0, 0, W, Hh);

      // windows: 4 columns, 2 rows, deep frames and sky reflected in the glass
      const cols = 4;
      const rows = 2;
      const ww = 92;
      const wh = 104;
      const gx = (W - cols * ww) / (cols + 1);
      const top = 34;
      const gy = 22;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = gx + c * (ww + gx);
          const y = top + r * (wh + gy);
          f.fillStyle = "rgba(36,21,14,0.55)";
          f.fillRect(x - 6, y - 6, ww + 12, wh + 12);
          f.fillStyle = "#f7efe2";
          f.fillRect(x - 3, y - 3, ww + 6, wh + 6);
          const sky = f.createLinearGradient(x, y, x + ww, y + wh);
          sky.addColorStop(0, "#cfe9f3");
          sky.addColorStop(0.55, "#7fb9cf");
          sky.addColorStop(1, "#3f7d96");
          f.fillStyle = sky;
          f.fillRect(x, y, ww, wh);
          f.fillStyle = "rgba(247,239,226,0.9)";
          f.fillRect(x + ww / 2 - 2, y, 4, wh);
          // some rooms have the lights on
          if (rand() > 0.55) {
            g.fillStyle = rand() > 0.5 ? "#ffcf7a" : "#ffe3a8";
            g.fillRect(x, y, ww, wh);
          }
        }
      }

      // the sign band along the bottom
      const signY = Hh - 92;
      f.fillStyle = sign;
      f.fillRect(0, signY, W, 64);
      const css = getComputedStyle(document.body);
      const body = css.getPropertyValue("--font-inter").trim() || "sans-serif";
      f.fillStyle = "#f5eee5";
      f.font = `600 30px ${body}`;
      f.textBaseline = "middle";
      const text = label.toUpperCase().split("").join(String.fromCharCode(8202));
      f.fillText(text, 28, signY + 33);
      f.fillStyle = "#d3431b";
      f.fillRect(W - 64, signY + 18, 28, 28);

      const map = new CanvasTexture(face);
      const glow = new CanvasTexture(lit);
      map.colorSpace = glow.colorSpace = SRGBColorSpace;
      map.anisotropy = glow.anisotropy = 8;
      made = [map, glow];
      setMaps({ map, glow });
    });
    return () => {
      alive = false;
      made.forEach((t) => t.dispose());
    };
  }, [label, stone, sign, seed]);

  return maps;
}

function Floor({ index, still, bornRef }: { index: number; still: boolean; bornRef: React.RefObject<number | null> }) {
  const f = floors[index];
  const maps = useFacade(f.label, f.stone, f.sign, index + 1);
  const ref = useRef<Group>(null);
  const facades = useRef<(MeshStandardMaterial | null)[]>([]);
  const scroll = useScrollProgress();
  const restY = index * H + H / 2;

  useFrame(({ clock }, delta) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.elapsedTime;
    if (bornRef.current === null && maps) bornRef.current = t;
    const since = bornRef.current === null ? -1 : t - bornRef.current;

    // construction: each floor drops into place from the sky, ground floor first
    const k = still ? 1 : MathUtils.clamp((since - index * 0.32) / 0.9, 0, 1);
    const ease = k === 1 ? 1 : 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
    g.position.y = restY + (1 - ease) * 7;
    g.visible = since >= index * 0.32 || still;

    // the tower twists as the page scrolls, and sways a little on its own
    const p = scroll.current;
    const sway = still ? 0 : Math.sin(t * 0.7 + index * 0.9) * 0.025;
    g.rotation.y = MathUtils.damp(g.rotation.y, f.turn + p * index * 0.32 + sway, 4, delta);
    g.position.x = f.shift * (1 + p * 0.8);

    // the lights inside breathe
    const glow = still ? 0.8 : 0.75 + Math.sin(t * 1.3 + index * 2.1) * 0.25;
    facades.current.forEach((m) => m && (m.emissiveIntensity = glow));
  });

  return (
    <group ref={ref} position={[f.shift, restY + 7, 0]} visible={false}>
      <mesh>
        <boxGeometry args={[f.w, H, f.d]} />
        {/* four facades, then the roof and floor slabs */}
        {[0, 1, 2, 3, 4, 5].map((i) =>
          i === 2 || i === 3 ? (
            <meshStandardMaterial key={i} attach={`material-${i}`} color="#f0e4d1" roughness={0.9} />
          ) : (
            <meshStandardMaterial
              key={i}
              ref={(m) => { facades.current[i] = m; }}
              attach={`material-${i}`}
              map={maps?.map ?? null}
              emissiveMap={maps?.glow ?? null}
              emissive="#ffcf7a"
              emissiveIntensity={0.8}
              color={maps ? "#ffffff" : f.stone}
              roughness={0.75}
            />
          ),
        )}
      </mesh>
      {/* a thin cornice where floors meet */}
      <mesh position={[0, H / 2, 0]}>
        <boxGeometry args={[f.w + 0.08, 0.05, f.d + 0.08]} />
        <meshStandardMaterial color="#f7efe2" roughness={0.6} />
      </mesh>
    </group>
  );
}

/** A mast on the roof with a warning light that blinks. */
function Mast({ still, bornRef }: { still: boolean; bornRef: React.RefObject<number | null> }) {
  const group = useRef<Group>(null);
  const light = useRef<Mesh>(null);
  const top = floors.length * H;
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const since = bornRef.current === null ? -1 : t - bornRef.current;
    if (group.current) group.current.visible = still || since > floors.length * 0.32 + 0.6;
    if (light.current) light.current.scale.setScalar(still || Math.sin(t * 3) > 0.2 ? 1 : 0.2);
  });
  return (
    <group ref={group} position={[floors[floors.length - 1].shift, top, 0]} visible={false}>
      <mesh position={[0.35, 0.45, 0.2]}>
        <cylinderGeometry args={[0.02, 0.03, 0.9, 8]} />
        <meshStandardMaterial color="#24150e" />
      </mesh>
      <mesh ref={light} position={[0.35, 0.92, 0.2]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial color="#ff5a2c" />
      </mesh>
      <mesh position={[-0.3, 0.12, -0.2]}>
        <boxGeometry args={[0.5, 0.24, 0.4]} />
        <meshStandardMaterial color="#d9c7ab" roughness={0.9} />
      </mesh>
    </group>
  );
}

function Tower({ still }: { still: boolean }) {
  const group = useRef<Group>(null);
  const bornRef = useRef<number | null>(null);
  const { pointer, viewport, size } = useThree();
  const narrow = viewport.width < viewport.height;

  // fit the tower: beside the headline on wide screens, below it on phones; it always rises from the bottom edge
  const height = floors.length * H + 1;
  // on phones the tower gets the space reserved under the text (TOWER_PX in page.tsx)
  const phoneHeight = (TOWER_PX / size.height) * viewport.height;
  const scale = narrow ? Math.min(phoneHeight / height, viewport.width / 3.2) : Math.min((viewport.height * 0.92) / height, 1.25);
  const x = narrow ? 0 : viewport.width * 0.22;
  const y = -viewport.height / 2 - 0.15;

  const base = useMemo(() => (narrow ? -0.55 : -0.7), [narrow]);

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const drift = still ? 0 : Math.sin(t * 0.25) * 0.22;
    g.rotation.y = MathUtils.damp(g.rotation.y, base + drift + pointer.x * 0.35, 2.5, delta);
    g.rotation.x = MathUtils.damp(g.rotation.x, -0.04 + pointer.y * 0.05, 2.5, delta);
  });

  return (
    <group ref={group} position={[x, y, 0]} scale={scale}>
      {floors.map((_, i) => (
        <Floor key={i} index={i} still={still} bornRef={bornRef} />
      ))}
      <Mast still={still} bornRef={bornRef} />
    </group>
  );
}

/** The hero's 3D tower. Loaded client-side only (see hero-scene.tsx). */
export default function TowerScene() {
  const still = useStill();
  return (
    <Canvas
      camera={{ position: [0, 0.4, 10], fov: 34 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
      aria-hidden="true"
    >
      <hemisphereLight args={["#cfe9f3", "#502f20", 1.1]} />
      <directionalLight position={[-6, 8, 7]} intensity={2.6} color="#ffe6c4" />
      <directionalLight position={[6, 2, -4]} intensity={0.6} color="#aed9ea" />
      <Tower still={still} />
    </Canvas>
  );
}
