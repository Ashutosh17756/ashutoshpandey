import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Database, Wrench, Sparkles } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import { skillCategories } from "../../data/skills";
import { fadeUp, staggerContainer, defaultViewport } from "../../animations/scrollAnimations";

const ICONS = { Code2, Layers, Database, Wrench, Sparkles };

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="section-container">
        <SectionHeading
          eyebrow="What I work with"
          title="A stack built for shipping real products."
          description="From backend logic to interface polish — the tools I reach for every day."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={staggerContainer(0.08)}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => {
            const Icon = ICONS[category.icon] ?? Sparkles;
            return (
              <motion.div key={category.id} variants={fadeUp}>
                <GlassCard className="h-full p-6 md:p-7">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-accent-blue">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-offwhite">
                      {category.label}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const key = `${category.id}-${skill.name}`;
                      const isActive = activeSkill === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          data-cursor="hover"
                          onMouseEnter={() => setActiveSkill(key)}
                          onMouseLeave={() => setActiveSkill(null)}
                          onFocus={() => setActiveSkill(key)}
                          onBlur={() => setActiveSkill(null)}
                          className="focus-ring relative overflow-hidden rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-xs text-offwhite/85 transition-colors duration-300 hover:border-accent-blue/50 hover:text-offwhite"
                        >
                          <span
                            className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-accent-blue/25 to-accent-violet/25 transition-transform duration-500"
                            style={{
                              transform: isActive ? "scaleX(1)" : "scaleX(0)",
                            }}
                            aria-hidden="true"
                          />
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
