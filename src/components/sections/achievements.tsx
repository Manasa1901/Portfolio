"use client";

import { Award, Trophy, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { Card } from "@/components/ui/card";
import { achievements } from "@/data/achievements";

const icons = [Award, Trophy, GraduationCap];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="achievements"
          title="Milestones worth marking"
          description="Recognitions and certifications earned along the way."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {achievements.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <StaggerItem key={item.id}>
                <Card className="h-full p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent-indigo/25 to-accent-violet/25 text-accent-indigo-2">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-mono-ui text-xs uppercase tracking-wider text-accent-mint">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold leading-snug text-ink-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-500">{item.org}</p>
                  {item.detail && (
                    <p className="mt-3 inline-block rounded-full bg-white/[0.04] px-3 py-1 font-mono-ui text-xs text-ink-300">
                      {item.detail}
                    </p>
                  )}
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
