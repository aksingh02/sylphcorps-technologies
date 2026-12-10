"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { bindPointer, pointer } from "./pointer";
import { palettes, type ScenePalette } from "./palette";
import { Studio } from "./Studio";
import type { Theme } from "@/lib/useTheme";

/**
 * Secondary scenes.
 * - "sculpture": concentric metal rings around a polished sphere (About).
 * - "glow": a large luminous wireframe form (CTA background).
 */
type Variant = "sculpture" | "glow";

function Rings({ animate, pal }: { animate: boolean; pal: ScenePalette }) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const specs = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        r: 1.25 + i * 0.22,
        tube: 0.035 - i * 0.003,
        speed: (i % 2 ? -1 : 1) * (0.12 + i * 0.035),
        tilt: [Math.PI / 2 + i * 0.18, i * 0.32, 0] as [number, number, number],
      })),
    [],
  );

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    if (!animate) return;
    rings.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.x += d * specs[i].speed;
      m.rotation.y += d * specs[i].speed * 0.6;
    });
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.4, 2.5, d);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.25, 2.5, d);
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
    }
  });

  return (
    <group ref={group} scale={0.68}>
      <mesh>
        <sphereGeometry args={[0.9, 64, 64]} />
        <meshPhysicalMaterial
          color={pal.sphere}
          metalness={pal.bloom ? 0.9 : 0.05}
          roughness={pal.bloom ? 0.12 : 0.22}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={pal.envIntensity}
        />
      </mesh>
      {specs.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            rings.current[i] = el;
          }}
          rotation={s.tilt}
        >
          <torusGeometry args={[s.r, Math.max(s.tube, 0.008), 20, 180]} />
          {i % 3 === 1 ? (
            <meshBasicMaterial color={pal.ringA} toneMapped={false} />
          ) : (
            <meshStandardMaterial color={pal.metal} metalness={1} roughness={pal.metalRoughness} envMapIntensity={pal.envIntensity} />
          )}
        </mesh>
      ))}
    </group>
  );
}

function Glow({ animate, pal }: { animate: boolean; pal: ScenePalette }) {
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    if (!animate) return;
    const d = Math.min(dt, 0.05);
    if (outer.current) {
      outer.current.rotation.y += d * 0.08;
      outer.current.rotation.x = THREE.MathUtils.damp(outer.current.rotation.x, pointer.y * 0.3, 2, d);
    }
    if (inner.current) {
      inner.current.rotation.y -= d * 0.14;
      inner.current.rotation.z += d * 0.05;
      const s = 1 + Math.sin(state.clock.elapsedTime * 0.9) * 0.03;
      inner.current.scale.setScalar(s);
    }
  });
  return (
    <group>
      <mesh ref={outer}>
        <icosahedronGeometry args={[2.3, 2]} />
        <meshBasicMaterial color={pal.ringA} wireframe transparent opacity={pal.bloom ? 0.28 : 0.16} toneMapped={false} />
      </mesh>
      <mesh ref={inner}>
        <torusKnotGeometry args={[1.05, 0.32, 220, 32, 2, 3]} />
        <meshPhysicalMaterial
          color={pal.metal}
          metalness={1}
          roughness={pal.metalRoughness}
          envMapIntensity={pal.envIntensity * 1.4}
        />
      </mesh>
    </group>
  );
}

export default function OrbScene({
  variant,
  active,
  reduceMotion,
  quality,
  theme,
}: {
  variant: Variant;
  active: boolean;
  reduceMotion: boolean;
  quality: "high" | "low";
  theme: Theme;
}) {
  useEffect(bindPointer, []);
  const pal = palettes[theme];
  const animate = !reduceMotion;
  return (
    <Canvas
      dpr={quality === "high" ? [1, 1.5] : 1}
      camera={{ position: [0, 0, variant === "glow" ? 8 : 6.4], fov: 35 }}
      gl={{ antialias: quality === "high", alpha: true }}
      frameloop={!active ? "never" : reduceMotion ? "demand" : "always"}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={pal.bloom ? 0.3 : 0.7} />
      <Suspense fallback={null}>
        {variant === "sculpture" ? <Rings key={theme} animate={animate} pal={pal} /> : <Glow key={theme} animate={animate} pal={pal} />}
        <Studio key={`env-${theme}`} pal={pal} resolution={128} />
        {quality === "high" && pal.bloom && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={0.7} luminanceThreshold={0.9} radius={0.6} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  );
}
