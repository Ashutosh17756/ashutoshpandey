import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 1.4 }}
        className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4"
      >
        <nav
          className={`flex w-full max-w-4xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
            scrolled ? "glass-strong" : "glass"
          }`}
          aria-label="Primary"
        >
          <a
            href="#top"
            onClick={handleNavClick("top")}
            data-cursor="hover"
            className="focus-ring font-display text-sm font-semibold tracking-wide text-offwhite"
          >
            ASHUTOSH
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  onClick={handleNavClick(link.id)}
                  data-cursor="hover"
                  className="focus-ring relative block rounded-full px-4 py-2 text-sm text-silver transition-colors hover:text-offwhite"
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={handleNavClick("contact")}
            data-cursor="hover"
            className="focus-ring hidden md:inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm text-offwhite transition-colors hover:bg-white/20"
          >
            Let's Talk
          </a>

          <button
            onClick={() => setMenuOpen(true)}
            className="focus-ring inline-flex md:hidden items-center justify-center rounded-full p-2 text-offwhite"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <Menu size={20} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-graphite-950/98 backdrop-blur-xl md:hidden"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-sm font-semibold text-offwhite">
                ASHUTOSH
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="focus-ring rounded-full p-2 text-offwhite"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col items-start justify-center gap-2 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleNavClick(link.id)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                  className="focus-ring font-display text-4xl font-semibold text-offwhite/90 py-2"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="px-8 pb-10 font-mono text-xs text-silver">
              ashutoshpandey17756@gmail.com
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
