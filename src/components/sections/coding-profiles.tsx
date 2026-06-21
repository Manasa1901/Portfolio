"use client";

import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { codingProfiles } from "@/data/coding-profiles";
import { cn } from "@/lib/utils";

const accentText: Record<string, string> = {
  indigo: "text-accent-indigo-2",
  violet: "text-accent-violet",
  mint: "text-accent-mint",
  amber: "text-accent-amber",
};

const accentBorder: Record<string, string> = {
  indigo: "hover:border-accent-indigo-2/40",
  violet: "hover:border-accent-violet/40",
  mint: "hover:border-accent-mint/40",
  amber: "hover:border-accent-amber/40",
};

export function CodingProfiles() {
  return (
    <section id="coding-profiles" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="coding_profiles"
          title="Stats from the judges"
          description="A live-style snapshot of where I spend most of my problem-solving hours."
          align="center"
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {codingProfiles.map((profile) => (
            <StaggerItem key={profile.id}>
              <a
                href={profile.url}
                target={profile.url === "#" ? undefined : "_blank"}
                rel="noreferrer"
                className={cn(
                  "group block overflow-hidden rounded-xl glass-strong transition-colors",
                  accentBorder[profile.accent]
                )}
              >
                <div className="flex items-center justify-between border-b border-glass-border bg-white/[0.02] px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f15b6c]/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-accent-amber/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-accent-mint/70" />
                  </div>
                  <span className="flex items-center gap-1.5 font-mono-ui text-xs text-ink-500">
                    {profile.handle}
                    <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                </div>

                <div className="p-6">
                  <p className={cn("font-mono-ui text-sm", accentText[profile.accent])}>
                    $ {profile.command}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink-100">
                    {profile.platform}
                  </h3>

                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {profile.stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-lg font-semibold text-ink-100 sm:text-xl">
                          <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                        </p>
                        <p className="mt-1 text-[11px] leading-tight text-ink-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
