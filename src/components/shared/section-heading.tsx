import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <div
          className={cn(
            "flex items-center gap-2 font-mono-ui text-xs uppercase tracking-[0.25em] text-accent-mint",
            align === "center" && "justify-center"
          )}
        >
          <span aria-hidden className="text-accent-indigo-2">
            &gt;
          </span>
          {eyebrow}
          <span className="h-px w-8 bg-gradient-to-r from-accent-mint/60 to-transparent" />
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink-100 sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.14}>
          <p className="mt-4 text-balance text-base leading-relaxed text-ink-500">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
