import { useState } from "react";

/**
 * Renders a photo from /public/images/portraits/<src> when present.
 * Falls back to a generated glass monogram so the layout never breaks
 * while real photography is being dropped in.
 *
 * See /public/images/portraits/README.md for the expected filenames.
 */
export default function Portrait({
  src,
  alt,
  frame = "blue", // "blue" | "violet" | "cyan"
  className = "",
}) {
  const [failed, setFailed] = useState(false);

  const frameColors = {
    blue: "from-accent-blue/25 via-transparent to-accent-violet/20",
    violet: "from-accent-violet/25 via-transparent to-accent-cyan/15",
    cyan: "from-accent-cyan/20 via-transparent to-accent-blue/20",
  };

  if (failed || !src) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-graphite-800 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${frameColors[frame]}`}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <span className="relative font-display text-6xl md:text-7xl font-semibold text-offwhite/90 tracking-tight">
          AP
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
