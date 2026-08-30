import { motion } from "framer-motion";

/**
 * Base glass surface used across skill tiles, project cards, contact card, etc.
 * `as` lets callers render it as a motion element with custom props passed through.
 */
export default function GlassCard({
  children,
  className = "",
  strong = false,
  hover = true,
  ...props
}) {
  return (
    <motion.div
      className={[
        strong ? "glass-strong" : "glass",
        "rounded-2xl",
        hover
          ? "transition-colors duration-300 hover:border-white/20"
          : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </motion.div>
  );
}
