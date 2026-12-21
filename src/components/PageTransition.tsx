"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

// Full-screen word card that plays when you follow an internal link:
// the page name animates in letter by letter, then the overlay fades
// away to show the new page.

const WORDS: Record<string, string> = {
  "/": "HOME",
  "/about": "ABOUT ME",
  "/projects": "PROJECTS",
  "/gaming": "GAMING",
  "/hobbies": "MY HOBBIES",
  "/guestbook": "GUESTBOOK",
  "/blog": "BLOGS",
  "/contact": "CONTACT",
  "/resume": "RESUME",
};

function wordFor(pathname: string): string {
  if (WORDS[pathname]) return WORDS[pathname];
  const first = "/" + pathname.split("/").filter(Boolean)[0];
  return WORDS[first] ?? "LOADING";
}

const MIN_SHOW = 850; // ms the word stays fully visible before the fade
const FADE_OUT = 480; // ms of the fade-out

type Overlay = { word: string; leaving: boolean; key: number };

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const pathRef = useRef(pathname);
  const activeRef = useRef(false);
  const startedRef = useRef(0);
  const destRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const finish = useCallback(() => {
    if (!activeRef.current) return;
    activeRef.current = false;
    clearTimers();
    const wait = Math.max(0, MIN_SHOW - (performance.now() - startedRef.current));
    schedule(() => {
      setOverlay((o) => (o ? { ...o, leaving: true } : o));
      schedule(() => setOverlay(null), FADE_OUT);
    }, wait);
  }, [clearTimers, schedule]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as Element | null;
      const a = target && typeof target.closest === "function" ? (target.closest("a[href]") as HTMLAnchorElement | null) : null;
      if (!a) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href") || "";
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === pathRef.current) return; // already there
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      e.stopPropagation();

      clearTimers();
      startedRef.current = performance.now();
      destRef.current = url.pathname;
      activeRef.current = true;
      setOverlay({ word: wordFor(url.pathname), leaving: false, key: Date.now() });

      router.push(url.pathname + url.search + url.hash);

      // Failsafe in case the route change never arrives.
      schedule(() => {
        if (activeRef.current) finish();
      }, 2600);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, clearTimers, schedule, finish]);

  useEffect(() => {
    pathRef.current = pathname;
    if (activeRef.current && destRef.current && pathname === destRef.current) {
      finish();
    }
  }, [pathname, finish]);

  useEffect(() => clearTimers, [clearTimers]);

  if (!overlay) return null;

  const chars = Array.from(overlay.word);

  return (
    <div
      key={overlay.key}
      className={`page-transition ${overlay.leaving ? "is-leaving" : ""}`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-6 px-6">
        <div
          className="pt-word flex items-center justify-center font-display text-[clamp(2.5rem,9vw,7rem)] font-bold uppercase leading-none tracking-tight text-white"
          style={{ perspective: "800px" }}
        >
          {chars.map((ch, i) =>
            ch === " " ? (
              <span key={`sp-${i}`} className="inline-block w-[0.3em]" />
            ) : (
              <span key={`ch-${i}`} className="pt-char inline-block" style={{ "--i": i } as CSSProperties}>
                {ch}
              </span>
            )
          )}
        </div>
        <div className="pt-line h-px w-[min(60vw,420px)] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </div>
    </div>
  );
}
