"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen() {
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = "hidden";
    }
    const t = setTimeout(() => {
      setDone(true);
      if (typeof document !== "undefined") {
        document.body.style.overflow = "";
      }
    }, 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-bg-void"
        >
          <div className="font-display text-xl text-ink-100">
            <span className="text-gradient">manasa</span>
            <span className="text-ink-700">.dev</span>
          </div>
          <div className="h-px w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1, ease: "easeInOut", repeat: Infinity }}
              className="h-full w-full bg-gradient-to-r from-transparent via-accent-indigo to-transparent"
            />
          </div>
          <p className="font-mono-ui text-[11px] uppercase tracking-[0.3em] text-ink-700">
            compiling portfolio
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
