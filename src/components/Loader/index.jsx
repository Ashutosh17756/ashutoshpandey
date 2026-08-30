import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loaderExit } from "../../animations/pageTransitions";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Brief, elegant loading sequence: monogram -> full name -> progress fill.
 * Calls onComplete once finished so the parent can mount the site.
 * Skips almost instantly if prefers-reduced-motion is set.
 */
export default function Loader({ onComplete }) {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(() => (reducedMotion ? 100 : 0));
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      const t = setTimeout(() => {
        setDone(true);
        onComplete();
      }, 150);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1300;
    let raf;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        setTimeout(onComplete, 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          variants={loaderExit}
          initial="visible"
          exit="exit"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-graphite-950"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl font-semibold text-gradient"
          >
            AP
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="mt-3 font-mono text-xs tracking-[0.4em] text-silver uppercase"
          >
            Ashutosh Pandey
          </motion.div>
          <div className="mt-8 h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-blue to-accent-violet"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
