import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { navLinks } from "@/data/nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-glass-border bg-bg-surface/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <a href="#home" className="font-display text-xl font-semibold text-ink-100">
            {siteConfig.name}
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-500">{siteConfig.role}</p>
          <p className="mt-4 font-mono-ui text-xs text-ink-700">
            $ status <span className="text-accent-mint">— open to opportunities</span>
          </p>
        </div>

        <div>
          <p className="font-mono-ui text-xs uppercase tracking-widest text-ink-700">Sections</p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.slice(0, 5).map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-ink-500 transition-colors hover:text-ink-100">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono-ui text-xs uppercase tracking-widest text-ink-700">Connect</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-ink-500 transition-colors hover:text-ink-100"
              >
                <Github className="h-3.5 w-3.5" /> GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-ink-500 transition-colors hover:text-ink-100"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-sm text-ink-500 transition-colors hover:text-ink-100"
              >
                <Mail className="h-3.5 w-3.5" /> Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-glass-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-ink-700 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p className="font-mono-ui">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono-ui">Built with Next.js, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
