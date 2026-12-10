"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isSmall = () => window.matchMedia("(max-width: 767px)").matches;
/** Motion scale: full on desktop, softer on tablets and touch, softest on phones. */
const motionScale = () =>
  isSmall() ? 0.5 : window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches ? 0.75 : 1;

/**
 * Parallax: moves its content at a different speed from the page while it
 * crosses the viewport. `speed` > 0 lags behind (deeper), < 0 runs ahead.
 * `axis="x"` turns it into horizontal drift.
 */
export function Parallax({
  children,
  speed = 0.2,
  axis = "y",
  className,
  fade = false,
}: {
  children: ReactNode;
  speed?: number;
  axis?: "x" | "y";
  className?: string;
  /** Also fade in/out at the edges of the viewport. */
  fade?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const amount = speed * motionScale() * 100;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { [axis === "y" ? "yPercent" : "xPercent"]: amount },
        {
          [axis === "y" ? "yPercent" : "xPercent"]: -amount,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      if (fade) {
        gsap.fromTo(
          el,
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: true },
          },
        );
      }
    }, el);
    return () => ctx.revert();
  }, [speed, axis, fade]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * 3D card zoom: the card starts tilted back and recessed in depth, then
 * zooms forward and flattens as it scrolls into place.
 */
export function ZoomCard3D({
  children,
  className,
  intensity = 1,
  origin = "50% 100%",
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  origin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const k = intensity * motionScale();
    // Short travel: the card is fully settled by the time its top reaches
    // the lower third of the screen, so slow scrolling or jumping to a
    // section never leaves faint or empty-looking gaps.
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          rotateX: 14 * k,
          scale: 1 - 0.07 * k,
          y: 36 * k,
          opacity: 0.6,
          transformPerspective: 1100,
          transformOrigin: origin,
        },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "top 72%",
            scrub: 0.5,
            // Once settled, drop the 3D transform so text renders crisp.
            onUpdate: (self) => {
              if (self.progress === 1) gsap.set(el, { clearProps: "transform" });
            },
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [intensity, origin]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Mask reveal: a rounded window opens from the centre while the content
 * inside settles from a slight zoom — a cinematic "curtain" on scroll.
 */
export function MaskReveal({
  children,
  className,
  inset = 12,
  radius = "2rem",
  end = "top 55%",
}: {
  children: ReactNode;
  className?: string;
  /** Starting inset in percent. */
  inset?: number;
  radius?: string;
  end?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const inner = el.firstElementChild as HTMLElement | null;
    const i = inset * motionScale();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top bottom", end, scrub: 0.5 },
      });
      tl.fromTo(
        el,
        { clipPath: `inset(${i}% ${i}% ${i}% ${i}% round ${radius})` },
        { clipPath: `inset(0% 0% 0% 0% round ${radius})`, ease: "none" },
        0,
      );
      if (inner) tl.fromTo(inner, { scale: 1.15 }, { scale: 1, ease: "none" }, 0);
    }, el);
    return () => ctx.revert();
  }, [inset, radius, end]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Staggered scroll-triggered entrance for direct children marked [data-stagger].
 */
export function StaggerIn({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-stagger]"), {
        y: 30,
        opacity: 0,
        rotateX: -8,
        transformPerspective: 800,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.09,
        clearProps: "transform",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
