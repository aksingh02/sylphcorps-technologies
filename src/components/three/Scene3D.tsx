"use client";

import dynamic from "next/dynamic";
import { useRef, type ReactNode } from "react";
import { useDeviceProfile, useInView } from "@/lib/useDeviceProfile";
import { useTheme } from "@/lib/useTheme";

// Heavy 3D code is split into its own chunks and never server-rendered.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });
const OrbScene = dynamic(() => import("./OrbScene"), { ssr: false });

type Kind = "hero" | "sculpture" | "glow";

/**
 * Mounts a WebGL scene only when the browser supports it and the
 * element is near the viewport. A static CSS fallback is always rendered
 * underneath, so there is no layout shift and nothing is lost without WebGL.
 *
 * Secondary scenes ("sculpture", "glow") stay as static art on low-end
 * devices to protect battery and frame rate; the hero gets a lighter build.
 */
export default function Scene3D({
  kind,
  fallback,
  className = "",
  priority = false,
}: {
  kind: Kind;
  fallback: ReactNode;
  className?: string;
  /** Main visual of the page: render in 3D on low-power devices too (with the lighter build). */
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const profile = useDeviceProfile();
  const near = useInView(ref, "300px");
  const theme = useTheme();

  const allow3D =
    !!profile && profile.webgl && (kind === "hero" || priority || profile.quality === "high");

  return (
    <div ref={ref} aria-hidden className={`relative ${className}`}>
      <div
        className={`absolute inset-0 transition-opacity delay-700 duration-[1600ms] ${allow3D ? "opacity-0" : "opacity-100"}`}
      >
        {fallback}
      </div>
      {allow3D && (kind === "hero" || priority || near) && (
        <div className="absolute inset-0 animate-[fadeIn_1.6s_ease_forwards] opacity-0">
          {kind === "hero" ? (
            <HeroScene quality={profile.quality} active={near} reduceMotion={profile.reduceMotion} theme={theme} />
          ) : (
            <OrbScene
              variant={kind}
              quality={profile.quality}
              active={near}
              reduceMotion={profile.reduceMotion}
              theme={theme}
            />
          )}
        </div>
      )}
    </div>
  );
}
