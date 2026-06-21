import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono-ui font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-glass-border bg-white/[0.04] text-ink-300",
        gradient:
          "border-transparent bg-gradient-to-r from-accent-indigo/20 to-accent-violet/20 text-ink-100 ring-1 ring-inset ring-white/10",
        mint: "border-accent-mint/30 bg-accent-mint/10 text-accent-mint",
        amber: "border-accent-amber/30 bg-accent-amber/10 text-accent-amber",
        outline: "border-glass-border-strong text-ink-300 bg-transparent",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
