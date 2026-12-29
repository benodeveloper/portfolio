"use client";

import { Edges, Environment, Lightformer, RoundedBox, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh } from "three";
import { CanvasTexture, MathUtils, SRGBColorSpace } from "three";

/** The platform I am building now, layer by layer, top (browser) to bottom (cloud). */
const layers = [
  { label: "Browser", sub: "React · Inertia.js", color: "#5eead4" },
  { label: "Laravel 11", sub: "the application", color: "#ff8a3d" },
  { label: "Reverb · Redis", sub: "real time, queues", color: "#5eead4" },
  { label: "Docker", sub: "containers", color: "#ff8a3d" },
  { label: "AWS · GitHub Actions", sub: "media, CI/CD", color: "#5eead4" },
];

const GAP = 0.62; // spacing when stacked
const GAP_OPEN = 1.25; // spacing when fully exploded

/** 0 at the top of the page, 1 once the hero has scrolled away. Shared by every frame. */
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

/** Draws a layer's name onto a texture, so it sits on the glass and moves with it. */
function useLabelTexture(label: string, sub: string, color: string) {
  const [texture, setTexture] = useState<CanvasTexture | null>(null);
  useEffect(() => {
    let alive = true;
    let made: CanvasTexture | null = null;
    document.fonts.ready.then(() => {
      if (!alive) return;
      const css = getComputedStyle(document.body);
      const display = css.getPropertyValue("--font-sora").trim() || "sans-serif";
      const body = css.getPropertyValue("--font-inter").trim() || "sans-serif";
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 256;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = color;
      ctx.font = `600 92px ${display}`;
      ctx.fillText(label, 24, 112);
      ctx.fillStyle = "rgba(238,242,247,0.6)";
      ctx.font = `400 54px ${body}`;
      ctx.fillText(sub, 26, 200);
      made = new CanvasTexture(c);
      made.colorSpace = SRGBColorSpace;
      made.anisotropy = 8;
      setTexture(made);
    });
    return () => {
      alive = false;
      made?.dispose();
    };
  }, [label, sub, color]);
  return texture;
}

function Slab({ label, sub, color }: { label: string; sub: string; color: string }) {
  const texture = useLabelTexture(label, sub, color);
  return (
    <>
      <RoundedBox args={[3.2, 0.16, 2.1]} radius={0.07} smoothness={4}>
        <meshPhysicalMaterial
          color="#1a2436"
          metalness={0.3}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.4}
          transparent
          opacity={0.78}
        />
        <Edges color={color} threshold={15} />
      </RoundedBox>
      {/* the name, printed on the top face */}
      {texture && (
        <mesh position={[-0.2, 0.082, 0.62]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.6, 0.65]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      )}
      {/* a glowing strip on the front edge */}
      <mesh position={[0, 0, 1.06]}>
        <boxGeometry args={[2.6, 0.03, 0.01]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </>
  );
}

function Packet({ column, offset, color, still }: { column: [number, number]; offset: number; color: string; still: boolean }) {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    // travels from the top layer to the bottom one and starts again
    const t = still ? offset : (clock.elapsedTime * 0.28 + offset) % 1;
    const span = (layers.length - 1) * GAP_OPEN;
    ref.current.position.set(column[0], span / 2 - t * span, column[1]);
    ref.current.scale.setScalar(0.6 + Math.sin(t * Math.PI) * 0.6);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.07, 16, 16]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Stack({ still }: { still: boolean }) {
  const group = useRef<Group>(null);
  const slabs = useRef<(Group | null)[]>([]);
  const scroll = useScrollProgress();
  const { pointer, viewport } = useThree();
  // phones: a smaller stack above the headline; wider screens: beside it
  const narrow = viewport.width < 5.5;

  const packets = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        column: [((i * 37) % 23) / 23 * 2.4 - 1.2, ((i * 53) % 17) / 17 * 1.4 - 0.7] as [number, number],
        offset: i / 10,
        color: i % 2 ? "#ff8a3d" : "#5eead4",
      })),
    [],
  );

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const p = scroll.current;
    const spin = still ? 0 : clock.elapsedTime * 0.12;
    // follow the pointer a little, spin slowly, and tip forward as the stack opens up
    g.rotation.y = MathUtils.damp(g.rotation.y, -0.6 + spin + pointer.x * 0.35, 3, delta);
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.42 - pointer.y * 0.18 - p * 0.2, 3, delta);
    const gap = MathUtils.lerp(GAP, GAP_OPEN, still ? 0.6 : 0.45 + p * 0.55);
    slabs.current.forEach((s, i) => {
      if (!s) return;
      const y = ((layers.length - 1) / 2 - i) * gap;
      s.position.y = MathUtils.damp(s.position.y, y + (still ? 0 : Math.sin(clock.elapsedTime * 0.8 + i) * 0.04), 4, delta);
    });
  });

  return (
    <group ref={group} position={narrow ? [0, viewport.height * 0.22, 0] : [viewport.width * 0.2, -0.1, 0]} scale={narrow ? 0.5 : 1}>
      {layers.map((l, i) => (
        <group key={l.label} ref={(el) => { slabs.current[i] = el; }}>
          <Slab {...l} />
        </group>
      ))}
      {packets.map((pk, i) => (
        <Packet key={i} {...pk} still={still} />
      ))}
    </group>
  );
}

/** Full-bleed WebGL scene behind the hero text. Loaded client-side only (see hero-scene.tsx). */
export default function StackScene() {
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 1.2, 8.5], fov: 40 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#5eead4" />
      <pointLight position={[4, -3, -2]} intensity={30} color="#ff8a3d" />
      {/* studio lights for reflections on the glass, built here so nothing is downloaded */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={4} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color="#5eead4" />
        <Lightformer form="rect" intensity={4} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#ff8a3d" />
      </Environment>
      <Stack still={still} />
      {!still && <Sparkles count={70} scale={[14, 8, 6]} size={2} speed={0.25} opacity={0.5} color="#9fb7d9" />}
    </Canvas>
  );
}
