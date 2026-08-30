import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { education } from "../../data/certifications";
import { fadeUp, defaultViewport } from "../../animations/scrollAnimations";

export default function Education() {
  return (
    <section id="education" className="relative py-28 md:py-40">
      <div className="section-container">
        <SectionHeading eyebrow="Academic path" title="Education" />

        <div className="relative border-l border-white/10 pl-8 md:pl-12">
          {education.map((item, i) => (
            <motion.div
              key={item.id}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              className="relative pb-14 last:pb-0"
            >
              <span className="absolute -left-[2.55rem] top-1 flex h-8 w-8 items-center justify-center rounded-full glass-strong text-accent-blue md:-left-[3.55rem]">
                <GraduationCap size={15} />
              </span>
              <span className="font-mono text-xs tracking-widest text-accent-cyan/80">
                {item.period}
              </span>
              <h3 className="mt-2 font-display text-xl md:text-2xl font-semibold text-offwhite">
                {item.degree}
              </h3>
              <p className="mt-1 text-silver">{item.institution}</p>
              <p className="text-sm text-silver/70">{item.board}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
