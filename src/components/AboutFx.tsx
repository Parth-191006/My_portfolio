"use client";

import { useEffect } from "react";

// Scroll and pointer driven effects for the About page:
// - reveals elements marked with [data-fx] when they enter the viewport
// - keeps the top scroll progress bar in sync
// - gives the glowing orb a soft pull toward the pointer and a scroll drift
export default function AboutFx() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ----- reveal on scroll -----
    const fxEls = Array.from(document.querySelectorAll<HTMLElement>("[data-fx]"));
    let io: IntersectionObserver | null = null;
    if (!reduce && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("fx-in");
              io?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -15% 0px", threshold: 0.05 }
      );
      fxEls.forEach((el) => io?.observe(el));
    } else {
      fxEls.forEach((el) => el.classList.add("fx-in"));
    }

    // ----- scroll progress bar -----
    const bar = document.querySelector<HTMLElement>(".scroll-progress-bar");
    const onScrollBar = () => {
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${p})`;
    };

    // ----- glowing orb -----
    const orb = document.querySelector<HTMLElement>(".glowing-orb");
    const hero = document.querySelector<HTMLElement>(".hero-section");
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let active = false;
    let idleTimer = 0;
    let co = 0;

    const heroProgress = () =>
      hero ? Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight))) : 0;

    const paintOrb = () => {
      if (!orb) return;
      const p = heroProgress();
      const y = cy + 220 * p;
      orb.style.transform = `translate(-50%, -50%) translate(${cx.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(1 + 0.25 * p).toFixed(3)})`;
      orb.style.opacity = co.toFixed(3);
    };

    const tickOrb = () => {
      raf = 0;
      cx += (tx - cx) * 0.055;
      cy += (ty - cy) * 0.055;
      const p = heroProgress();
      const target = active ? 0.4 + 0.2 * p : 0;
      co += (target - co) * 0.08;
      if (Math.abs(target - co) < 0.004) co = target;
      paintOrb();
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1 || co !== target) {
        raf = window.requestAnimationFrame(tickOrb);
      }
    };
    const kickOrb = () => {
      if (!raf) raf = window.requestAnimationFrame(tickOrb);
    };
    const onPointer = (e: PointerEvent) => {
      if (reduce) return;
      tx = (e.clientX - window.innerWidth / 2) * 0.25;
      ty = (e.clientY - window.innerHeight / 2) * 0.25;
      active = true;
      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        active = false;
        kickOrb();
      }, 1600);
      kickOrb();
    };
    const onScroll = () => {
      onScrollBar();
      kickOrb();
    };

    paintOrb();
    onScrollBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      if (idleTimer) window.clearTimeout(idleTimer);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
