"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/lib/site";
import { Eyebrow, RevealText } from "@/components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const list = root.querySelector("[data-steps]");
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: reduce ? false : 0.6 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 62%",
          end: "bottom 62%",
          toggleClass: { targets: el, className: "is-active" },
        });
        if (!reduce) {
          gsap.from(el.querySelector("[data-card]"), {
            rotateX: -12,
            y: 36,
            opacity: 0,
            transformPerspective: 900,
            transformOrigin: "50% 0%",
            duration: 1.2,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
          });
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={ref} aria-labelledby="process-title" className="relative py-20 md:py-28 lg:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_50%,rgb(var(--cyan-rgb)/0.06),transparent_50%)]"
      />
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-6">How we work</Eyebrow>
            <RevealText
              as="h2"
              id="process-title"
              text="From First Idea to Fully Engineered Product."
              highlight={["Engineered"]}
              className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.02] tracking-[-0.02em]"
            />
            <RevealText
              as="p"
              mode="fade"
              delay={0.15}
              className="mt-8 max-w-md leading-relaxed text-muted"
              text="A clear, collaborative process that keeps everyone aligned — from the first conversation to long after launch."
            />
          </div>
        </div>

        <ol data-steps className="relative lg:col-span-7">
          <div aria-hidden className="absolute bottom-0 left-[1.15rem] top-0 w-px bg-line md:left-[1.4rem]">
            <div
              ref={line}
              className="h-full w-full origin-top bg-gradient-to-b from-cyan via-accent to-violet shadow-[0_0_12px_rgb(var(--accent-rgb)/0.8)]"
            />
          </div>
          {processSteps.map((s) => (
            <li key={s.n} data-step className="group/step relative pb-10 pl-14 last:pb-0 md:pb-14 md:pl-20">
              <span
                aria-hidden
                className="absolute left-0 top-1 flex h-[2.3rem] w-[2.3rem] items-center justify-center soft-chip rounded-full bg-ink text-[0.7rem] tabular-nums text-dim transition-all duration-700 group-[.is-active]/step:text-fg group-[.is-active]/step:shadow-[0_0_24px_rgb(var(--accent-rgb)/0.55)] md:h-[2.8rem] md:w-[2.8rem]"
              >
                {s.n}
              </span>
              <div
                data-card
                className="soft-card rounded-2xl bg-ink-2/60 p-6 group-[.is-active]/step:bg-ink-2 md:p-8"
              >
                <h3 className="font-display text-2xl font-medium tracking-tight text-fg/60 transition-colors duration-700 group-[.is-active]/step:text-fg md:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
