import { useState } from "react";

/**
 * Renders a project screenshot from /public/images/projects/<file>.
 * Falls back to a generic stylized mockup so the layout never breaks
 * while a real screenshot is still being added.
 */
export default function ProjectShot({ src, alt, accent = "blue", className = "" }) {
  const [failed, setFailed] = useState(false);

  const accentClasses = {
    blue: "bg-accent-blue/25 border-accent-blue/30",
    violet: "bg-accent-violet/25 border-accent-violet/30",
  };

  if (failed || !src) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-graphite-900 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative grid w-full max-w-2xl grid-cols-3 gap-4 p-8">
          <div className="col-span-1 space-y-3">
            <div className="h-3 w-3/4 rounded-full bg-white/10" />
            <div className="h-24 rounded-xl border border-white/10 bg-white/[0.04]" />
            <div className="h-24 rounded-xl border border-white/10 bg-white/[0.04]" />
          </div>
          <div className="col-span-2 space-y-3">
            <div className="flex gap-2">
              <div className={`h-8 w-24 rounded-lg border ${accentClasses[accent]}`} />
              <div className="h-8 w-24 rounded-lg border border-white/10 bg-white/[0.04]" />
            </div>
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3"
              >
                <div className="h-6 w-6 shrink-0 rounded-full bg-white/10" />
                <div className="h-2 flex-1 rounded-full bg-white/10" />
                <div className="h-2 w-12 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  );
}
