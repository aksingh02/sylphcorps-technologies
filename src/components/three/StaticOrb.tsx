/**
 * Pure-CSS stand-in for the 3D scenes: used before WebGL loads, on devices
 * without WebGL, and for secondary scenes on low-power devices.
 */
export default function StaticOrb({
  className = "",
  rings = 3,
  intensity = 1,
}: {
  className?: string;
  rings?: number;
  intensity?: number;
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 flex items-center justify-center ${className}`}>
      <div className="relative aspect-square w-[min(70vw,520px)]">
        <div
          className="absolute inset-[18%] rounded-full blur-2xl"
          style={{
            opacity: 0.55 * intensity,
            background: "radial-gradient(circle at 40% 35%, var(--cyan) 0%, var(--violet) 35%, transparent 72%)",
          }}
        />
        <div
          className="absolute inset-[30%] rounded-full border border-line-strong"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, var(--bg), var(--surface-2) 45%, var(--violet) 110%)",
            boxShadow: "inset 0 0 40px rgb(var(--fg-rgb) / 0.12), 0 30px 80px var(--shadow)",
          }}
        />
        {Array.from({ length: rings }, (_, i) => (
          <div
            key={i}
            className="absolute inset-0 animate-spin-slow rounded-full border"
            style={{
              inset: `${8 + i * 8}%`,
              borderColor: i % 2 ? "rgb(var(--fg-rgb) / 0.18)" : "rgb(var(--fg-rgb) / 0.3)",
              transform: `rotateX(${62 + i * 9}deg) rotateZ(${i * 40}deg)`,
              animationDuration: `${28 + i * 8}s`,
              animationDirection: i % 2 ? "reverse" : "normal",
            }}
          />
        ))}
      </div>
    </div>
  );
}
