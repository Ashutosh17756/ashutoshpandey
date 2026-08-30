import { motion } from "framer-motion";
import { Mail, Download, ArrowUpRight } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";
import GlassCard from "../ui/GlassCard";
import GlowOrb from "../ui/GlowOrb";
import Portrait from "../ui/Portrait";
import { LinkedInIcon } from "../ui/BrandIcons";
import { heroLine } from "../../animations/heroAnimations";
import { fadeUp, defaultViewport } from "../../animations/scrollAnimations";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: "ashutoshpandey17756@gmail.com",
    href: "mailto:ashutoshpandey17756@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ashutosh-pandey",
    href: "https://linkedin.com/in/ashutosh-pandey",
    icon: LinkedInIcon,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40">
      <GlowOrb color="violet" size={520} className="left-1/2 top-0 -translate-x-1/2" />

      <div className="section-container relative">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-accent-cyan/80 uppercase">
              Get in touch
            </span>

            <h2 className="mt-4 font-display text-5xl sm:text-6xl md:text-7xl font-semibold leading-[0.98] text-offwhite">
              {["LET'S BUILD", "SOMETHING", "GREAT."].map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={heroLine}
                    transition={{ delay: i * 0.08 }}
                    className={`block ${i === 2 ? "text-gradient" : ""}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              variants={fadeUp}
              className="mt-8 max-w-md text-lg leading-relaxed text-silver"
            >
              Have a project, opportunity, or idea? Let's turn it into
              something meaningful.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton as="a" href="mailto:ashutoshpandey17756@gmail.com" variant="primary">
                Email Me <Mail size={16} />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="https://linkedin.com/in/ashutosh-pandey"
                target="_blank"
                rel="noreferrer"
                variant="ghost"
              >
                LinkedIn <ArrowUpRight size={16} />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="/Ashutosh-Pandey-Resume.pdf"
                download
                variant="ghost"
              >
                Download Resume <Download size={16} />
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeUp}
          >
            <GlassCard strong className="overflow-hidden p-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] sm:aspect-square">
                <Portrait
                  src="/images/portraits/portrait-06.jpg"
                  alt="Professional portrait of Ashutosh Pandey"
                  frame="blue"
                  className="h-full w-full"
                />
              </div>
              <div className="space-y-4 p-5">
                {CONTACT_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label === "LinkedIn" ? "_blank" : undefined}
                    rel={link.label === "LinkedIn" ? "noreferrer" : undefined}
                    data-cursor="hover"
                    className="focus-ring flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.05]"
                  >
                    <span className="flex items-center gap-3">
                      <link.icon size={16} className="text-accent-blue" />
                      <span className="flex flex-col">
                        <span className="text-xs text-silver">{link.label}</span>
                        <span className="text-sm text-offwhite break-all">
                          {link.value}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight size={14} className="shrink-0 text-silver" />
                  </a>
                ))}
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <span className="text-sm text-silver">Based in</span>
                  <span className="text-sm text-offwhite">
                    Raipur, Chhattisgarh, India
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
