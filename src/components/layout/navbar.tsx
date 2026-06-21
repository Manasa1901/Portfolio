"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { navLinks } from "@/data/nav";
import { siteConfig } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function Navbar() {
  const ids = navLinks.map((l) => l.href.replace("#", ""));
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <div
        className={cn(
          "flex w-full max-w-5xl items-center justify-between gap-4 rounded-full px-4 py-2 transition-all duration-300",
          scrolled ? "glass-strong shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)]" : "glass"
        )}
      >
        <a href="#home" className="flex shrink-0 items-center gap-2 pl-2 font-display text-sm font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-indigo to-accent-violet text-xs text-white">
            {siteConfig.initials}
          </span>
          <span className="hidden text-ink-100 sm:inline">{siteConfig.name.split(" ")[0]}</span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 font-mono-ui text-xs uppercase tracking-wide transition-colors",
                  isActive ? "text-ink-100" : "text-ink-500 hover:text-ink-100"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.08]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex"
            aria-label="Open command palette"
            onClick={() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }))}
          >
            <Search className="h-4 w-4" />
          </Button>
          <ThemeToggle />
          <Button asChild size="sm" className="hidden md:inline-flex">
            <a href={siteConfig.resumeUrl} download>
              <Download className="h-3.5 w-3.5" /> Resume
            </a>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  );
}
