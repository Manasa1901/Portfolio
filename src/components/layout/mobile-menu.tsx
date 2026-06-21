"use client";

import * as React from "react";
import { Menu, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { navLinks } from "@/data/nav";
import { siteConfig } from "@/data/site";

export function MobileMenu() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>
            <span className="text-gradient">{siteConfig.initials}</span> navigation
          </SheetTitle>
        </SheetHeader>
        <nav className="mt-8 flex flex-col gap-1 px-6">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 font-mono-ui text-sm text-ink-300 transition-colors hover:bg-white/[0.06] hover:text-ink-100"
            >
              <span className="text-xs text-accent-mint">{String(i + 1).padStart(2, "0")}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-3 px-6">
          <Button asChild className="w-full">
            <a href={siteConfig.resumeUrl} download>
              <Download className="h-4 w-4" /> Download resume
            </a>
          </Button>
          <div className="flex items-center justify-center gap-2 pt-2">
            <Button asChild variant="ghost" size="icon">
              <a href={siteConfig.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href={`mailto:${siteConfig.email}`} aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
