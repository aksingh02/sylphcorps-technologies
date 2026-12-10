"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const rows = [
  ["Websites", "Web Applications", "Mobile Apps", "SaaS Platforms", "AI Solutions"],
  ["Engineered with precision", "Designed with purpose", "Built to scale", "Innovation in motion"],
];

/**
 * Two oversized editorial lines that drift in opposite directions as the
 * page scrolls — horizontal parallax tied directly to scroll position.
 */
export default function Marquee() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-row]").forEach((row, i) => {
        const dir = i % 2 ? 1 : -1;
        gsap.fromTo(
          row,
          { xPercent: dir > 0 ? -28 : 0 },
          {
            xPercent: dir > 0 ? 0 : -28,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.4 },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="What we do" className="relative overflow-hidden border-y border-line py-14 md:py-20">
      <p className="sr-only">{rows[0].join(", ")}</p>
      {rows.map((items, i) => (
        <div
          key={i}
          data-row
          aria-hidden
          className={`flex w-max items-center gap-8 whitespace-nowrap font-display leading-none tracking-[-0.02em] md:gap-12 ${
            i === 0 ? "text-[clamp(3rem,9vw,8.5rem)] text-fg" : "mt-4 text-[clamp(2rem,6vw,5.5rem)] italic text-dim md:mt-6"
          }`}
        >
          {[...items, ...items, ...items].map((t, j) => (
            <span key={j} className="flex items-center gap-8 md:gap-12">
              {t}
              <span aria-hidden className="inline-block h-[0.18em] w-[0.18em] rotate-45 bg-current opacity-60" />
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}
