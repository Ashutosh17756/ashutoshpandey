import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Button that subtly follows the cursor within its bounds ("magnetic" feel).
 * variant: "primary" (solid gradient) | "ghost" (outlined glass)
 */
export default function MagneticButton({
  children,
  variant = "primary",
  className = "",
  as: Component = "button",
  strength = 0.35,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const base =
    "focus-ring relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 font-body";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent-blue to-accent-violet text-white shadow-[0_0_30px_-8px_rgba(76,126,255,0.6)] hover:shadow-[0_0_40px_-6px_rgba(139,107,242,0.75)]",
    ghost:
      "glass text-offwhite hover:bg-white/[0.06] hover:border-white/25",
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className="inline-block"
      data-cursor="hover"
    >
      <Component className={[base, variants[variant], className].join(" ")} {...props}>
        {children}
      </Component>
    </motion.div>
  );
}
