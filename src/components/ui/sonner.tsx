"use client";

import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "group toast glass-strong !text-ink-100 !rounded-xl font-sans",
          description: "!text-ink-500",
          actionButton: "!bg-accent-indigo !text-white",
          cancelButton: "!bg-bg-elevated-2 !text-ink-300",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
