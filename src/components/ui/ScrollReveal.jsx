import { motion } from "framer-motion";
import { fadeUp, defaultViewport } from "../../animations/scrollAnimations";

/**
 * Generic wrapper: reveals children with the shared fadeUp variant once
 * they enter the viewport. Accepts a custom `variants` / `delay` override.
 */
export default function ScrollReveal({
  children,
  variants = fadeUp,
  delay = 0,
  className = "",
  as: Tag = "div",
  viewport = defaultViewport,
}) {
  const MotionTag = motion[Tag] ?? motion.div;
  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
