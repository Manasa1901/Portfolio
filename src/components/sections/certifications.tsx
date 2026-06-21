"use client";

import { BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { TiltCard } from "@/components/shared/tilt-card";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="certifications"
          title="Courses that filled in the gaps"
          description="Structured learning alongside coursework, picked to round out the stack and fundamentals."
          align="center"
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <StaggerItem key={cert.id}>
              <TiltCard className="h-full rounded-xl" glow>
                <div className="flex h-full items-start gap-4 rounded-xl glass p-5 transition-colors hover:border-accent-indigo-2/30">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent-indigo/20 to-accent-violet/20 text-accent-indigo-2">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold leading-snug text-ink-100">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 font-mono-ui text-xs text-ink-500">{cert.issuer}</p>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
