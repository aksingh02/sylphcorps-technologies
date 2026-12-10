import Link from "next/link";
import { services } from "@/lib/site";
import { Eyebrow, RevealText } from "@/components/motion/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { ServiceVisualFor } from "@/components/visuals/ServiceVisuals";
import { Parallax, ZoomCard3D } from "@/components/motion/ScrollFx";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow className="mb-6">Core expertise</Eyebrow>
            <RevealText
              as="h2"
              id="services-title"
              text="What We Build."
              className="font-display text-[clamp(2.8rem,8vw,7rem)] font-medium leading-[0.95] tracking-[-0.025em]"
            />
          </div>
          <RevealText
            as="p"
            mode="fade"
            delay={0.15}
            className="max-w-sm text-muted"
            text="Four disciplines, one engineering standard. Each product is designed, built and tested by a team that cares about the details users feel."
          />
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.slug}>
              <ZoomCard3D className="h-full" intensity={i % 2 ? 1.15 : 1}>
              <TiltCard className="border-glow h-full rounded-[1.75rem]">
                <article className="relative z-[1] flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-ink-2/80">
                  <div className="relative h-64 overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_50%_120%,rgb(var(--accent-rgb)/0.18),transparent_60%)] [perspective:900px] md:h-72">
                    <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
                    <Parallax speed={0.12} className="absolute inset-0">
                      <div aria-hidden className="absolute inset-0">
                        <ServiceVisualFor kind={s.visual} />
                      </div>
                    </Parallax>
                  </div>
                  <div className="flex flex-1 flex-col p-7 md:p-9">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-mono text-xs text-dim">{s.index}</span>
                      <span className="eyebrow !text-[0.62rem]">{s.short}</span>
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-tight md:text-[1.9rem]">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
                    <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${s.title} capabilities`}>
                      {s.capabilities.map((c) => (
                        <li
                          key={c}
                          className="soft-chip rounded-full px-3 py-1.5 text-xs text-muted transition-colors duration-300 group-hover:text-fg/90"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8">
                      <Link
                        href={`/services/${s.slug}`}
                        className="inline-flex items-center gap-2 text-sm text-fg after:absolute after:inset-0 after:z-[3] after:content-['']"
                      >
                        Explore {s.short.toLowerCase()}
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltCard>
              </ZoomCard3D>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
