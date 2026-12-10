"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { conceptProjects, type ConceptProject } from "@/lib/site";
import { Eyebrow, RevealText } from "@/components/motion/Reveal";
import { ConceptMockupFor } from "@/components/visuals/ConceptMockups";

gsap.registerPlugin(ScrollTrigger);

function ConceptBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan/10 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-cyan">
      <span className="h-1 w-1 rounded-full bg-cyan" />
      Concept project
    </span>
  );
}

function ProjectCard({ p, i, onOpen }: { p: ConceptProject; i: number; onOpen: () => void }) {
  return (
    <article className="group flex h-full w-full flex-col">
      <button
        type="button"
        onClick={onOpen}
       
        aria-label={`View concept: ${p.title}`}
        className="soft-card relative block aspect-[16/11] w-full overflow-hidden rounded-[1.5rem] bg-ink-2 text-left"
      >
        <div
          data-mask
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(var(--accent-rgb)/0.22),transparent_60%),radial-gradient(ellipse_at_100%_100%,rgb(var(--violet-rgb)/0.16),transparent_55%)]"
        />
        <div className="absolute inset-[7%] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
          <ConceptMockupFor kind={p.mockup} />
        </div>
        <div className="absolute left-4 top-4">
          <ConceptBadge />
        </div>
        <span className="view-pill absolute bottom-4 right-4 z-[2] flex h-9 items-center gap-2 rounded-full px-4 text-xs font-medium tracking-wide text-fg">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
          View
        </span>
      </button>
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <p className="eyebrow !text-[0.62rem]">
            0{i + 1} · {p.category}
          </p>
          <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{p.title}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{p.description}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {p.stack.map((s) => (
          <span key={s} className="soft-chip rounded-full px-2.5 py-1 text-[0.7rem] text-muted">
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

function ProjectDialog({ p, onClose }: { p: ConceptProject; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center p-3 md:items-center md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button aria-label="Close" className="absolute inset-0 bg-ink/80 backdrop-blur-md" onClick={onClose} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="concept-title"
        data-lenis-prevent
        className="soft-card relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] bg-ink-2"
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center soft-chip rounded-full bg-ink/70 backdrop-blur"
        >
          <X aria-hidden className="h-4 w-4" />
        </button>
        <div className="relative aspect-[16/9] border-b border-line bg-[radial-gradient(ellipse_at_50%_0%,rgb(var(--accent-rgb)/0.25),transparent_60%)]">
          <div className="absolute inset-[6%]">
            <ConceptMockupFor kind={p.mockup} />
          </div>
        </div>
        <div className="grid gap-8 p-6 md:grid-cols-5 md:p-10">
          <div className="md:col-span-3">
            <ConceptBadge />
            <p className="eyebrow mt-5">{p.category}</p>
            <h3 id="concept-title" className="mt-2 font-display text-3xl font-medium tracking-tight">
              {p.title}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
            <p className="mt-6 soft-card rounded-xl bg-ink p-4 text-sm text-muted">
              This is an internal design and engineering concept created to demonstrate our capabilities. It is not a
              client project, and no client, results or metrics are implied.
            </p>
          </div>
          <div className="space-y-6 md:col-span-2">
            <div>
              <h4 className="eyebrow mb-3">What it explores</h4>
              <ul className="space-y-2.5 text-sm text-fg/90">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="eyebrow mb-3">Technology</h4>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="soft-chip rounded-full px-2.5 py-1 text-xs text-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <a
              href="#contact"
              onClick={onClose}
              className="btn-soft inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-ink"
            >
              Build something like this
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<ConceptProject | null>(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const root = section.current;
    if (!root || !track.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.querySelector("[data-pin]"),
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      // 3D card zoom: cards swing in from the right, tilted and recessed,
      // and settle flat as they reach the centre of the track.
      el.querySelectorAll<HTMLElement>("[data-card3d]").forEach((card) => {
        gsap.fromTo(
          card,
          { rotateY: -22, scale: 0.9, z: -140, opacity: 0.6, transformPerspective: 1400, transformOrigin: "0% 50%" },
          {
            rotateY: 0,
            scale: 1,
            z: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 105%", end: "left 45%", scrub: true },
          },
        );
      });
      // Mask-reveal each card's backdrop as it travels in.
      el.querySelectorAll<HTMLElement>("[data-mask]").forEach((m) => {
        gsap.fromTo(
          m,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: m,
              containerAnimation: tween,
              start: "left 95%",
              end: "left 45%",
              scrub: true,
            },
          },
        );
      });
    });
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      root.querySelectorAll<HTMLElement>("[data-card3d]").forEach((card) => {
        gsap.fromTo(
          card,
          { rotateX: 10, scale: 0.95, y: 30, opacity: 0.6, transformPerspective: 1000, transformOrigin: "50% 100%" },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top bottom", end: "top 72%", scrub: 0.5 },
          },
        );
      });
      root.querySelectorAll<HTMLElement>("[data-mask]").forEach((m) => {
        gsap.fromTo(
          m,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: m, start: "top 95%", once: true } },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={section} aria-labelledby="work-title" className="relative">
      <div data-pin className="relative overflow-hidden py-20 md:py-28 lg:py-32 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pb-6 lg:pt-24">
        <div className="container-x mb-14 flex flex-col gap-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow className="mb-6 lg:mb-4">Selected work</Eyebrow>
            <RevealText
              as="h2"
              id="work-title"
              text="Digital Experiences. Engineered With Purpose."
              highlight={["Purpose"]}
              className="max-w-4xl font-display text-[clamp(2.2rem,4.6vw,4.2rem)] lg:text-[clamp(2.2rem,3.4vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.02em]"
            />
          </div>
          <RevealText
            as="p"
            mode="fade"
            delay={0.15}
            className="max-w-sm text-sm leading-relaxed text-muted"
            text="Until our client case studies are ready to share, these clearly labelled concept projects show how we think, design and build."
          />
        </div>

        <div
          ref={track}
          className="container-x flex flex-col gap-16 lg:w-max lg:max-w-none lg:flex-row lg:gap-10 lg:pr-[10vw]"
        >
          {conceptProjects.map((p, i) => (
            <div key={p.id} data-card3d className="lg:w-[min(34vw,500px)] lg:shrink-0">
              <ProjectCard p={p} i={i} onOpen={() => setOpen(p)} />
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <ProjectDialog p={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
