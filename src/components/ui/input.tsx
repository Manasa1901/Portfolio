import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-12 w-full rounded-lg glass px-4 py-2 text-sm text-ink-100 placeholder:text-ink-700 transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-indigo-2/60 focus-visible:border-accent-indigo-2/40",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
