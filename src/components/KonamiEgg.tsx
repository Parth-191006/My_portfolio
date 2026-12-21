"use client";

import { useEffect, useState } from "react";
import { Heart, Sparkles, X } from "lucide-react";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function KonamiEgg() {
  const [unlocked, setUnlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expected = SEQUENCE[progress];
      if (key === expected) {
        const next = progress + 1;
        if (next === SEQUENCE.length) {
          setUnlocked(true);
          setProgress(0);
          window.setTimeout(() => setUnlocked(false), 6000);
        } else {
          setProgress(next);
        }
      } else {
        setProgress(key === SEQUENCE[0] ? 1 : 0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [progress]);

  if (!unlocked) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 right-6 z-[350] w-[min(320px,calc(100vw-3rem))] animate-[fade-up-soft_.4s_ease-out_both] rounded-xl border border-emerald-500/40 bg-black/90 p-5 font-mono shadow-[0_0_50px_-10px_rgba(52,211,153,0.5)] backdrop-blur-xl"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-emerald-400">
          <Sparkles className="h-3.5 w-3.5" /> Cheat unlocked
        </span>
        <button
          type="button"
          onClick={() => setUnlocked(false)}
          aria-label="Dismiss"
          className="text-zinc-600 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="text-sm text-zinc-100">Extra life granted: +1 patience.</p>
      <p className="mt-1 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-zinc-500">
        Press start <Heart className="h-3 w-3 text-rose-400" /> keep playing
      </p>
    </div>
  );
}
