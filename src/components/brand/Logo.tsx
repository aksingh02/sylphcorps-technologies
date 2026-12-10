import { useId } from "react";

/**
 * SylphCorps mark: a geometric "S" drawn from two offset semicircular
 * strokes — a continuous line in motion — with a leading node.
 */
export function LogoMark({ className = "h-7 w-7", title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={`g${id}`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--bg)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--bg)" }} />
          <stop offset="1" style={{ stopColor: "var(--cyan)" }} />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" style={{ fill: "var(--fg)" }} />
      <path
        d="M22.5 8.5H13a4.25 4.25 0 0 0 0 8.5h6a4.25 4.25 0 0 1 0 8.5H9.5"
        fill="none"
        stroke={`url(#g${id})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="8.5" r="1.9" style={{ fill: "var(--bg)" }} />
    </svg>
  );
}

export function Wordmark({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-8 w-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] font-semibold tracking-[0.18em] text-fg">
          SYLPHCORPS
        </span>
        {!compact && (
          <span className="mt-1 text-[0.55rem] font-medium tracking-[0.42em] text-muted">TECHNOLOGIES</span>
        )}
      </span>
    </span>
  );
}
