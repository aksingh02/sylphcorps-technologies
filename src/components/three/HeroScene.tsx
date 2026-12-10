"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import { Studio } from "./Studio";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { bindPointer, pointer } from "./pointer";
import { palettes, type ScenePalette } from "./palette";
import type { Theme } from "@/lib/useTheme";

type Quality = "high" | "low";


/** Small seeded PRNG so particle layout is deterministic (and render-pure). */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ───────────── Soft round sprite for particles ───────────── */
function useDotTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.35, "rgba(255,255,255,0.6)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
}

/* ───────────── Ambient particles ───────────── */
function Particles({ count, pal }: { count: number; pal: ScenePalette }) {
  const ref = useRef<THREE.Points>(null);
  const tex = useDotTexture();
  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const rand = mulberry32(7);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + rand() * 7;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      positions.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th) - 2], i * 3);
    }
    return positions;
  }, [count]);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        map={tex}
        color={pal.particle}
        transparent
        opacity={pal.particleOpacity}
        depthWrite={false}
        blending={pal.additive ? THREE.AdditiveBlending : THREE.NormalBlending}
        sizeAttenuation
      />
    </points>
  );
}

/* ───────────── Luminous lattice: edges + nodes of a dodecahedron ───────────── */
function Lattice({ radius = 2.05, pal }: { radius?: number; pal: ScenePalette }) {
  const { edges, nodes } = useMemo(() => {
    const base = new THREE.DodecahedronGeometry(radius, 0);
    const edges = new THREE.EdgesGeometry(base);
    const pos = base.getAttribute("position");
    const seen = new Map<string, THREE.Vector3>();
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      seen.set(v.toArray().map((n) => n.toFixed(3)).join(","), v);
    }
    base.dispose();
    return { edges, nodes: [...seen.values()] };
  }, [radius]);

  const inst = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    if (!inst.current) return;
    const m = new THREE.Matrix4();
    nodes.forEach((v, i) => {
      m.makeTranslation(v.x, v.y, v.z);
      inst.current!.setMatrixAt(i, m);
    });
    inst.current.instanceMatrix.needsUpdate = true;
  }, [nodes]);

  return (
    <group>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={pal.line} transparent opacity={pal.lineOpacity} />
      </lineSegments>
      <instancedMesh ref={inst} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshBasicMaterial color={pal.node} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/* ───────────── The sculpture ───────────── */
function Sculpture({ quality, animate, pal }: { quality: Quality; animate: boolean; pal: ScenePalette }) {
  const root = useRef<THREE.Group>(null);
  const lattice = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const arcs = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const { size, viewport } = useThree();
  const compact = size.width < 768;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(dt, 0.05);
    // Scroll progress of this canvas's own section through the screen
    // (-1 entering from below, 0 centred, 1 leaving at the top).
    const rect = state.gl.domElement.getBoundingClientRect();
    const vh = Math.max(window.innerHeight, 1);
    const p = THREE.MathUtils.clamp((vh / 2 - (rect.top + rect.height / 2)) / vh, -1, 1);

    if (root.current) {
      const tx = animate ? pointer.y * 0.22 + p * 0.35 : 0;
      const ty = animate ? pointer.x * 0.35 : 0;
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, tx, 3, d);
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, ty + (animate ? t * 0.06 : 0.5), 3, d);
      // Beside the copy on wide screens (vertically centred with it),
      // above it on phones; drifting gently with scroll.
      root.current.position.y = THREE.MathUtils.damp(root.current.position.y, (compact ? 1.25 : 0) + p * 0.4, 4, d);
      root.current.position.x = THREE.MathUtils.damp(root.current.position.x, compact ? 0 : viewport.width * 0.26, 4, d);
      const s = compact ? 0.36 : Math.min(0.56, viewport.height * 0.11, viewport.width * 0.055);
      root.current.scale.setScalar(THREE.MathUtils.damp(root.current.scale.x, s, 4, d));
    }
    if (!animate) return;
    if (lattice.current) {
      lattice.current.rotation.y -= d * 0.08;
      lattice.current.rotation.z += d * 0.03;
    }
    if (ringA.current) ringA.current.rotation.z += d * 0.25;
    if (ringB.current) ringB.current.rotation.x -= d * 0.18;
    if (arcs.current) arcs.current.rotation.y += d * 0.12;
    if (core.current) {
      core.current.rotation.x += d * 0.15;
      core.current.rotation.y += d * 0.2;
      core.current.position.y = Math.sin(t * 0.8) * 0.06;
    }
  });

  const metal = (
    <meshStandardMaterial color={pal.metal} metalness={1} roughness={pal.metalRoughness} envMapIntensity={pal.envIntensity} />
  );

  return (
    <group ref={root}>
      {/* Glass core */}
      <mesh ref={core}>
        <icosahedronGeometry args={[1.12, 0]} />
        {quality === "high" ? (
          <MeshTransmissionMaterial
            samples={6}
            resolution={512}
            thickness={1.1}
            roughness={0.06}
            ior={1.42}
            chromaticAberration={0.08}
            anisotropy={0.2}
            distortion={0.15}
            distortionScale={0.4}
            temporalDistortion={0.08}
            iridescence={0.25}
            iridescenceIOR={1.3}
            backside
            backsideThickness={0.5}
            color={pal.glass}
            attenuationColor={pal.glassTint}
            background={new THREE.Color(pal.background)}
            attenuationDistance={2.5}
          />
        ) : (
          <meshPhysicalMaterial
            color={pal.glass}
            metalness={0.1}
            roughness={0.12}
            clearcoat={1}
            iridescence={0.3}
            transparent
            opacity={0.6}
            envMapIntensity={2}
            flatShading
          />
        )}
      </mesh>

      {/* Luminous heart */}
      <mesh>
        <octahedronGeometry args={[0.34, 0]} />
        <meshBasicMaterial color={pal.heart} toneMapped={false} />
      </mesh>

      <group ref={lattice}>
        <Lattice pal={pal} />
      </group>

      {/* Orbit rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.75, 0.012, 16, 220]} />
        <meshBasicMaterial color={pal.ringA} toneMapped={false} />
      </mesh>
      <mesh ref={ringB} rotation={[0.4, Math.PI / 2.2, 0]}>
        <torusGeometry args={[3.05, 0.008, 16, 220]} />
        <meshBasicMaterial color={pal.ringB} toneMapped={false} transparent opacity={0.8} />
      </mesh>

      {/* Architectural metal arcs */}
      <group ref={arcs}>
        <mesh rotation={[0.3, 0, 0.2]}>
          <torusGeometry args={[2.35, 0.045, 24, 160, Math.PI * 0.9]} />
          {metal}
        </mesh>
        <mesh rotation={[-0.5, Math.PI, -0.4]}>
          <torusGeometry args={[2.45, 0.03, 24, 160, Math.PI * 0.6]} />
          {metal}
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.6, 1.2]}>
          <torusGeometry args={[1.75, 0.022, 24, 140, Math.PI * 1.2]} />
          {metal}
        </mesh>
      </group>
    </group>
  );
}

export default function HeroScene({
  quality,
  active,
  reduceMotion,
  theme,
}: {
  quality: Quality;
  active: boolean;
  reduceMotion: boolean;
  theme: Theme;
}) {
  useEffect(bindPointer, []);
  const high = quality === "high";
  const pal = palettes[theme];
  return (
    <Canvas
      dpr={high ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 8], fov: 35 }}
      gl={{ antialias: high, alpha: true, powerPreference: "high-performance" }}
      frameloop={!active ? "never" : reduceMotion ? "demand" : "always"}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={pal.bloom ? 0.25 : 0.6} />
      <directionalLight position={[4, 6, 3]} intensity={1.2} color={pal.light} />
      <Suspense fallback={null}>
        <Sculpture key={theme} quality={quality} animate={!reduceMotion} pal={pal} />
        <Particles count={high ? 900 : 260} pal={pal} />
        <Studio key={`env-${theme}`} pal={pal} />
        {high && pal.bloom && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.9} luminanceSmoothing={0.2} radius={0.7} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  );
}
