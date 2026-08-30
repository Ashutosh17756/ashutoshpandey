import { motion } from "framer-motion";
import { fadeUp, defaultViewport } from "../../animations/scrollAnimations";

/**
 * eyebrow: short mono label above the heading (e.g. "02 / SKILLS")
 * title: can include a <br /> for manual line breaks
 * align: "left" | "center"
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={fadeUp}
      className={[
        align === "center" ? "text-center mx-auto" : "text-left",
        "max-w-2xl mb-14 md:mb-20",
        className,
      ].join(" ")}
    >
      {eyebrow && (
        <span className="font-mono text-xs tracking-[0.25em] text-accent-cyan/80 uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] text-offwhite">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-silver text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
