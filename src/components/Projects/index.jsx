import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Circle } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import ProjectShot from "../ui/ProjectShot";
import CaseStudy from "./CaseStudy";
import { projects } from "../../data/projects";
import { fadeUp, scaleIn, staggerContainer, defaultViewport } from "../../animations/scrollAnimations";

export default function Projects() {
  const [openProject, setOpenProject] = useState(null);
  const [hovered, setHovered] = useState(null);

  const [heroProject, ...otherProjects] = projects;

  return (
    <section id="projects" className="relative py-28 md:py-40">
      <div className="section-container">
        <SectionHeading
          eyebrow="Featured work"
          title="Projects, built end to end."
          description="A closer look at what I've shipped — from data model to interface."
        />

        {/* Hero project */}
        <motion.button
          type="button"
          onClick={() => setOpenProject(heroProject)}
          onMouseEnter={() => setHovered(heroProject.id)}
          onMouseLeave={() => setHovered(null)}
          data-cursor="view"
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={scaleIn}
          className="focus-ring group relative block w-full overflow-hidden rounded-[2rem] text-left"
        >
          <div className="glass-strong relative overflow-hidden rounded-[2rem] p-3 md:p-5">
            <div className="flex items-center gap-1.5 rounded-t-xl bg-graphite-800 px-4 py-3">
              <Circle size={9} className="fill-red-400/70 text-red-400/70" />
              <Circle size={9} className="fill-yellow-400/70 text-yellow-400/70" />
              <Circle size={9} className="fill-green-400/70 text-green-400/70" />
              <div className="ml-4 flex-1 rounded-full bg-white/5 px-3 py-1 font-mono text-[10px] text-silver/70">
                {heroProject.id}.app
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-graphite-900 sm:aspect-[16/9]">
              <motion.div
                animate={{ scale: hovered === heroProject.id ? 1.03 : 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                <ProjectShot
                  src={heroProject.image}
                  alt={`${heroProject.title} screenshot`}
                  accent="blue"
                  className="h-full w-full"
                />
              </motion.div>
              <motion.div
                animate={{
                  opacity: hovered === heroProject.id ? 1 : 0,
                  scale: hovered === heroProject.id ? 1 : 0.9,
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex items-center justify-center bg-graphite-950/40"
              >
                <span className="glass-strong flex h-16 w-16 items-center justify-center rounded-full text-offwhite">
                  <ArrowUpRight size={22} />
                </span>
              </motion.div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4 px-1">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-offwhite">
                {heroProject.title}
              </h3>
              <p className="mt-1 max-w-md text-sm text-silver">{heroProject.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {heroProject.tech.map((t) => (
                <motion.span
                  key={t}
                  animate={{ y: hovered === heroProject.id ? -2 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-full bg-white/5 px-3 py-1 font-mono text-[11px] text-offwhite/80"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.button>

        {/* Secondary projects */}
        {otherProjects.length > 0 && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={staggerContainer(0.1)}
            className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2"
          >
            {otherProjects.map((project) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setOpenProject(project)}
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                data-cursor="view"
                variants={fadeUp}
                className="focus-ring group relative block overflow-hidden rounded-[1.75rem] text-left"
              >
                <div className="glass-strong overflow-hidden rounded-[1.75rem] p-2.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] bg-graphite-900">
                    <motion.div
                      animate={{ scale: hovered === project.id ? 1.04 : 1 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full"
                    >
                      <ProjectShot
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        accent="violet"
                        className="h-full w-full"
                      />
                    </motion.div>
                    <motion.div
                      animate={{
                        opacity: hovered === project.id ? 1 : 0,
                        scale: hovered === project.id ? 1 : 0.9,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 flex items-center justify-center bg-graphite-950/40"
                    >
                      <span className="glass-strong flex h-12 w-12 items-center justify-center rounded-full text-offwhite">
                        <ArrowUpRight size={18} />
                      </span>
                    </motion.div>
                  </div>
                </div>
                <div className="mt-4 px-1">
                  <h3 className="font-display text-lg font-semibold text-offwhite">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-silver">{project.tagline}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[10px] text-offwhite/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeUp}
          className="mt-10 text-sm text-silver/70"
        >
          More projects and production work available on request or via GitHub.
        </motion.p>
      </div>

      <CaseStudy project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  );
}
