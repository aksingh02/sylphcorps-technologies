"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import Scene3D from "@/components/three/Scene3D";
import StaticOrb from "@/components/three/StaticOrb";

const headline = ["We Build Digital", "Experiences That Move", "Businesses Forward."];
const disciplines = ["Websites", "Web Applications", "Mobile Apps", "SaaS", "AI Solutions"];
const ease = [0.16, 1, 0.3, 1] as const;
const viewport = { once: true, margin: "-15% 0px" } as const;

/**
 * "We Build Digital Experiences…" — the original hero motion (lines rising
 * out of a mask), copy on the left, the orbiting sculpture on the right. Plays when the
 * section scrolls into view.
 */
export default function Cta() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport,
          transition: { duration: 1.1, delay, ease },
        };

  return (
    <section aria-labelledby="cta-title" className="noise relative isolate min-h-[100svh] overflow-hidden">
      {/* Ambient backdrop */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_70%)]" />
        <div className="absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[36rem] w-[36rem] rounded-full bg-violet/10 blur-[140px]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-t from-transparent to-ink" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <Scene3D
        kind="hero"
        className="!absolute inset-0 -z-[5] max-md:opacity-60"
        fallback={<StaticOrb rings={4} intensity={1.2} />}
      />
      {/* Keeps the copy crisp where the sculpture sits behind it on phones */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[4] md:hidden bg-[radial-gradient(ellipse_90%_40%_at_50%_68%,rgb(var(--bg-rgb)/0.8),transparent_80%)]"
      />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-end pb-28 pt-40 md:justify-center md:py-28">
        <div className="max-w-[44rem] lg:max-w-[58%]">
          <motion.p className="eyebrow mb-7 flex items-center gap-3" {...rise(0.1)}>
            <span className="h-px w-8 bg-gradient-to-r from-accent to-cyan" />
            Digital Engineering &amp; Innovation
          </motion.p>

          <motion.h2
            id="cta-title"
            aria-label={headline.join(" ")}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={viewport}
            className="font-display text-[clamp(2.6rem,5.2vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-fg"
          >
            {headline.map((line, i) => (
              <span key={line} aria-hidden className="reveal-line">
                <motion.span
                  className={i === 2 ? "text-gradient" : undefined}
                  variants={{
                    hidden: { y: "110%" },
                    show: { y: "0%", transition: { duration: 1.3, delay: 0.25 + i * 0.12, ease } },
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <motion.p className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg" {...rise(0.75)}>
            From exceptional websites to intelligent applications, we engineer powerful digital products designed
            to scale, perform, and inspire.
          </motion.p>

          <motion.div className="mt-10 flex flex-wrap items-center gap-3" {...rise(0.9)}>
            <ButtonLink href="#services">Explore Our Capabilities</ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Start a Project
            </ButtonLink>
          </motion.div>

          <motion.ul
            aria-label="What we build"
            className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8rem] text-muted"
            {...rise(1.05)}
          >
            {disciplines.map((d, i) => (
              <li key={d} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden className="h-3 w-px bg-line-strong" />}
                {d}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
