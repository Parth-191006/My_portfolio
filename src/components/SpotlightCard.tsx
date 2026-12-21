"use client";

import { useRef, type ReactNode } from "react";

export default function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04] hover:shadow-2xl hover:shadow-white/5 ${className}`}
      style={{ "--mx": "50%", "--my": "50%" } as React.CSSProperties}
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-zinc-950/20 transition-colors duration-1000" />
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl bg-gradient-to-br from-zinc-300/[0.15] via-white/[0.1] to-transparent opacity-0 mix-blend-overlay transition duration-500 group-hover:opacity-100"
        style={{
          maskImage: "radial-gradient(350px at var(--mx) var(--my), white, transparent)",
          WebkitMaskImage: "radial-gradient(350px at var(--mx) var(--my), white, transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl bg-gradient-to-tr from-transparent via-zinc-400/[0.3] to-transparent opacity-0 mix-blend-plus-lighter transition duration-500 group-hover:opacity-60"
        style={{
          maskImage: "radial-gradient(350px at var(--mx) var(--my), white, transparent)",
          WebkitMaskImage: "radial-gradient(350px at var(--mx) var(--my), white, transparent)",
        }}
      />
      <div className="relative z-20 h-full w-full">{children}</div>
    </div>
  );
}
