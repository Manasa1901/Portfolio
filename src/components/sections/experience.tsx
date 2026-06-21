"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="experience"
          title="Where I've put the stack to work"
          description="Hands-on time shipping a real product end to end, from data modeling to deployment."
        />

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-[27px] top-0 hidden h-full w-px bg-gradient-to-b from-accent-indigo via-accent-violet to-transparent sm:block"
          />
          <div className="space-y-10">
            {experience.map((item, i) => (
              <div key={item.id} className="relative flex flex-col gap-5 sm:flex-row">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: "backOut" }}
                  className="relative z-10 hidden h-14 w-14 shrink-0 items-center justify-center rounded-full glass-strong text-accent-mint sm:flex"
                >
                  <Briefcase className="h-5 w-5" />
                </motion.div>

                <Reveal delay={0.1} className="flex-1">
                  <Card className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink-100">{item.role}</h3>
                        <p className="text-sm text-ink-500">{item.org}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-3 py-1 font-mono-ui text-xs text-ink-500">
                        <Calendar className="h-3 w-3" />
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink-500">{item.summary}</p>

                    {item.project && (
                      <div className="mt-5 rounded-lg border border-glass-border bg-white/[0.02] p-4">
                        <p className="font-mono-ui text-xs text-accent-mint">$ project --active</p>
                        <p className="mt-1.5 font-display text-sm font-semibold text-ink-100">
                          {item.project.name}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                          {item.project.description}
                        </p>
                      </div>
                    )}

                    {item.stack && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.stack.map((tech) => (
                          <Badge key={tech} variant="gradient">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </Card>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
