import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, ArrowRight, GraduationCap, Clock } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";
import GlowOrb from "../ui/GlowOrb";
import Portrait from "../ui/Portrait";
import { heroContainer, heroItem, heroLine, portraitReveal, floatingChip } from "../../animations/heroAnimations";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const CHIPS = [
  { label: "React.js", className: "-top-4 -left-6 md:-left-14" },
  { label: "PHP", className: "top-1/4 -right-6 md:-right-16" },
  { label: "MySQL", className: "bottom-16 -left-8 md:-left-20" },
  { label: "JavaScript", className: "-bottom-5 right-2 md:right-6" },
];

export default function Hero() {
  const cardRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(-py * 14);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-32 pb-20"
    >
      <GlowOrb color="blue" size={520} className="-top-40 -left-40" />
      <GlowOrb color="violet" size={480} className="top-1/3 -right-52" />

      <div className="section-container relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroContainer}
        >
          <motion.span
            variants={heroItem}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs tracking-widest text-accent-cyan"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse-glow" />
            AVAILABLE FOR OPPORTUNITIES
          </motion.span>

          <h1 className="font-display text-[15vw] leading-[0.92] font-semibold tracking-tight text-offwhite sm:text-[9vw] lg:text-[5.2vw]">
            {["I BUILD", "DIGITAL", "EXPERIENCES."].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  variants={heroLine}
                  className={`block ${
                    i === 2 ? "text-gradient" : ""
                  }`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={heroItem}
            className="mt-8 max-w-lg text-lg leading-relaxed text-silver"
          >
            I'm Ashutosh Pandey — a Web Developer focused on React.js,
            PHP and scalable web applications.
          </motion.p>

          <motion.div variants={heroItem} className="mt-6 flex flex-wrap gap-4 text-sm text-silver">
            <span className="inline-flex items-center gap-2">
              <GraduationCap size={16} className="text-accent-blue" />
              B.Tech CSE • 2026
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="text-accent-violet" />
              6 Months Full Stack Development Experience
            </span>
          </motion.div>

          <motion.div variants={heroItem} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              as="a"
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              variant="primary"
            >
              View Projects <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              variant="ghost"
            >
              Let's Connect
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-sm [perspective:1200px]"
          initial="hidden"
          animate="visible"
          variants={portraitReveal}
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
            className="glass-strong relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] p-2"
          >
            <Portrait
              src="/images/portraits/portrait-01.jpg"
              alt="Portrait of Ashutosh Pandey, Web Developer"
              frame="blue"
              className="h-full w-full rounded-[1.6rem]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-t from-graphite-950/60 via-transparent to-transparent" />
          </motion.div>

          {CHIPS.map((chip, i) => (
            <motion.div
              key={chip.label}
              variants={floatingChip(0.9 + i * 0.15)}
              className={`glass absolute rounded-full px-4 py-2 font-mono text-xs text-offwhite shadow-lg animate-float-slow ${chip.className}`}
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              {chip.label}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        data-cursor="hover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-silver sm:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
