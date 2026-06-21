"use client";

import * as React from "react";
import { Command } from "cmdk";
import {
  Home,
  User,
  Wrench,
  Briefcase,
  FolderGit2,
  Trophy,
  BadgeCheck,
  Mail,
  Github,
  Linkedin,
  Download,
  Search,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { siteConfig } from "@/data/site";

const items = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Skills", href: "#skills", icon: Wrench },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Achievements", href: "#achievements", icon: Trophy },
  { label: "Certifications", href: "#certifications", icon: BadgeCheck },
  { label: "Contact", href: "#contact", icon: Mail },
];

const actions = [
  { label: "Download resume", href: siteConfig.resumeUrl, icon: Download, external: true },
  { label: "Open GitHub", href: siteConfig.social.github, icon: Github, external: true },
  { label: "Open LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin, external: true },
];

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        const target = e.target as HTMLElement;
        if (e.key === "/" && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function go(href: string, external?: boolean) {
    setOpen(false);
    if (external) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-0">
        <Command className="overflow-hidden rounded-xl bg-transparent" loop>
          <div className="flex items-center gap-2 border-b border-glass-border px-4">
            <Search className="h-4 w-4 text-ink-500" />
            <Command.Input
              autoFocus
              placeholder="Jump to a section, or run a command…"
              className="h-12 w-full bg-transparent font-mono-ui text-sm text-ink-100 outline-none placeholder:text-ink-700"
            />
            <kbd className="rounded border border-glass-border px-1.5 py-0.5 font-mono-ui text-[10px] text-ink-700">
              ESC
            </kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2 no-scrollbar">
            <Command.Empty className="px-4 py-6 text-center text-sm text-ink-500">
              No results found.
            </Command.Empty>
            <Command.Group heading="Navigate" className="px-2 py-1.5 font-mono-ui text-[11px] uppercase tracking-wider text-ink-700">
              {items.map(({ label, href, icon: Icon }) => (
                <Command.Item
                  key={href}
                  onSelect={() => go(href)}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-300 data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-ink-100"
                >
                  <Icon className="h-4 w-4 text-accent-indigo-2" />
                  {label}
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Actions" className="px-2 py-1.5 font-mono-ui text-[11px] uppercase tracking-wider text-ink-700">
              {actions.map(({ label, href, icon: Icon, external }) => (
                <Command.Item
                  key={label}
                  onSelect={() => go(href, external)}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-300 data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-ink-100"
                >
                  <Icon className="h-4 w-4 text-accent-violet" />
                  {label}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
