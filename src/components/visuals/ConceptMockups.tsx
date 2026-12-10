/**
 * Interface mockups for the concept projects. Built in HTML/CSS so they stay
 * sharp at any size and need no image downloads. All content is placeholder.
 */
import type { ConceptMockup } from "@/lib/site";

const B = ({ w, c = "bg-fg/10", h = "h-1.5" }: { w: string; c?: string; h?: string }) => (
  <span className={`block rounded-full ${h} ${c}`} style={{ width: w }} />
);

function Chrome({ children, tone = "from-ink-2 to-ink" }: { children: React.ReactNode; tone?: string }) {
  return (
    <div className={`flex h-full w-full flex-col overflow-hidden rounded-xl border border-fg/10 bg-gradient-to-b ${tone} shadow-2xl`}>
      <div className="flex items-center gap-1.5 border-b border-fg/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-fg/20" />
        <span className="h-2 w-2 rounded-full bg-fg/20" />
        <span className="h-2 w-2 rounded-full bg-fg/20" />
        <span className="mx-auto h-3 w-1/3 rounded bg-fg/[0.06]" />
      </div>
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function Corporate() {
  return (
    <Chrome>
      <div className="flex items-center justify-between px-5 py-3">
        <span className="font-display text-[10px] font-semibold tracking-[0.3em] text-fg/80">BRAND</span>
        <span className="flex gap-3">
          <B w="1.5rem" />
          <B w="1.5rem" />
          <B w="1.5rem" />
        </span>
      </div>
      <div className="grid grid-cols-5 gap-4 px-5 pt-4">
        <div className="col-span-3 space-y-3">
          <B w="30%" c="bg-cyan/60" h="h-1" />
          <span className="block font-display text-[clamp(14px,2.2vw,26px)] font-medium leading-tight text-fg/90">
            Building what
            <br />
            comes next.
          </span>
          <B w="80%" />
          <B w="65%" />
          <span className="mt-2 inline-block rounded-full bg-fg px-3 py-1 text-[8px] text-ink">Discover</span>
        </div>
        <div className="col-span-2">
          <div className="aspect-[4/5] rounded-lg bg-[radial-gradient(circle_at_30%_30%,var(--surface-2),var(--violet)_45%,var(--accent)_85%)]" />
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-4 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-1.5 rounded-md border border-fg/10 p-2">
            <B w="40%" c="bg-fg/25" />
            <B w="90%" />
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function Saas() {
  const pts = "0,60 12,52 24,56 36,38 48,44 60,26 72,32 84,18 100,22";
  return (
    <Chrome tone="from-ink-2 to-ink">
      <div className="flex h-full">
        <div className="w-1/5 space-y-2.5 border-r border-fg/10 p-3">
          <span className="mb-3 block h-3 w-3 rounded bg-gradient-to-br from-accent to-violet" />
          {[80, 60, 70, 50, 65, 55].map((w, i) => (
            <B key={i} w={`${w}%`} c={i === 0 ? "bg-accent/70" : "bg-fg/10"} />
          ))}
        </div>
        <div className="flex-1 space-y-3 p-4">
          <div className="flex items-center justify-between">
            <B w="25%" c="bg-fg/40" h="h-2" />
            <span className="rounded-md border border-fg/10 px-2 py-0.5 text-[7px] text-fg/50">⌘K</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["bg-accent/50", "bg-violet/50", "bg-cyan/50"].map((c, i) => (
              <div key={i} className="space-y-2 rounded-lg border border-fg/10 bg-fg/[0.03] p-2.5">
                <B w="50%" />
                <B w="70%" c={c} h="h-2.5" />
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-fg/10 bg-fg/[0.02] p-3">
            <svg viewBox="0 0 100 64" preserveAspectRatio="none" className="h-24 w-full">
              <defs>
                <linearGradient id="saas-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--accent)" }} stopOpacity="0.45" />
                  <stop offset="1" style={{ stopColor: "var(--accent)" }} stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`${pts} 100,64 0,64`} fill="url(#saas-fill)" />
              <polyline points={pts} fill="none" style={{ stroke: "var(--fg)" }} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1].map((i) => (
              <div key={i} className="space-y-1.5 rounded-lg border border-fg/10 p-2.5">
                <B w="60%" c="bg-fg/20" />
                <B w="85%" />
                <B w="40%" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function Commerce() {
  return (
    <Chrome tone="from-ink-2 to-ink">
      <div className="grid h-full grid-cols-2 gap-4 p-5">
        <div className="relative overflow-hidden rounded-lg bg-[radial-gradient(circle_at_50%_40%,var(--surface-2),var(--surface-2)_70%)]">
          <div className="absolute left-1/2 top-1/2 h-1/2 w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-[40%] bg-gradient-to-b from-cyan to-violet shadow-[0_30px_40px_-10px_rgb(var(--violet-rgb)/0.6)]" />
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`h-1 rounded-full ${i === 0 ? "w-4 bg-fg" : "w-1 bg-fg/30"}`} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-2">
          <B w="35%" c="bg-violet/60" h="h-1" />
          <span className="font-display text-[clamp(12px,1.8vw,20px)] font-medium leading-tight text-fg/90">
            Product name
          </span>
          <B w="25%" c="bg-fg/40" h="h-2" />
          <B w="90%" />
          <B w="70%" />
          <div className="mt-1 flex gap-1.5">
            {["bg-cyan", "bg-cyan", "bg-fg/80"].map((c, i) => (
              <span key={i} className={`h-4 w-4 rounded-full ${c} ${i === 0 ? "ring-2 ring-fg/60 ring-offset-2 ring-offset-ink-2" : ""}`} />
            ))}
          </div>
          <span className="mt-auto rounded-full bg-fg py-2 text-center text-[8px] font-medium text-ink">Add to bag</span>
        </div>
      </div>
    </Chrome>
  );
}

function Mobile() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-4">
      {[0, 1].map((p) => (
        <div
          key={p}
          className={`relative aspect-[9/19] h-[92%] rounded-[1.6rem] border border-fg/20 bg-[#1c1c1e] p-1 shadow-2xl ${p ? "translate-y-6 opacity-80" : ""}`}
        >
          <div className="h-full overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-ink-2 to-ink p-3 pt-6">
            {p === 0 ? (
              <>
                <B w="40%" c="bg-fg/40" h="h-2" />
                <div className="mx-auto my-5 aspect-square w-3/4 rounded-full border-[6px] border-fg/10 p-1">
                  <div className="h-full w-full rounded-full border-[6px] border-cyan/80 border-l-transparent border-b-transparent" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="space-y-1 rounded-lg bg-fg/[0.05] p-2">
                      <B w="50%" />
                      <B w="70%" c="bg-fg/25" />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <B w="50%" c="bg-fg/40" h="h-2" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-2 rounded-lg bg-fg/[0.05] p-2">
                    <span className={`h-5 w-5 rounded-md ${i % 2 ? "bg-violet/50" : "bg-accent/50"}`} />
                    <span className="flex-1 space-y-1">
                      <B w="70%" />
                      <B w="40%" />
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Ai() {
  return (
    <Chrome tone="from-ink-2 to-ink">
      <div className="flex h-full">
        <div className="hidden w-1/4 space-y-2 border-r border-fg/10 p-3 sm:block">
          <span className="mb-2 block rounded-md border border-fg/10 px-2 py-1 text-[7px] text-fg/50">+ New</span>
          {[70, 55, 80, 45].map((w, i) => (
            <B key={i} w={`${w}%`} />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="ml-auto max-w-[70%] rounded-xl rounded-br-sm bg-accent/30 px-3 py-2">
            <B w="9rem" c="bg-fg/60" />
          </div>
          <div className="flex max-w-[85%] gap-2">
            <span className="mt-0.5 h-5 w-5 shrink-0 rounded-md bg-gradient-to-br from-cyan to-violet" />
            <div className="space-y-1.5 rounded-xl rounded-tl-sm border border-fg/10 bg-fg/[0.03] px-3 py-2.5">
              <B w="12rem" c="bg-fg/30" />
              <B w="10rem" c="bg-fg/20" />
              <B w="7rem" c="bg-fg/20" />
              <div className="flex gap-1.5 pt-1">
                {["Source 1", "Source 2"].map((s) => (
                  <span key={s} className="rounded border border-cyan/30 px-1.5 py-0.5 text-[7px] text-cyan/80">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex max-w-[85%] gap-2">
            <span className="mt-0.5 h-5 w-5 shrink-0 rounded-md bg-fg/10" />
            <div className="flex items-center gap-2 rounded-xl border border-violet/30 bg-violet/10 px-3 py-2 text-[8px] text-fg/70">
              Draft ready — awaiting approval
              <span className="rounded bg-fg px-1.5 py-0.5 text-ink">Review</span>
            </div>
          </div>
          <div className="mt-auto flex items-center gap-2 rounded-xl border border-fg/10 bg-fg/[0.03] px-3 py-2">
            <B w="50%" />
            <span className="ml-auto h-4 w-4 rounded-md bg-fg" />
          </div>
        </div>
      </div>
    </Chrome>
  );
}

export function ConceptMockupFor({ kind }: { kind: ConceptMockup }) {
  switch (kind) {
    case "corporate":
      return <Corporate />;
    case "saas":
      return <Saas />;
    case "commerce":
      return <Commerce />;
    case "mobile":
      return <Mobile />;
    case "ai":
      return <Ai />;
  }
}
