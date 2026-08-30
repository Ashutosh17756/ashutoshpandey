import { motion } from "framer-motion";
import { Check } from "lucide-react";
import AnimatedText from "../ui/AnimatedText";
import ScrollReveal from "../ui/ScrollReveal";
import Portrait from "../ui/Portrait";
import { fadeUp, staggerContainer, defaultViewport } from "../../animations/scrollAnimations";

const HIGHLIGHTS = [
  "React.js",
  "PHP",
  "CodeIgniter",
  "MySQL",
  "JavaScript",
  "REST APIs",
  "Responsive UI",
  "Debugging",
  "Production Deployment",
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="section-container grid grid-cols-1 gap-16 lg:grid-cols-[1fr_0.7fr] lg:items-center">
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-accent-cyan/80 uppercase">
            About
          </span>

          <AnimatedText
            as="h2"
            text="I turn ideas into products."
            className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] text-offwhite"
          />

          <ScrollReveal variants={fadeUp} delay={0.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-silver">
              Ashutosh Pandey is a B.Tech Computer Science &amp; Engineering
              graduate with six months of hands-on internship experience in
              full-stack development — working on production platforms like
              CookDoCook, MyAdsWorld, and Mysivi, and independently building
              a full e-commerce shopping application and an employee
              management system.
            </p>
          </ScrollReveal>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={staggerContainer(0.06, 0.3)}
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3"
          >
            {HIGHLIGHTS.map((item) => (
              <motion.li
                key={item}
                variants={fadeUp}
                className="flex items-center gap-2 text-sm text-offwhite/90"
              >
                <Check size={14} className="shrink-0 text-accent-blue" />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <ScrollReveal variants={fadeUp} className="relative mx-auto w-full max-w-xs">
          <div className="glass-strong overflow-hidden rounded-[2rem] p-2">
            <Portrait
              src="/images/portraits/portrait-02.jpg"
              alt="Ashutosh Pandey in a technology-inspired environment"
              frame="violet"
              className="aspect-[4/5] w-full rounded-[1.6rem]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -right-6 -z-10 h-32 w-32 rounded-full bg-accent-violet/25 blur-3xl"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
