"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, Download, FolderGit2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { Particles } from "@/components/shared/particles";
import { FloatingTechIcons } from "@/components/shared/floating-tech-icons";
import { Typewriter } from "@/components/shared/typewriter";
import { TerminalWindow, TypedLines } from "@/components/shared/terminal-window";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { siteConfig } from "@/data/site";

const roles = ["Full Stack Developer", "Computer Science Student", "Competitive Programmer"];

const heroStats = [
  { value: 160, suffix: "+", label: "LeetCode Problems" },
  { value: 1160, suffix: "+", label: "SkillRack Problems" },
  { value: 310, suffix: "+", label: "CodeChef Problems" },
  { value: 0, suffix: "Elite", label: "NPTEL Certified", isText: true },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20 grid-overlay"
    >
      <div aria-hidden className="absolute -top-32 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-accent-indigo/20 blur-[140px]" />
      <div aria-hidden className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-accent-violet/15 blur-[120px]" />
      <Particles />
      <FloatingTechIcons />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono-ui text-xs text-accent-mint"
          >
            <span className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-accent-mint" />
            Available for opportunities
          </motion.div>

          <motion.h1
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-ink-100 sm:text-5xl lg:text-[3.4rem]"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">{siteConfig.name}</span>
          </motion.h1>

          <motion.div
            custom={0.2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-4 font-mono-ui text-lg text-ink-300 sm:text-xl"
          >
            <span className="text-accent-indigo-2">&gt;</span>{" "}
            <Typewriter words={roles} />
          </motion.div>

          <motion.p
            custom={0.3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-lg text-balance text-base leading-relaxed text-ink-500"
          >
            Building scalable web applications with Next.js, the MERN stack, PostgreSQL, and AWS —
            with a problem-solving habit sharpened across 1,900+ competitive programming problems.
          </motion.p>

          <motion.div
            custom={0.4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Button asChild size="lg">
                <a href="#projects">
                  <FolderGit2 className="h-4 w-4" /> View Projects
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline" size="lg">
                <a href={siteConfig.resumeUrl} download>
                  <Download className="h-4 w-4" /> Download Resume
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="ghost" size="lg">
                <a href="#contact">
                  <Mail className="h-4 w-4" /> Contact Me
                </a>
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div
            custom={0.5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="glass rounded-xl px-4 py-4">
                <p className="font-display text-xl font-semibold text-ink-100 sm:text-2xl">
                  {stat.isText ? (
                    stat.suffix
                  ) : (
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  )}
                </p>
                <p className="mt-1 text-[11px] leading-tight text-ink-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-accent-indigo/30 via-transparent to-accent-violet/30 blur-2xl" />
          <div className="relative flex items-center gap-3 px-1 pb-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-glass-border-strong bg-gradient-to-br from-accent-indigo to-accent-violet">
              <div className="flex h-full w-full items-center justify-center font-display text-lg font-semibold text-white">
                {siteConfig.initials}
              </div>
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-ink-100">{siteConfig.name}</p>
              <p className="font-mono-ui text-xs text-ink-500">{siteConfig.location}</p>
            </div>
          </div>
          <TerminalWindow title="manasa@portfolio: ~">
            <TypedLines
              lines={[
                { prompt: "$", text: "whoami", color: "text-ink-100" },
                { text: "Manasa Devi Chapagain — Full Stack Developer", color: "text-accent-mint" },
                { prompt: "$", text: "cat focus.json", color: "text-ink-100" },
                {
                  text: '{ "stack": "Next.js · MERN · PostgreSQL · AWS" }',
                  color: "text-ink-300",
                },
                { prompt: "$", text: "cat education.json", color: "text-ink-100" },
                { text: "BE CSE @ Sri Eshwar · BS Data Science @ IIT Madras", color: "text-ink-300" },
              ]}
            />
          </TerminalWindow>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-700 sm:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono-ui text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
