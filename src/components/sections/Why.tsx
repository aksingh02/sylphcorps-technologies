"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pillars } from "@/lib/site";
import { Eyebrow, RevealText } from "@/components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger);

type IconName = (typeof pillars)[number]["icon"];

/** Line icons that draw themselves in when revealed. */
function DrawIcon({ name, className = "h-8 w-8" }: { name: IconName; className?: string }) {
  const reduce = useReducedMotion();
  const paths: Record<IconName, string[]> = {
    cpu: [
      "M9 9h14v14H9z",
      "M13 13h6v6h-6z",
      "M12 4v5M16 4v5M20 4v5M12 23v5M16 23v5M20 23v5M4 12h5M4 16h5M4 20h5M23 12h5M23 16h5M23 20h5",
    ],
    pen: ["M6 26l4-1 14-14-3-3L7 22z", "M18 11l3 3", "M6 26l3-3"],
    layers: ["M16 5l11 6-11 6-11-6z", "M5 16l11 6 11-6", "M5 21l11 6 11-6"],
    infinity: ["M16 16c-3-4-5-6-8-6a6 6 0 0 0 0 12c3 0 5-2 8-6s5-6 8-6a6 6 0 0 1 0 12c-3 0-5-2-8-6z"],
  };
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      {paths[name].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="url(#why-g)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 1.8, delay: 0.2 + i * 0.25, ease: [0.65, 0, 0.35, 1] }}
        />
      ))}
    </svg>
  );
}

/**
 * Why SylphCorps — the four pillars as large cards that stack on top of
 * each other as you scroll. Each card settles back (smaller, dimmer) as the
 * next one slides over it.
 */
export default function Why() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-stack]");
      items.forEach((item, i) => {
        const card = item.querySelector<HTMLElement>("[data-card]");
        const next = items[i + 1];
        if (!card || !next) return;
        const dim = item.querySelector<HTMLElement>("[data-dim]");
        const st = { trigger: next, start: "top bottom", end: "top 30%", scrub: true };
        gsap.to(card, { scale: 0.9 + i * 0.02, ease: "none", scrollTrigger: st });
        // Settle back by fading toward the page colour: the card stays opaque
        // (nothing shows through) and never turns black in light mode.
        if (dim) gsap.to(dim, { opacity: 0.6, ease: "none", scrollTrigger: { ...st } });
      });
      // Orb inside each card drifts with scroll for depth.
      gsap.utils.toArray<HTMLElement>("[data-orb]").forEach((orb) => {
        gsap.fromTo(
          orb,
          { yPercent: 30, scale: 0.8 },
          {
            yPercent: -30,
            scale: 1.1,
            ease: "none",
            scrollTrigger: { trigger: orb, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="why" aria-labelledby="why-title" className="relative overflow-x-clip py-20 md:py-28 lg:py-32">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="why-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0" style={{ stopColor: "var(--cyan)" }} />
            <stop offset="0.5" style={{ stopColor: "var(--accent)" }} />
            <stop offset="1" style={{ stopColor: "var(--violet)" }} />
          </linearGradient>
        </defs>
      </svg>

      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky intro */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-6">Why SylphCorps</Eyebrow>
            <RevealText
              as="h2"
              id="why-title"
              text="More Than Development. A Technology Partnership."
              highlight={["Partnership"]}
              className="font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.02em]"
            />
            <RevealText
              as="p"
              mode="fade"
              delay={0.2}
              text="Four principles shape every product we take on, from the first conversation to the long run after launch."
              className="mt-8 max-w-md text-lg leading-relaxed text-muted"
            />
            <ol aria-hidden className="mt-10 hidden gap-2 lg:flex">
              {pillars.map((p) => (
                <li key={p.n} className="soft-chip rounded-full px-3 py-1.5 font-mono text-xs text-muted">
                  {p.n}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Stacking cards */}
        <ul className="space-y-6 lg:col-span-7">
          {pillars.map((p, i) => (
            <li
              key={p.n}
              data-stack
              className="sticky"
              style={{ top: `calc(6.5rem + ${i * 1.4}rem)`, zIndex: i + 1 }}
            >
              <div data-card className="origin-top will-change-transform">
                <div className="border-glow group rounded-[2rem]">
                  <article className="relative z-[1] grid min-h-[19rem] overflow-hidden rounded-[2rem] bg-ink-2 md:grid-cols-[1fr_auto]">
                    <div className="flex flex-col p-7 md:p-10">
                      <span className="font-mono text-xs tracking-[0.2em] text-dim">
                        {p.n} / 0{pillars.length}
                      </span>
                      <h3 className="mt-auto pt-14 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-[1.05] tracking-tight">
                        {p.title}
                      </h3>
                      <p className="mt-4 max-w-sm leading-relaxed text-muted">{p.body}</p>
                    </div>
                    {/* Visual panel */}
                    <div className="relative hidden w-56 items-center justify-center md:flex lg:w-64">
                      <div
                        data-orb
                        aria-hidden
                        className="absolute h-44 w-44 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(var(--accent-rgb)/0.3),transparent_70%)] blur-xl"
                      />
                      <div aria-hidden className="absolute h-40 w-40 animate-spin-slow rounded-full border border-dashed border-fg/15" />
                      <div
                        aria-hidden
                        className="absolute h-28 w-28 animate-spin-slow rounded-full border border-fg/10 [animation-direction:reverse]"
                      />
                      <span className="soft-chip relative flex h-20 w-20 items-center justify-center rounded-3xl bg-ink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-6 group-hover:scale-110">
                        <DrawIcon name={p.icon} className="h-10 w-10" />
                      </span>
                    </div>
                    <span
                      data-dim
                      aria-hidden
                      className="pointer-events-none absolute inset-0 z-[2] rounded-[2rem] bg-ink opacity-0"
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -bottom-10 right-6 font-display text-[9rem] leading-none text-fg/[0.05] md:hidden"
                    >
                      {p.n}
                    </span>
                  </article>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
