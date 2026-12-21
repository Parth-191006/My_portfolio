"use client";

import { useEffect, useState, type CSSProperties } from "react";

// Small shooting stars that cross the footer diagonally, like the reference.
export default function Meteors({
  number = 20,
  minDelay = 0.2,
  maxDelay = 1.2,
  minDuration = 2,
  maxDuration = 10,
  angle = 180,
  className = "",
}: {
  number?: number;
  minDelay?: number;
  maxDelay?: number;
  minDuration?: number;
  maxDuration?: number;
  angle?: number;
  className?: string;
}) {
  const [meteors, setMeteors] = useState<CSSProperties[]>([]);

  useEffect(() => {
    setMeteors(
      Array.from({ length: number }, () => ({
        "--angle": `${angle}deg`,
        top: "-5%",
        left: `calc(0% + ${Math.floor(Math.random() * window.innerWidth)}px)`,
        animationDelay: `${Math.random() * (maxDelay - minDelay) + minDelay}s`,
        animationDuration: `${Math.floor(Math.random() * (maxDuration - minDuration) + minDuration)}s`,
      })) as CSSProperties[]
    );
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle]);

  return (
    <>
      {meteors.map((style, i) => (
        <span
          key={i}
          style={style}
          className={`animate-meteor pointer-events-none absolute size-0.5 rotate-[var(--angle)] scale-125 rounded-full bg-zinc-500 opacity-0 shadow-[0_0_0_1px_#ffffff10] ${className}`}
        >
          <div className="pointer-events-none absolute top-1/2 -z-10 h-px w-[50px] -translate-y-1/2 bg-gradient-to-r from-zinc-500 to-transparent" />
        </span>
      ))}
    </>
  );
}
