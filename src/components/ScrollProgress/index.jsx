import { motion } from "framer-motion";
import useScrollProgress from "../../hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"
        style={{ transformOrigin: "left" }}
        animate={{ scaleX: progress }}
        transition={{ duration: 0.1, ease: "linear" }}
      />
    </div>
  );
}
