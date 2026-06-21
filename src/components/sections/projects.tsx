"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Star, FolderGit2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { TiltCard } from "@/components/shared/tilt-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects, projectCategories, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const accentMap: Record<Project["accent"], string> = {
  indigo: "from-accent-indigo/25 to-accent-indigo-2/10",
  violet: "from-accent-violet/25 to-accent-violet-2/10",
  mint: "from-accent-mint/20 to-accent-indigo/10",
};

export function Projects() {
  const [filter, setFilter] = React.useState<(typeof projectCategories)[number]>("All");

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="projects"
          title="Things I've built end to end"
          description="A few projects that moved from idea to something deployable — featuring the stack decisions behind each one."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full px-4 py-2 font-mono-ui text-xs transition-all",
                filter === cat
                  ? "bg-gradient-to-r from-accent-indigo to-accent-violet text-white"
                  : "glass text-ink-500 hover:text-ink-100"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <TiltCard className="h-full rounded-xl">
                  <div className="flex h-full flex-col overflow-hidden rounded-xl glass">
                    <div
                      className={cn(
                        "relative flex h-40 items-center justify-center bg-gradient-to-br",
                        accentMap[project.accent]
                      )}
                    >
                      <div className="grid-overlay absolute inset-0 opacity-40" />
                      <FolderGit2 className="relative h-10 w-10 text-ink-100/70" />
                      {project.featured && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-bg-void/70 px-2.5 py-1 font-mono-ui text-[10px] text-accent-amber backdrop-blur">
                          <Star className="h-3 w-3 fill-accent-amber" /> Featured
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono-ui text-[11px] uppercase tracking-wider text-accent-mint">
                        {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold text-ink-100">
                        {project.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-6 flex gap-2">
                        <Button asChild variant="outline" size="sm" className="flex-1">
                          <a href={project.github} target="_blank" rel="noreferrer">
                            <Github className="h-3.5 w-3.5" /> Code
                          </a>
                        </Button>
                        <Button asChild size="sm" className="flex-1">
                          <a href={project.demo} target="_blank" rel="noreferrer">
                            <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
