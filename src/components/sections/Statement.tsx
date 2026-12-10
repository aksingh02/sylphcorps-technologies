"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, PenTool, Sparkles } from "lucide-react";
import { Eyebrow, RevealText } from "@/components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger);

const beliefs = [
  { icon: Cpu, title: "Engineering excellence", body: "Architecture, performance and code that is built to last." },
  { icon: PenTool, title: "Thoughtful design", body: "Interfaces shaped around the people who actually use them." },
  { icon: Sparkles, title: "Emerging technology", body: "AI and modern platforms, applied where they add real value." },
];

export default function Statement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const ctx = gsap.context(() => {
      // Floating glass objects drift and turn at different depths.
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const s = Number(el.dataset.speed) * (small ? 0.5 : 1);
        gsap.to(el, {
          yPercent: s * -120,
          rotate: s * 50,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      // The light behind the statement swells as you read it.
      gsap.fromTo(
        "[data-glow]",
        { scale: 0.6, opacity: 0.4 },
        {
          scale: 1.25,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "center center", scrub: true },
        },
      );
      // Belief cards rise in one after another, tilting up from depth.
      gsap.from("[data-belief]", {
        y: 60,
        rotateX: -18,
        opacity: 0,
        transformPerspective: 900,
        transformOrigin: "50% 100%",
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.12,
        clearProps: "transform",
        scrollTrigger: { trigger: "[data-beliefs]", start: "top 88%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="statement"
      ref={ref}
      aria-labelledby="statement-title"
      className="relative overflow-x-clip py-28 md:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          data-glow
          className="absolute left-1/2 top-[30%] h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--accent-rgb)/0.16),transparent_65%)] blur-2xl md:h-[48rem] md:w-[48rem]"
        />
        {/* Glass objects — no outlines, just light and depth */}
        <div data-speed="0.6" className="absolute right-[7%] top-[10%] animate-float">
          <div className="soft-card h-28 w-28 rotate-12 rounded-[2rem] bg-ink-2/60 md:h-44 md:w-44" />
        </div>
        <div data-speed="0.35" className="absolute bottom-[14%] left-[5%] animate-float [animation-delay:-3s]">
          <div className="h-24 w-24 rounded-full bg-[radial-gradient(circle_at_32%_28%,rgb(255_255_255/0.9),rgb(var(--bg-rgb)/0.6)_35%,rgb(var(--violet-rgb)/0.35)_100%)] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)] dark:bg-[radial-gradient(circle_at_32%_28%,rgb(241_236_227/0.55),rgb(60_60_62/0.6)_40%,rgb(20_20_21/0.9)_100%)] dark:shadow-[0_0_40px_-6px_rgb(241_236_227/0.25)] md:h-32 md:w-32" />
        </div>
        <div data-speed="0.9" className="absolute left-[16%] top-[16%] animate-float [animation-delay:-1.5s]">
          <div className="soft-card h-10 w-24 rounded-full bg-ink-2/60 md:h-12 md:w-32" />
        </div>
        <div data-speed="1.1" className="absolute bottom-[30%] right-[24%]">
          <div className="h-3 w-3 rotate-45 bg-fg/70 shadow-[0_0_24px_rgb(var(--fg-rgb)/0.5)]" />
        </div>
      </div>

      <div className="container-x">
        <Eyebrow className="mb-10">Our belief</Eyebrow>
        <RevealText
          as="h2"
          scrub
          id="statement-title"
          text="Technology should do more than work. It should move you forward."
          highlight={["move", "forward"]}
          className="max-w-5xl font-display text-[clamp(2.4rem,6.4vw,5.8rem)] font-medium leading-[1.02] tracking-[-0.02em] text-fg"
        />

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:items-end">
          <RevealText
            as="p"
            mode="fade"
            className="max-w-md text-lg leading-relaxed text-muted lg:col-span-4"
            text="We combine engineering excellence, thoughtful design, and emerging technologies to transform ambitious ideas into meaningful digital experiences."
          />
          <ul data-beliefs className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {beliefs.map((b, i) => (
              <li key={b.title} data-belief className={i === 1 ? "sm:-translate-y-8" : undefined}>
                <div className="border-glow group h-full rounded-[1.5rem]">
                  <div className="relative z-[1] flex h-full flex-col rounded-[1.5rem] bg-ink-2/80 p-6">
                    <span className="soft-chip flex h-11 w-11 items-center justify-center rounded-xl bg-ink transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <b.icon aria-hidden className="h-5 w-5 text-fg" strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-10 font-display text-xl font-medium tracking-tight">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{b.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
