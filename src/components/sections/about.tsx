"use client";

import { GraduationCap, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { education } from "@/data/experience";

const focusAreas = [
  "Full Stack Development",
  "Problem Solving",
  "Competitive Programming",
  "UI/UX Design",
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="about_me"
            title="The person behind the code"
            description="A quick read on who I am, what I study, and the kind of problems I like solving."
          />

          <div className="space-y-12">
            <Reveal>
              <p className="text-balance text-lg leading-relaxed text-ink-300">
                I am a Computer Science Engineering student at{" "}
                <span className="text-ink-100">Sri Eshwar College of Engineering</span>, and I&apos;m
                also pursuing the{" "}
                <span className="text-ink-100">IIT Madras BS Degree in Data Science</span>{" "}
                alongside it.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-balance leading-relaxed text-ink-500">
                I&apos;m passionate about full stack development, problem solving, competitive
                programming, UI/UX design, and building software products that hold up outside a
                demo. Most of my time goes into shipping real features and chasing clean solutions
                on judges and contest platforms in equal measure.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-1.5 font-mono-ui text-xs text-ink-300"
                  >
                    <Sparkles className="h-3 w-3 text-accent-mint" />
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>

            <StaggerGroup className="relative space-y-6 border-l border-glass-border pl-8">
              {education.map((item) => (
                <StaggerItem key={item.id} className="relative">
                  <span className="absolute -left-[39px] top-1 flex h-6 w-6 items-center justify-center rounded-full glass-strong text-accent-indigo-2">
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>
                  <p className="font-mono-ui text-xs uppercase tracking-wider text-accent-mint">
                    {item.period}
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-ink-100">
                    {item.degree}
                  </p>
                  <p className="text-sm text-ink-500">{item.org}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
