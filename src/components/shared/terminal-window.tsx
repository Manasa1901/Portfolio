"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  title?: string;
  className?: string;
  children: React.ReactNode;
}

export function TerminalWindow({ title = "manasa@portfolio", className, children }: TerminalWindowProps) {
  return (
    <div className={cn("glass-strong overflow-hidden rounded-xl shadow-[0_30px_80px_-30px_rgba(109,93,252,0.45)]", className)}>
      <div className="flex items-center gap-2 border-b border-glass-border bg-white/[0.03] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#f15b6c]/80" />
        <span className="h-3 w-3 rounded-full bg-accent-amber/80" />
        <span className="h-3 w-3 rounded-full bg-accent-mint/80" />
        <span className="ml-3 font-mono-ui text-xs text-ink-500">{title}</span>
      </div>
      <div className="p-5 font-mono-ui text-sm leading-relaxed">{children}</div>
    </div>
  );
}

interface TypedLinesProps {
  lines: { prompt?: string; text: string; color?: string }[];
  className?: string;
  speed?: number;
  startDelay?: number;
  onDone?: () => void;
}

/** Types out a sequence of terminal lines, one character at a time. */
export function TypedLines({ lines, className, speed = 28, startDelay = 300, onDone }: TypedLinesProps) {
  const [lineIndex, setLineIndex] = React.useState(0);
  const [charIndex, setCharIndex] = React.useState(0);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  React.useEffect(() => {
    if (!started) return;
    if (lineIndex >= lines.length) {
      onDone?.();
      return;
    }
    const current = lines[lineIndex];
    if (charIndex < current.text.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), speed);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 380);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, charIndex, lineIndex]);

  return (
    <div className={cn("space-y-2", className)}>
      {lines.slice(0, lineIndex + 1).map((line, i) => {
        const isCurrent = i === lineIndex;
        const text = isCurrent ? line.text.slice(0, charIndex) : line.text;
        return (
          <div key={i} className="flex flex-wrap items-start gap-2">
            {line.prompt && <span className="shrink-0 text-accent-mint">{line.prompt}</span>}
            <span className={line.color ?? "text-ink-300"}>
              {text}
              {isCurrent && charIndex < line.text.length && (
                <span className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] animate-blink bg-accent-mint" />
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}
