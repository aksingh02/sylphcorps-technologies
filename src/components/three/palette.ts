import type { Theme } from "@/lib/useTheme";

/**
 * Monochrome 3D palettes.
 * Light: porcelain glass and graphite metal on a bone background (no bloom).
 * Dark: smoked glass with bone-white glowing edges on graphite (with bloom).
 * Values above 1 are intentional "overbright" colours that feed the bloom pass.
 */
export type ScenePalette = {
  bloom: boolean;
  background: string;
  glass: string;
  glassTint: string;
  heart: [number, number, number];
  line: string;
  lineOpacity: number;
  node: [number, number, number];
  ringA: [number, number, number];
  ringB: [number, number, number];
  metal: string;
  metalRoughness: number;
  sphere: string;
  particle: string;
  particleOpacity: number;
  additive: boolean;
  light: string;
  envIntensity: number;
};

export const palettes: Record<Theme, ScenePalette> = {
  light: {
    bloom: false,
    background: "#f1ebe0",
    glass: "#ffffff",
    glassTint: "#d9d2c4",
    heart: [0.11, 0.11, 0.12],
    line: "#1c1c1e",
    lineOpacity: 0.3,
    node: [0.13, 0.13, 0.14],
    ringA: [0.16, 0.16, 0.17],
    ringB: [0.36, 0.35, 0.33],
    metal: "#5a5751",
    metalRoughness: 0.28,
    sphere: "#efe9de",
    particle: "#2a2927",
    particleOpacity: 0.45,
    additive: false,
    light: "#fffaf0",
    envIntensity: 1.1,
  },
  dark: {
    bloom: true,
    background: "#161617",
    glass: "#f1ece3",
    glassTint: "#a9a294",
    heart: [1.7, 1.6, 1.45],
    line: "#f1ece3",
    lineOpacity: 0.24,
    node: [1.35, 1.3, 1.2],
    ringA: [1.0, 0.96, 0.88],
    ringB: [0.62, 0.6, 0.56],
    metal: "#d8d2c6",
    metalRoughness: 0.2,
    sphere: "#1e1e20",
    particle: "#f1ece3",
    particleOpacity: 0.6,
    additive: true,
    light: "#fff6e8",
    envIntensity: 1.4,
  },
};
