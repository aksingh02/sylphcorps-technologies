import { techGroups } from "@/lib/site";
import { Eyebrow, RevealText } from "@/components/motion/Reveal";
import { LogoMark } from "@/components/brand/Logo";
import { ZoomCard3D } from "@/components/motion/ScrollFx";

const ys = [16.6, 50, 83.4];

function Group({ i }: { i: number }) {
  const g = techGroups[i];
  return (
    <ZoomCard3D className="relative" intensity={0.55 + (i % 3) * 0.15}>
      <div className="border-glow rounded-2xl">
        <div className="relative z-[1] rounded-2xl bg-ink-2/85 p-5 backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-medium tracking-tight">{g.category}</h3>
            <span className="font-mono text-[0.65rem] text-dim">0{i + 1}</span>
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {g.items.map((t) => (
              <li
                key={t}
                className="flex items-center gap-2 soft-chip rounded-lg px-2.5 py-2 text-[0.8rem] text-muted transition-colors duration-300 hover:text-fg"
              >
                <span
                  aria-hidden
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-fg/15 to-fg/[0.03] font-display text-[0.6rem] font-semibold text-fg"
                >
                  {t.replace(/[^A-Za-z]/g, "").slice(0, 2)}
                </span>
                <span className="truncate">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ZoomCard3D>
  );
}

export default function TechStack() {
  const left = [0, 1, 2];
  const right = [3, 4, 5];
  return (
    <section id="expertise" aria-labelledby="tech-title" className="relative overflow-hidden py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="mx-auto mb-16 max-w-3xl text-center md:mb-16">
          <Eyebrow className="mb-6 justify-center">Technology expertise</Eyebrow>
          <RevealText
            as="h2"
            id="tech-title"
            text="Built With Modern Technology."
            className="font-display text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.02em]"
          />
          <RevealText
            as="p"
            mode="fade"
            delay={0.15}
            className="mt-6 text-muted"
            text="A carefully chosen ecosystem we work with every day — selected for reliability, performance and the long-term health of your product."
          />
        </div>

        <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_minmax(180px,240px)_1fr] lg:gap-x-16 lg:gap-y-6">
          {/* Animated connection network (desktop) */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <defs>
              <linearGradient id="tech-l" x1="0" x2="1">
                <stop offset="0" style={{ stopColor: "var(--accent)" }} stopOpacity="0.1" />
                <stop offset="1" style={{ stopColor: "var(--cyan)" }} stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="tech-r" x1="1" x2="0">
                <stop offset="0" style={{ stopColor: "var(--violet)" }} stopOpacity="0.1" />
                <stop offset="1" style={{ stopColor: "var(--cyan)" }} stopOpacity="0.9" />
              </linearGradient>
            </defs>
            {ys.map((y) => (
              <g key={y}>
                <path d={`M50 50 C 42 50, 44 ${y}, 36 ${y}`} fill="none" style={{ stroke: "rgb(var(--fg-rgb) / 0.08)" }} vectorEffect="non-scaling-stroke" />
                <path
                  d={`M50 50 C 42 50, 44 ${y}, 36 ${y}`}
                  fill="none"
                  stroke="url(#tech-l)"
                  strokeWidth="1.5"
                  strokeDasharray="4 10"
                  vectorEffect="non-scaling-stroke"
                  className="animate-dash"
                />
                <path d={`M50 50 C 58 50, 56 ${y}, 64 ${y}`} fill="none" style={{ stroke: "rgb(var(--fg-rgb) / 0.08)" }} vectorEffect="non-scaling-stroke" />
                <path
                  d={`M50 50 C 58 50, 56 ${y}, 64 ${y}`}
                  fill="none"
                  stroke="url(#tech-r)"
                  strokeWidth="1.5"
                  strokeDasharray="4 10"
                  vectorEffect="non-scaling-stroke"
                  className="animate-dash [animation-direction:reverse]"
                />
              </g>
            ))}
          </svg>

          <div className="flex flex-col gap-4 lg:gap-6">
            {left.map((i) => (
              <Group key={i} i={i} />
            ))}
          </div>

          {/* Central hub */}
          <div className="relative hidden items-center justify-center lg:flex">
            <div className="relative flex aspect-square w-full items-center justify-center">
              <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-fg/10" />
              <div className="absolute inset-[14%] animate-spin-slow rounded-full border border-accent/20 [animation-direction:reverse]" />
              <div className="absolute inset-[28%] rounded-full bg-accent/20 blur-2xl" />
              <div className="relative flex flex-col items-center gap-3 soft-card rounded-3xl bg-ink-2 px-6 py-5">
                <LogoMark className="h-10 w-10" />
                <span className="eyebrow !text-[0.6rem] !tracking-[0.3em]">Ecosystem</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:gap-6">
            {right.map((i) => (
              <Group key={i} i={i} />
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-dim">
          Technologies we build with. Names are trademarks of their respective owners; no partnership or
          certification is implied.
        </p>
      </div>
    </section>
  );
}
