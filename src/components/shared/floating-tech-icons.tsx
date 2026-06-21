"use client";

import { Braces, Database, GitBranch, Terminal, Boxes, Cpu, FileJson2, Layers } from "lucide-react";

const icons = [
  { Icon: Braces, top: "10%", left: "6%", delay: "0s", duration: "10s" },
  { Icon: Database, top: "70%", left: "4%", delay: "1.2s", duration: "12s" },
  { Icon: Terminal, top: "20%", left: "92%", delay: "0.6s", duration: "9s" },
  { Icon: GitBranch, top: "80%", left: "90%", delay: "2s", duration: "11s" },
  { Icon: Boxes, top: "48%", left: "2%", delay: "0.4s", duration: "13s" },
  { Icon: Cpu, top: "5%", left: "78%", delay: "1.6s", duration: "10.5s" },
  { Icon: FileJson2, top: "92%", left: "30%", delay: "0.8s", duration: "9.5s" },
  { Icon: Layers, top: "55%", left: "95%", delay: "2.4s", duration: "12.5s" },
];

export function FloatingTechIcons() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      {icons.map(({ Icon, top, left, delay, duration }, i) => (
        <div
          key={i}
          className="absolute animate-float-slower text-ink-700/40"
          style={{ top, left, animationDelay: delay, animationDuration: duration }}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl glass">
            <Icon className="h-5 w-5" />
          </div>
        </div>
      ))}
    </div>
  );
}
