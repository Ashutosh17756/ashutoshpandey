import { motion } from "framer-motion";
import { defaultViewport } from "../../animations/scrollAnimations";

/**
 * Splits text into words and reveals them with a staggered rise + fade,
 * triggered on scroll into view. Used for editorial headings (About section).
 */
export default function AnimatedText({
  text,
  className = "",
  as: Tag = "p",
  stagger = 0.04,
  once = true,
}) {
  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger },
    },
  };

  const word = {
    hidden: { opacity: 0, y: "60%" },
    visible: {
      opacity: 1,
      y: "0%",
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const MotionTag = motion[Tag] ?? motion.p;

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: defaultViewport.margin }}
      variants={container}
      className={className}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-top mr-[0.28em]">
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
