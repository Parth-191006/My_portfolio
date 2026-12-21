"use client";

import { useEffect, useRef } from "react";

// Infinite marquee that speeds up and skews with page scroll velocity,
// pauses while hovered, and can be dragged. Matches the reference strip.
export default function Marquee({
  items,
  size = "serif",
  reverse = false,
  className = "",
}: {
  items: string[];
  size?: "serif" | "mono";
  reverse?: boolean;
  className?: string;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const content = contentRef.current;
    if (!row || !content) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dir = reverse ? 1 : -1;
    let x = 0;
    let hovering = false;
    let dragging = false;
    let lastClientX = 0;
    let lastScrollY = window.scrollY;
    let lastTs = performance.now();
    let raf = 0;

    const onEnter = () => {
      hovering = true;
    };
    const onLeave = () => {
      hovering = false;
      dragging = false;
    };
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      dragging = true;
      lastClientX = e.clientX;
      try {
        row.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onUp = () => {
      dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      x += (e.clientX - lastClientX) * 1.5;
      lastClientX = e.clientX;
    };

    const tick = (now: number) => {
      raf = window.requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const scrollY = window.scrollY;
      const velocity = (scrollY - lastScrollY) / dt;
      lastScrollY = scrollY;

      const half = content.scrollWidth / 2;
      if (!half) return;

      if (reduce) {
        content.style.transform = "none";
        return;
      }

      const speed = Math.min(4.5, Math.max(-3.5, 1 + velocity / 700));
      const skew = Math.min(10, Math.max(-10, 0.015 * velocity));

      if (!hovering && !dragging) x += 40 * dir * speed * dt;
      const mod = (((x % half) + half) % half) - half;
      content.style.transform = `translateX(${mod.toFixed(2)}px) skewX(${skew.toFixed(2)}deg)`;
    };

    row.addEventListener("pointerenter", onEnter);
    row.addEventListener("pointerleave", onLeave);
    row.addEventListener("pointerdown", onDown);
    row.addEventListener("pointerup", onUp);
    row.addEventListener("pointercancel", onUp);
    row.addEventListener("pointermove", onMove);
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      row.removeEventListener("pointerenter", onEnter);
      row.removeEventListener("pointerleave", onLeave);
      row.removeEventListener("pointerdown", onDown);
      row.removeEventListener("pointerup", onUp);
      row.removeEventListener("pointercancel", onUp);
      row.removeEventListener("pointermove", onMove);
    };
  }, [reverse]);

  const list = [...items, ...items];

  return (
    <div
      ref={rowRef}
      className="marquee-row mask-image-linear-edges relative flex cursor-grab touch-none select-none overflow-hidden active:cursor-grabbing"
    >
      <div
        ref={contentRef}
        className={`marquee-content flex min-w-max will-change-transform ${
          size === "serif"
            ? "gap-12 font-serif text-2xl uppercase tracking-widest text-zinc-500"
            : "gap-8 font-mono text-xs uppercase tracking-[0.3em] text-zinc-600"
        } ${className}`}
      >
        {list.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={
              size === "serif"
                ? "whitespace-nowrap transition-colors duration-300 hover:text-zinc-200"
                : "whitespace-nowrap transition-colors duration-300 hover:text-accent"
            }
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
