"use client";

import { useEffect, useRef, useState } from "react";

// Counts from 0 to value when the number scrolls into view (easeOutExpo).
export default function CountUp({
  value,
  duration = 1.2,
  className = "",
  formatter,
}: {
  value: number;
  duration?: number;
  className?: string;
  formatter?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          io.disconnect();
        }
      },
      { rootMargin: "-20%" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - t0) / 1000 / duration, 1);
      setDisplay(Math.round((t === 1 ? 1 : 1 - Math.pow(2, -10 * t)) * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value, duration]);

  const fmt = formatter ?? ((n: number) => new Intl.NumberFormat("en-US", { notation: "compact" }).format(n));

  return (
    <span ref={ref} className={className}>
      {fmt(display)}
    </span>
  );
}
