import { motion } from "framer-motion";
import { Search, ClipboardList, PenTool, Code2, TestTube2, Rocket } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Portrait from "../ui/Portrait";
import { fadeUp, staggerContainer, defaultViewport } from "../../animations/scrollAnimations";

const STAGES = [
  { n: "01", label: "Discover", icon: Search, desc: "Understand the problem, the users, and what success looks like." },
  { n: "02", label: "Plan", icon: ClipboardList, desc: "Break the work into a realistic sequence of milestones." },
  { n: "03", label: "Design", icon: PenTool, desc: "Wireframe the flow, then design the interface in detail." },
  { n: "04", label: "Develop", icon: Code2, desc: "Build with clean, reusable, well-structured code." },
  { n: "05", label: "Test", icon: TestTube2, desc: "Verify against real devices, edge cases, and users." },
  { n: "06", label: "Deploy", icon: Rocket, desc: "Ship to production and monitor it once it's live." },
];

export default function Process() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="section-container">
        <SectionHeading
          eyebrow="How I work"
          title="A process that actually ships."
          description="This is a real sequence — each stage sets up the next, from a fuzzy problem to something live in production."
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.7fr_2.3fr] lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeUp}
            className="hidden lg:block"
          >
            <div className="glass-strong overflow-hidden rounded-[1.75rem] p-2">
              <Portrait
                src="/images/portraits/portrait-05.jpg"
                alt="Abstract portrait of Ashutosh Pandey surrounded by interface elements"
                frame="violet"
                className="aspect-[3/4] w-full rounded-[1.4rem]"
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={staggerContainer(0.1)}
            className="relative"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STAGES.map((stage, i) => (
                <motion.div key={stage.n} variants={fadeUp} className="relative">
                  <div className="glass h-full rounded-2xl p-6 transition-colors duration-300 hover:border-white/20">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-silver/60">{stage.n}</span>
                      <stage.icon size={18} className="text-accent-blue" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-offwhite">
                      {stage.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-silver">
                      {stage.desc}
                    </p>
                  </div>
                  {i < STAGES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-gradient-to-r from-white/20 to-transparent lg:block"
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
