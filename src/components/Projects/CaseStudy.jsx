import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import ProjectShot from "../ui/ProjectShot";
import { overlayVariants, overlayPanelVariants } from "../../animations/pageTransitions";

const FIELDS = [
  { key: "overview", label: "Overview" },
  { key: "challenge", label: "Challenge" },
  { key: "solution", label: "Solution" },
  { key: "architecture", label: "Architecture" },
  { key: "result", label: "Result" },
];

export default function CaseStudy({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-graphite-950/90 backdrop-blur-md p-4 py-10 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          onClick={onClose}
        >
          <motion.div
            variants={overlayPanelVariants}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative w-full max-w-3xl rounded-[2rem] p-6 md:p-12"
          >
            <button
              onClick={onClose}
              data-cursor="hover"
              aria-label="Close case study"
              className="focus-ring absolute right-5 top-5 rounded-full bg-white/5 p-2.5 text-offwhite transition-colors hover:bg-white/15"
            >
              <X size={18} />
            </button>

            <span className="font-mono text-xs tracking-[0.25em] text-accent-cyan/80 uppercase">
              Case Study · {project.year}
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold text-offwhite">
              {project.title}
            </h2>
            <p className="mt-3 text-silver">{project.tagline}</p>

            {project.image && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                <ProjectShot
                  src={project.image}
                  alt={`${project.title} interface screenshot`}
                  accent="blue"
                  className="w-full aspect-[16/9]"
                />
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/5 px-3 py-1 font-mono text-[11px] text-offwhite/85"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 space-y-8">
              {FIELDS.map((field) => (
                <div key={field.key}>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-accent-blue">
                    {field.label}
                  </h3>
                  <p className="mt-2 text-sm md:text-base leading-relaxed text-silver">
                    {project[field.key]}
                  </p>
                </div>
              ))}

              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-accent-blue">
                  Features
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li
                      key={f}
                      className="flex gap-2 text-sm leading-relaxed text-offwhite/85"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="hover"
                className="focus-ring mt-10 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm text-offwhite transition-colors hover:bg-white/20"
              >
                View Repository <ExternalLink size={14} />
              </a>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
