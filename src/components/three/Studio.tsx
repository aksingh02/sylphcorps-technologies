"use client";

import { Environment, Lightformer } from "@react-three/drei";
import type { ScenePalette } from "./palette";

/* ───────────── Studio lighting without external HDR files ───────────── */
export function Studio({ pal, resolution = 256 }: { pal: ScenePalette; resolution?: number }) {
  // Neutral, warm-white softboxes: reflections stay monochrome in both themes.
  return (
    <Environment resolution={resolution} frames={1}>
      <color attach="background" args={[pal.bloom ? "#0b0b0c" : "#8d877c"]} />
      <Lightformer form="rect" intensity={3} color={pal.light} position={[0, 5, -6]} scale={[10, 2, 1]} />
      <Lightformer form="rect" intensity={2.5} color={pal.light} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
      <Lightformer form="rect" intensity={1.5} color={pal.light} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
      <Lightformer form="ring" intensity={2} color={pal.light} position={[0, -4, 4]} scale={3} />
    </Environment>
  );
}

