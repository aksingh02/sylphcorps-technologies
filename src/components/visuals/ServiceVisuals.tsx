/**
 * Illustrative interface visuals for the service cards. Pure HTML/CSS/SVG
 * (no WebGL) so four of them on screen stay light on every device.
 * They are abstract UI sketches — no invented data or metrics.
 */
import type { ServiceVisual } from "@/lib/site";

const panel =
  "rounded-xl border border-fg/10 bg-[linear-gradient(180deg,rgb(var(--bg-rgb)/0.95),rgb(var(--bg-rgb)/0.95))] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]";

function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-1.5 rounded-full bg-fg/10 ${className}`} style={{ width: w }} />;
}

export function BrowserVisual() {
  return (
    <div className="relative h-full w-full [transform-style:preserve-3d]">
      <div
        className={`${panel} absolute left-1/2 top-1/2 w-[82%] -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-transform duration-700 ease-[var(--ease-out-expo)] [transform:translateZ(20px)_rotateX(8deg)] group-hover:[transform:translateZ(50px)_rotateX(0deg)]`}
      >
        <div className="flex items-center gap-1.5 border-b border-fg/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-fg/25" />
          <span className="h-2 w-2 rounded-full bg-fg/25" />
          <span className="h-2 w-2 rounded-full bg-fg/25" />
          <span className="ml-3 h-3.5 flex-1 rounded-md bg-fg/[0.06]" />
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="h-2 w-10 rounded-full bg-fg/30" />
            <span className="flex gap-2">
              <Bar w="1.2rem" />
              <Bar w="1.2rem" />
              <Bar w="1.2rem" />
            </span>
          </div>
          <div className="relative h-16 overflow-hidden rounded-lg bg-gradient-to-br from-accent/40 via-violet/30 to-cyan/20">
            <span className="absolute inset-y-0 -left-1/2 w-1/2 animate-[marquee_3.5s_linear_infinite] bg-gradient-to-r from-transparent via-fg/20 to-transparent" />
            <span className="absolute bottom-3 left-3 h-2 w-20 rounded-full bg-fg/70" />
            <span className="absolute bottom-7 left-3 h-1.5 w-12 rounded-full bg-fg/40" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-1.5 rounded-md bg-fg/[0.04] p-2">
                <span
                  className="block h-6 animate-pulse-soft rounded bg-fg/[0.08]"
                  style={{ animationDelay: `${i * 0.4}s` }}
                />
                <Bar w="80%" />
                <Bar w="55%" />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Floating UI chips */}
      <div className="absolute right-[6%] top-[14%] rounded-lg border border-fg/10 bg-ink-2/90 px-2.5 py-1.5 text-[10px] text-cyan shadow-xl transition-transform duration-700 [transform:translateZ(60px)] group-hover:[transform:translateZ(90px)_translateY(-6px)]">
        ● SEO-ready
      </div>
      <div className="absolute bottom-[12%] left-[5%] rounded-lg border border-fg/10 bg-ink-2/90 px-2.5 py-1.5 text-[10px] text-muted shadow-xl transition-transform duration-700 [transform:translateZ(40px)] group-hover:[transform:translateZ(80px)_translateY(6px)]">
        {"</>"} Headless CMS
      </div>
    </div>
  );
}

export function DashboardVisual() {
  const bars = [40, 65, 50, 80, 58, 92, 70, 84];
  return (
    <div className="relative h-full w-full [transform-style:preserve-3d]">
      <div
        className={`${panel} absolute left-[8%] top-[16%] flex h-[70%] w-[78%] overflow-hidden transition-transform duration-700 ease-[var(--ease-out-expo)] [transform:translateZ(10px)] group-hover:[transform:translateZ(30px)]`}
      >
        <div className="w-[22%] space-y-2 border-r border-fg/10 p-3">
          <span className="mb-3 block h-2.5 w-2.5 rounded bg-gradient-to-br from-accent to-violet" />
          {[70, 55, 80, 60, 50].map((w, i) => (
            <Bar key={i} w={`${w}%`} className={i === 1 ? "!bg-accent/60" : ""} />
          ))}
        </div>
        <div className="flex-1 p-3">
          <div className="mb-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md bg-fg/[0.04] p-2">
                <Bar w="50%" />
                <span className="mt-1.5 block h-2.5 w-3/4 rounded bg-fg/20" />
              </div>
            ))}
          </div>
          <div className="flex h-[52%] items-end gap-1.5 rounded-md bg-fg/[0.03] p-2">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 origin-bottom rounded-sm bg-gradient-to-t from-accent/40 to-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-110"
                style={{ height: `${h}%`, transitionDelay: `${i * 40}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Layered floating widgets */}
      <div
        className={`${panel} absolute right-[5%] top-[8%] w-[34%] p-3 transition-transform duration-700 ease-[var(--ease-out-expo)] [transform:translateZ(50px)] group-hover:[transform:translateZ(90px)_translate(6px,-6px)]`}
      >
        <svg viewBox="0 0 100 40" className="h-10 w-full">
          <path
            d="M0 32 C 15 30, 20 12, 35 18 S 55 34, 68 20 S 88 6, 100 10"
            fill="none"
            style={{ stroke: "var(--fg)" }}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="200"
            className="animate-dash"
          />
        </svg>
        <Bar w="60%" className="mt-2" />
      </div>
      <div
        className={`${panel} absolute bottom-[8%] right-[10%] flex w-[40%] items-center gap-2 p-2.5 transition-transform duration-700 ease-[var(--ease-out-expo)] [transform:translateZ(70px)] group-hover:[transform:translateZ(110px)_translate(4px,6px)]`}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-fg/50" />
          <span className="relative h-2 w-2 rounded-full bg-fg" />
        </span>
        <span className="text-[10px] text-muted">Real-time sync</span>
      </div>
    </div>
  );
}

export function PhoneVisual() {
  return (
    <div className="relative h-full w-full [transform-style:preserve-3d]">
      <div className="absolute left-1/2 top-1/2 h-[88%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-[var(--ease-out-expo)] [transform:rotateY(-14deg)_rotateX(6deg)_translateZ(20px)] group-hover:[transform:rotateY(-4deg)_rotateX(0deg)_translateZ(60px)]">
        <div className="relative aspect-[9/19] h-full rounded-[1.6rem] border border-fg/20 bg-[#1c1c1e] p-[5px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgb(var(--fg-rgb)/0.05)]">
          <div className="relative h-full overflow-hidden rounded-[1.3rem] bg-gradient-to-b from-ink-2 to-ink">
            <span className="absolute left-1/2 top-1.5 h-3 w-12 -translate-x-1/2 rounded-full bg-black" />
            <div className="space-y-2.5 px-3 pt-7">
              <div className="flex items-center justify-between">
                <span className="h-2 w-12 rounded-full bg-fg/40" />
                <span className="h-5 w-5 rounded-full bg-gradient-to-br from-cyan to-accent" />
              </div>
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-violet/60 to-accent/40 p-2.5">
                <span className="block h-1.5 w-10 rounded-full bg-fg/60" />
                <span className="mt-2 block h-3 w-16 rounded bg-fg/90" />
                <svg viewBox="0 0 36 36" className="absolute -right-1 -top-1 h-12 w-12 -rotate-90">
                  <circle cx="18" cy="18" r="13" fill="none" style={{ stroke: "rgb(var(--fg-rgb) / 0.2)" }} strokeWidth="3" />
                  <circle
                    cx="18"
                    cy="18"
                    r="13"
                    fill="none"
                    style={{ stroke: "var(--fg)" }}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="82"
                    strokeDashoffset="30"
                    className="transition-[stroke-dashoffset] duration-1000 ease-[var(--ease-out-expo)] group-hover:[stroke-dashoffset:10]"
                  />
                </svg>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2 rounded-lg bg-fg/[0.05] p-2">
                  <span className="h-5 w-5 shrink-0 rounded-md bg-fg/10" />
                  <span className="flex-1 space-y-1">
                    <Bar w="70%" />
                    <Bar w="45%" />
                  </span>
                </div>
              ))}
            </div>
            <div className="absolute inset-x-2 bottom-2 flex justify-around rounded-xl bg-fg/[0.06] py-2 backdrop-blur">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-cyan" : "bg-fg/30"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[10%] top-[22%] rounded-lg border border-fg/10 bg-ink-2/90 px-2.5 py-1.5 text-[10px] text-muted shadow-xl transition-transform duration-700 [transform:translateZ(70px)] group-hover:[transform:translateZ(100px)_translateX(-6px)]">
        iOS · Android
      </div>
      <div className="absolute bottom-[18%] right-[10%] rounded-lg border border-fg/10 bg-ink-2/90 px-2.5 py-1.5 text-[10px] text-cyan shadow-xl transition-transform duration-700 [transform:translateZ(50px)] group-hover:[transform:translateZ(90px)_translateX(6px)]">
        ⟳ Offline-ready
      </div>
    </div>
  );
}

export function NetworkVisual() {
  const nodes = [
    [50, 50, 7],
    [18, 24, 4],
    [82, 22, 4.5],
    [86, 70, 4],
    [20, 76, 4.5],
    [50, 12, 3],
    [50, 90, 3],
    [8, 50, 3],
    [93, 46, 3],
  ] as const;
  const links = [
    [0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 6], [1, 7], [4, 7], [2, 8], [3, 8], [1, 2], [3, 4],
  ];
  return (
    <div className="relative h-full w-full">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 m-auto h-[90%] w-[90%] transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:rotate-[8deg] group-hover:scale-105"
      >
        <defs>
          <radialGradient id="nv-core">
            <stop offset="0" style={{ stopColor: "var(--fg)" }} />
            <stop offset="0.4" style={{ stopColor: "var(--cyan)" }} />
            <stop offset="1" style={{ stopColor: "var(--accent)" }} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nv-line" x1="0" x2="1">
            <stop offset="0" style={{ stopColor: "var(--accent)" }} />
            <stop offset="1" style={{ stopColor: "var(--violet)" }} />
          </linearGradient>
        </defs>
        {links.map(([a, b], i) => (
          <g key={i}>
            <line
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              style={{ stroke: "rgb(var(--fg-rgb) / 0.1)" }}
              strokeWidth="0.4"
            />
            <line
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              stroke="url(#nv-line)"
              strokeWidth="0.6"
              strokeDasharray="3 12"
              className="animate-dash"
              style={{ animationDuration: `${4 + (i % 4)}s` }}
            />
          </g>
        ))}
        <circle cx="50" cy="50" r="16" fill="url(#nv-core)" opacity="0.35" className="animate-pulse-soft" />
        {nodes.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} style={{ fill: "var(--surface)", stroke: i === 0 ? "var(--fg)" : "rgb(var(--fg-rgb) / 0.3)" }} strokeWidth="0.5" />
            <circle cx={x} cy={y} r={r * 0.35} fill={i === 0 ? "#63D8E8" : i % 2 ? "#9275FF" : "#718CFF"} />
          </g>
        ))}
        <text x="50" y="51.6" textAnchor="middle" fontSize="3.4" style={{ fill: "var(--fg)", fontFamily: "var(--font-display)" }}>
          AI
        </text>
      </svg>
    </div>
  );
}

export function ServiceVisualFor({ kind }: { kind: ServiceVisual }) {
  switch (kind) {
    case "browser":
      return <BrowserVisual />;
    case "dashboard":
      return <DashboardVisual />;
    case "phone":
      return <PhoneVisual />;
    case "network":
      return <NetworkVisual />;
  }
}
