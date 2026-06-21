"use client";

import * as React from "react";

interface Particle {
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

function makeParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    // Deterministic pseudo-random so server and client markup match.
    const seed = i * 137.51;
    const left = (seed * 13) % 100;
    const top = (seed * 7) % 100;
    return {
      left,
      top,
      size: 2 + (i % 4),
      duration: 7 + (i % 6),
      delay: (i % 5) * 0.6,
      opacity: 0.25 + ((i % 5) * 0.08),
    };
  });
}

export function Particles({ count = 28 }: { count?: number }) {
  const particles = React.useMemo(() => makeParticles(count), [count]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-accent-indigo-2 animate-float-slow"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: "0 0 12px 2px currentColor",
          }}
        />
      ))}
    </div>
  );
}
