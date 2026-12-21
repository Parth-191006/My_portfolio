"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  once = true,
  blur = 0,
  rotateX = 0,
  scale = 1,
  duration = 750,
  easing = "cubic-bezier(0.22, 1, 0.36, 1)",
  threshold = 0.12,
  rootMargin = "0px 0px -40px 0px",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  blur?: number;
  rotateX?: number;
  scale?: number;
  duration?: number;
  easing?: string;
  threshold?: number;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            if (once) io.disconnect();
          } else if (!once) {
            setShown(false);
          }
        });
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold, rootMargin]);

  const style: CSSProperties = {
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : `translateY(${y}px) rotateX(${rotateX}deg) scale(${scale})`,
    filter: blur ? (shown ? "blur(0px)" : `blur(${blur}px)`) : undefined,
    transitionProperty: "opacity, transform, filter",
    transitionDelay: `${delay}ms`,
    transitionDuration: `${duration}ms`,
    transitionTimingFunction: easing,
    transformStyle: rotateX ? "preserve-3d" : undefined,
    willChange: "opacity, transform, filter",
  };

  return (
    <div ref={ref} className={`reveal ${shown ? "is-visible" : ""} ${className}`} style={style}>
      {children}
    </div>
  );
}
