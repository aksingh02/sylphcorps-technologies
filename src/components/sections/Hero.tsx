"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import Scene3D from "@/components/three/Scene3D";
import StaticOrb from "@/components/three/StaticOrb";
import { site } from "@/lib/site";

const words = ["Have", "an", "Ambitious", "Idea?"];
const ease = [0.16, 1, 0.3, 1] as const;
// Starts once the page's own fade-in has finished, so the reveal is seen.
const START = 0.45;

/**
 * Landing hero: "Have an Ambitious Idea?" — full-bleed, centred headline over
 * the glowing sculpture, with drifting aurora light and a slowly moving grid.
 */
export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22, filter: "blur(10px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } },
          transition: { duration: 1.1, delay: START + delay, ease },
        };

  return (
    <section id="top" aria-labelledby="hero-title" className="noise relative isolate overflow-hidden">
      {/* Animated backdrop */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgb(var(--accent-rgb)/0.22),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgb(var(--cyan-rgb)/0.1),transparent_50%),radial-gradient(ellipse_at_90%_0%,rgb(var(--violet-rgb)/0.14),transparent_50%)]" />
        <div className="aurora absolute inset-0 overflow-hidden">
          <span />
          <span />
          <span />
        </div>
        <div className="grid-bg grid-drift absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_50%_50%,black_10%,transparent_70%)]" />
      </div>

      <Scene3D
        kind="glow"
        priority
        className="!absolute inset-0 -z-[5] opacity-70"
        fallback={<StaticOrb rings={4} intensity={1.2} />}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[4] bg-[radial-gradient(ellipse_48%_42%_at_50%_55%,rgb(var(--bg-rgb)/0.82),rgb(var(--bg-rgb)/0.35)_60%,transparent_80%)] max-md:bg-[radial-gradient(ellipse_75%_40%_at_50%_52%,rgb(var(--bg-rgb)/0.85),rgb(var(--bg-rgb)/0.4)_60%,transparent_85%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-[3] h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-x relative flex min-h-[100svh] flex-col items-center justify-center pb-20 pt-32 text-center">
        <motion.p className="eyebrow mb-8" {...rise(0)}>
          Let&apos;s build together
        </motion.p>

        <h1
          id="hero-title"
          aria-label={words.join(" ")}
          className="font-display text-[clamp(2.8rem,8vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.025em] text-fg"
        >
          {words.map((w, i) => (
            <Fragment key={w}>
            <span aria-hidden className="reveal-word">
              <motion.span
                className={`inline-block ${w === "Ambitious" ? "shimmer italic pr-[0.06em]" : ""}`}
                initial={reduce ? false : { y: "115%", rotate: 6, opacity: 0, filter: "blur(12px)" }}
                animate={{ y: "0%", rotate: 0, opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                transition={{ duration: 1.25, delay: START + 0.12 + i * 0.12, ease }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </h1>

        <motion.p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted" {...rise(0.75)}>
          Let&apos;s turn it into something exceptional. Tell us what you&apos;re building, and let&apos;s explore
          what&apos;s possible together.
        </motion.p>
        <motion.div className="mt-10 flex flex-wrap items-center justify-center gap-3" {...rise(0.9)}>
          <ButtonLink href="#contact">Start Your Project</ButtonLink>
          <ButtonLink href={`mailto:${site.email}?subject=Hello%20SylphCorps`} variant="ghost">
            Talk to Our Team
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
