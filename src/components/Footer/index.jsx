import { Mail } from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "../ui/BrandIcons";

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/ashutosh-pandey", icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com/", icon: GitHubIcon },
  { label: "Email", href: "mailto:ashutoshpandey17756@gmail.com", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="section-container flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <h2 className="font-display text-xl font-semibold text-offwhite">
            ASHUTOSH PANDEY
          </h2>
          <p className="mt-1 text-sm text-silver">
            Web Developer · React.js · PHP · MySQL
          </p>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.label !== "Email" ? "_blank" : undefined}
              rel={social.label !== "Email" ? "noreferrer" : undefined}
              data-cursor="hover"
              aria-label={social.label}
              className="focus-ring glass flex h-10 w-10 items-center justify-center rounded-full text-offwhite transition-colors hover:border-white/25 hover:bg-white/10"
            >
              <social.icon size={16} />
            </a>
          ))}
        </div>

        <p className="font-mono text-xs text-silver/60">
          © 2026 Ashutosh Pandey
          <br className="md:hidden" /> Built with React.js
        </p>
      </div>
    </footer>
  );
}
