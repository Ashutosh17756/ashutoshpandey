import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import useMediaQuery, { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Subtle custom cursor for pointer-capable desktop viewports.
 * Expands into a glass label ("VIEW" / "OPEN") over elements tagged
 * with data-cursor="view" | "open" | "hover".
 */
export default function CustomCursor() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const hasFinePointer = useMediaQuery("(pointer: fine)");
  const reducedMotion = usePrefersReducedMotion();
  const [label, setLabel] = useState(null);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const active = isDesktop && hasFinePointer && !reducedMotion;

  useEffect(() => {
    if (!active) {
      document.documentElement.classList.remove("custom-cursor-active");
      return;
    }
    document.documentElement.classList.add("custom-cursor-active");

    const handleMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      const target = e.target.closest("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") : null);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.documentElement.classList.remove("custom-cursor-active");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  if (!active) return null;

  const isExpanded = label === "view" || label === "open" || label === "hover";
  const text = label === "view" ? "VIEW" : label === "open" ? "OPEN" : "";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] flex items-center justify-center rounded-full mix-blend-difference"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: isExpanded ? 64 : 14,
        height: isExpanded ? 64 : 14,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
        {text && (
          <span className="font-mono text-[9px] font-medium tracking-widest text-graphite-950">
            {text}
          </span>
        )}
      </div>
    </motion.div>
  );
}
