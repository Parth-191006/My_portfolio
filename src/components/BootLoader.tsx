"use client";

import { useEffect, useRef, useState } from "react";

// Loader overlay that matches the reference: "INITIALIZING SPATIAL MODELS",
// orbiting dot ring, 3-digit counter that ticks up one by one, hairline bar
// with a glow tip, and the SYS.RDY / ASSETS footer.
export default function BootLoader() {
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(0);
  const [assets, setAssets] = useState({ loaded: 0, total: 1 });
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const shownRef = useRef(0);

  // Wait for the page fonts (the display asset) before marking 1 / 1 ASSETS.
  useEffect(() => {
    let dead = false;
    const finish = () => {
      if (dead) return;
      setAssets({ loaded: 1, total: 1 });
      setTarget(100);
    };
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) {
      fonts.ready.then(finish).catch(finish);
      // Also try to preload the mono face used by the loader and intro.
      try {
        fonts.load('600 24px ui-monospace, monospace').then(finish).catch(() => {});
      } catch {}
    } else {
      finish();
    }
    const failSafe = window.setTimeout(finish, 900);
    return () => {
      dead = true;
      window.clearTimeout(failSafe);
    };
  }, []);

  // Counter ticks up by one every 10ms, like the reference.
  useEffect(() => {
    if (shownRef.current >= target) return;
    const id = window.setInterval(() => {
      if (shownRef.current < target) {
        shownRef.current += 1;
        setShown(shownRef.current);
      } else {
        window.clearInterval(id);
      }
    }, 10);
    return () => window.clearInterval(id);
  }, [target]);

  // Hide after the counter finishes: hold 600ms, then fade up and unmount.
  useEffect(() => {
    if (shown < 100 || target < 100) return;
    const hold = window.setTimeout(() => setExiting(true), 600);
    const done = window.setTimeout(() => setVisible(false), 1400);
    return () => {
      window.clearTimeout(hold);
      window.clearTimeout(done);
    };
  }, [shown, target]);

  // Safety: never keep the loader forever.
  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), 6000);
    return () => window.clearTimeout(id);
  }, []);

  if (!visible) return null;

  const pct = String(shown).padStart(3, "0");

  return (
    <div
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-black"
      style={{
        opacity: exiting ? 0 : 1,
        transform: exiting ? "translateY(-20px)" : "translateY(0)",
        transition: "opacity 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        pointerEvents: "none",
      }}
      role="status"
      aria-label="Loading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(24,24,27,0.4)_0%,transparent_60%)]" />
      <div className="relative flex w-full max-w-xs flex-col items-center gap-6 px-8">
        <div className="relative flex h-12 w-12 animate-[spin_4s_linear_infinite] items-center justify-center rounded-full border border-zinc-800/80">
          <div className="absolute right-1/2 top-0 h-1.5 w-1.5 rounded-full bg-zinc-400 shadow-[0_0_10px_rgba(161,161,170,0.8)]" />
          <div className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
        </div>
        <div className="flex w-full flex-col items-center gap-1.5 text-center">
          <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-zinc-500">
            INITIALIZING SPATIAL MODELS
          </span>
          <span className="font-mono text-2xl tracking-widest text-zinc-200">{pct}%</span>
        </div>
        <div className="relative h-px w-full overflow-hidden bg-zinc-900">
          <div
            className="absolute bottom-0 left-0 top-0 bg-zinc-300"
            style={{ width: `${shown}%`, transition: "width 100ms linear" }}
          />
          <div
            className="absolute top-1/2 h-px w-8 -translate-y-1/2 bg-white blur-[2px]"
            style={{ left: `calc(${shown}% - 32px)`, transition: "left 100ms linear" }}
          />
        </div>
        <div className="flex w-full justify-between font-mono text-[8px] uppercase tracking-[0.3em] text-zinc-600">
          <span>SYS.RDY</span>
          <span>
            {assets.loaded} / {Math.max(assets.total, 1)} ASSETS
          </span>
        </div>
      </div>
    </div>
  );
}
