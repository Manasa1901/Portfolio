import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "flex min-h-[140px] w-full rounded-lg glass px-4 py-3 text-sm text-ink-100 placeholder:text-ink-700 transition-colors resize-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-indigo-2/60 focus-visible:border-accent-indigo-2/40",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
