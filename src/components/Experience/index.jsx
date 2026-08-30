import { useRef } from "react";
import { motion } from "framer-motion";
import { GitCommitHorizontal, ArrowLeft, ArrowRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Portrait from "../ui/Portrait";
import { experience, experienceHighlights } from "../../data/experience";
import { fadeUp, defaultViewport } from "../../animations/scrollAnimations";

export default function Experience() {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 380,
      behavior: "smooth",
    });
  };

  return (
    <section id="experience" className="relative py-28 md:py-40">
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Where I've worked"
            title={"6 months of shipping — one commit at a time."}
            className="mb-0"
          />
          <div className="mb-14 hidden gap-3 md:flex">
            <button
              onClick={() => scrollByCard(-1)}
              data-cursor="hover"
              aria-label="Scroll experience left"
              className="focus-ring glass rounded-full p-3 text-offwhite transition-colors hover:border-white/25"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              data-cursor="hover"
              aria-label="Scroll experience right"
              className="focus-ring glass rounded-full p-3 text-offwhite transition-colors hover:border-white/25"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_2.2fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeUp}
            className="hidden lg:block"
          >
            <div className="glass-strong overflow-hidden rounded-[1.75rem] p-2">
              <Portrait
                src="/images/portraits/portrait-04.jpg"
                alt="Ashutosh Pandey working at his desk with code on screen"
                frame="cyan"
                className="aspect-[3/4] w-full rounded-[1.4rem]"
              />
            </div>
          </motion.div>

          <div>
            <div
              ref={trackRef}
              className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6"
              style={{ scrollbarWidth: "none" }}
            >
              {experience.map((role, i) => (
                <motion.div
                  key={role.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={defaultViewport}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08 }}
                  className="w-[85%] shrink-0 snap-start sm:w-[380px]"
                >
                  <GlassCard className="h-full p-7">
                    <div className="mb-4 flex items-center gap-2 font-mono text-xs text-accent-cyan/80">
                      <GitCommitHorizontal size={14} />
                      {role.commit}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-offwhite">
                      {role.company}
                    </h3>
                    <p className="mt-1 text-sm text-silver">{role.role}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {role.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-offwhite/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-silver">
                      {role.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {role.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-2 text-sm leading-relaxed text-offwhite/80"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              variants={fadeUp}
              className="mt-4 flex flex-wrap gap-x-6 gap-y-2"
            >
              {experienceHighlights.map((item) => (
                <span key={item} className="font-mono text-xs text-silver/80">
                  · {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
