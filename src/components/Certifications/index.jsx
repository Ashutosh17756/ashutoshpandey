import { motion } from "framer-motion";
import { BrainCircuit, Presentation, Rocket, Award } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Portrait from "../ui/Portrait";
import { certifications } from "../../data/certifications";
import { fadeUp, staggerContainer, defaultViewport } from "../../animations/scrollAnimations";

const ICONS = { BrainCircuit, Presentation, Rocket };

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 md:py-40">
      <div className="section-container grid grid-cols-1 gap-14 lg:grid-cols-[0.7fr_2fr] lg:items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeUp}
          className="hidden lg:block"
        >
          <div className="glass-strong overflow-hidden rounded-[1.75rem] p-2">
            <Portrait
              src="/images/portraits/portrait-03.jpg"
              alt="Cinematic side-profile portrait of Ashutosh Pandey"
              frame="cyan"
              className="aspect-[3/4] w-full rounded-[1.4rem]"
            />
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="Recognition"
            title="Certifications"
            className="mb-10"
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={staggerContainer(0.1)}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {certifications.map((cert, i) => {
              const Icon = ICONS[cert.icon] ?? Award;
              return (
                <motion.div
                  key={cert.id}
                  variants={fadeUp}
                  className="animate-float-slow"
                  style={{ animationDelay: `${i * 0.4}s` }}
                >
                  <GlassCard className="h-full p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-accent-violet">
                      <Icon size={18} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold leading-snug text-offwhite">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-silver">{cert.issuer}</p>
                    {cert.date && (
                      <p className="mt-1 font-mono text-xs text-accent-cyan/70">{cert.date}</p>
                    )}
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
