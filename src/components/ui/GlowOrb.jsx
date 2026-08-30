/**
 * Soft ambient gradient orb used as background atmosphere.
 * Purely decorative — aria-hidden, no interaction.
 */
export default function GlowOrb({
  color = "blue",
  size = 480,
  className = "",
  animate = true,
}) {
  const colorMap = {
    blue: "rgba(76,126,255,0.35)",
    violet: "rgba(139,107,242,0.32)",
    cyan: "rgba(79,209,232,0.22)",
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-[110px] ${
        animate ? "animate-pulse-glow" : ""
      } ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${colorMap[color]} 0%, transparent 70%)`,
      }}
    />
  );
}
