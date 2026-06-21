"use client";

import * as React from "react";
import {
  Code2,
  FileCode,
  FileCode2,
  Zap,
  Wind,
  Layers,
  Server,
  Terminal,
  Database,
  Cloud,
  Package,
  Github,
  GitBranch,
  Palette,
  Shield,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { skillCategories, skills } from "@/data/skills";

const iconMap = {
  Code2,
  FileCode,
  FileCode2,
  Zap,
  Wind,
  Layers,
  Server,
  Terminal,
  Database,
  Cloud,
  Package,
  Github,
  GitBranch,
  Palette,
  Shield,
} as const;

export function Skills() {
  const [activeCategory, setActiveCategory] = React.useState<typeof skillCategories[number]>("All");

  const filteredSkills = React.useMemo(
    () =>
      activeCategory === "All"
        ? skills
        : skills.filter((skill) => skill.categories.includes(activeCategory)),
    [activeCategory]
  );

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="skills"
          title="Skills & Technologies"
          description="Technologies I use to bring ideas to life."
          align="center"
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {skillCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? "border-accent-mint bg-accent-mint/10 text-ink-100"
                  : "border-white/[0.08] bg-white/[0.03] text-ink-300 hover:border-accent-indigo/40 hover:text-ink-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {filteredSkills.map((skill) => {
            const Icon = iconMap[skill.icon as keyof typeof iconMap] ?? FileCode;
            return (
              <div
                key={skill.name}
                className="group overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/5 p-6 text-center transition hover:border-accent-indigo/30 hover:bg-white/[0.08]"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/[0.04] text-accent-mint transition group-hover:bg-accent-mint/10">
                  <Icon className="h-8 w-8" />
                </div>
                <p className="text-sm font-semibold text-ink-100">{skill.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
