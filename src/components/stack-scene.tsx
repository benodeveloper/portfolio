"use client";

import { Edges, Environment, Lightformer, RoundedBox, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh, MeshBasicMaterial, PointLight } from "three";
import { CanvasTexture, Color, MathUtils, SRGBColorSpace, Vector3 } from "three";

const CYAN = "#5eead4";
const BLUE = "#4d7cff";

/** The platform I am building now, layer by layer, top (browser) to bottom (cloud). */
const layers = [
  { label: "Browser", sub: "React · Inertia.js", color: CYAN },
  { label: "Laravel 11", sub: "the application", color: BLUE },
  { label: "Reverb · Redis", sub: "real time, queues", color: CYAN },
  { label: "Docker", sub: "containers", color: BLUE },
  { label: "AWS · GitHub Actions", sub: "media, CI/CD", color: CYAN },
];

const GAP = 0.62; // spacing when stacked
const GAP_OPEN = 1.25; // spacing when fully exploded
const SPEED = 0.22; // packet trips per second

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

/** One glass layer. Its front strip flares each time the wave of packets passes through it. */
function Slab({ label, sub, color, index, still }: { label: string; sub: string; color: string; index: number; still: boolean }) {
  const texture = useLabelTexture(label, sub, color);
  const strip = useRef<MeshBasicMaterial>(null);
  const base = useMemo(() => new Color(color), [color]);

  useFrame(({ clock }) => {
    if (!strip.current) return;
    // the wave reaches this layer at its share of the trip, then fades
    const phase = (clock.elapsedTime * SPEED * 2 - index / (layers.length - 1) + 10) % 1;
    const flare = still ? 0 : Math.exp(-phase * 9);
    // values over 1 are picked up by the bloom
    strip.current.color.copy(base).multiplyScalar(1.2 + flare * 4);
  });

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
      {texture && (
        <mesh position={[-0.2, 0.082, 0.62]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.6, 0.65]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      )}
      <mesh position={[0, 0, 1.06]}>
        <boxGeometry args={[2.6, 0.03, 0.01]} />
        <meshBasicMaterial ref={strip} color={color} toneMapped={false} />
      </mesh>
    </>
  );
}

const TAIL = 6; // glowing beads behind each packet

/** A packet of data falling through the stack: a bright head with a fading comet tail. */
function Packet({ column, offset, color, still, span }: { column: [number, number]; offset: number; color: string; still: boolean; span: React.RefObject<number> }) {
  const beads = useRef<(Mesh | null)[]>([]);
  const glows = useMemo(
    () => Array.from({ length: TAIL }, (_, k) => new Color(color).multiplyScalar(k === 0 ? 4 : 2.6 * (1 - k / TAIL))),
    [color],
  );
  useFrame(({ clock }) => {
    const head = still ? offset : (clock.elapsedTime * SPEED + offset) % 1;
    const s = span.current;
    beads.current.forEach((b, k) => {
      if (!b) return;
      // each bead sits a little behind the head; none wraps round to the top
      const t = head - k * 0.012;
      b.visible = t > 0 && !(still && k > 0);
      b.position.set(column[0], s / 2 - t * s, column[1]);
      // grow in at the top, fade out at the bottom, so the loop has no visible jump
      b.scale.setScalar((Math.sin(Math.max(t, 0) * Math.PI) * 1.1 + 0.05) * (1 - k / (TAIL + 1)));
    });
  });
  return (
    <>
      {glows.map((g, k) => (
        <mesh key={k} ref={(el) => { beads.current[k] = el; }}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshBasicMaterial color={g} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

/** A light that follows the pointer, so the glass catches it as the visitor moves. */
function PointerLight() {
  const light = useRef<PointLight>(null);
  const target = useMemo(() => new Vector3(), []);
  const { pointer, viewport } = useThree();
  useFrame((_, delta) => {
    if (!light.current) return;
    target.set((pointer.x * viewport.width) / 2, (pointer.y * viewport.height) / 2, 3);
    light.current.position.lerp(target, 1 - Math.exp(-delta * 4));
  });
  return <pointLight ref={light} intensity={25} distance={9} color="#9ec5ff" />;
}

function Stack({ still }: { still: boolean }) {
  const group = useRef<Group>(null);
  const slabs = useRef<(Group | null)[]>([]);
  const span = useRef((layers.length - 1) * GAP);
  const scroll = useScrollProgress();
  const { pointer, viewport } = useThree();
  // phones: a smaller stack above the headline; wider screens: beside it
  const narrow = viewport.width < 5.5;

  const packets = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        column: [(((i * 37) % 23) / 23) * 2.4 - 1.2, (((i * 53) % 17) / 17) * 1.4 - 0.7] as [number, number],
        offset: i / 12,
        color: i % 2 ? BLUE : CYAN,
      })),
    [],
  );

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const p = scroll.current;
    const t = clock.elapsedTime;
    const spin = still ? 0 : t * 0.12;
    g.rotation.y = MathUtils.damp(g.rotation.y, -0.6 + spin + pointer.x * 0.35, 3, delta);
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.42 - pointer.y * 0.18 - p * 0.2, 3, delta);
    // the stack breathes: it opens and closes a little on its own, and opens fully on scroll
    const breathe = still ? 0 : Math.sin(t * 0.6) * 0.08;
    const gap = MathUtils.lerp(GAP, GAP_OPEN, still ? 0.6 : MathUtils.clamp(0.45 + breathe + p * 0.55, 0, 1));
    span.current = (layers.length - 1) * gap;
    slabs.current.forEach((s, i) => {
      if (!s) return;
      const y = ((layers.length - 1) / 2 - i) * gap;
      s.position.y = MathUtils.damp(s.position.y, y + (still ? 0 : Math.sin(t * 0.8 + i) * 0.04), 4, delta);
      s.rotation.y = still ? 0 : Math.sin(t * 0.5 + i * 0.7) * 0.03;
    });
  });

  return (
    <group ref={group} position={narrow ? [0, viewport.height * 0.22, 0] : [viewport.width * 0.2, -0.1, 0]} scale={narrow ? 0.5 : 1}>
      {layers.map((l, i) => (
        <group key={l.label} ref={(el) => { slabs.current[i] = el; }}>
          <Slab {...l} index={i} still={still} />
        </group>
      ))}
      {packets.map((pk, i) => (
        <Packet key={i} {...pk} still={still} span={span} />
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
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={30} color={CYAN} />
      <pointLight position={[4, -3, -2]} intensity={30} color={BLUE} />
      {!still && <PointerLight />}
      {/* studio lights for reflections on the glass, built here so nothing is downloaded */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={4} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color={CYAN} />
        <Lightformer form="rect" intensity={4} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color={BLUE} />
      </Environment>
      <Stack still={still} />
      {!still && <Sparkles count={90} scale={[14, 8, 6]} size={2.4} speed={0.35} opacity={0.6} color="#9fc0ff" />}
      {/* only colours brighter than white glow: the strips, packets and trails */}
      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur luminanceThreshold={1} intensity={1.1} radius={0.7} />
      </EffectComposer>
    </Canvas>
  );
}
