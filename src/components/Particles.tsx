"use client";

import { useEffect, useRef } from "react";

// Floating white dust particles with a cursor repulsion field.
// Each particle is pushed away from the pointer on its own, then drifts back
// to its slow path. Particles near the pointer brighten and swell slightly.
// Base look follows the reference site: round particles (0.2–1.7px), slow
// drift, capped at 1.5x pixel density and 80 particles (40 on small screens).

type Particle = {
  x: number;
  y: number;
  /** base drift */
  dx: number;
  dy: number;
  /** offset caused by the pointer field */
  ox: number;
  oy: number;
  /** velocity of the offset */
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  /** per-particle reaction strength */
  strength: number;
  /** per-particle push direction bias for a less uniform, organic scatter */
  swirl: number;
  /** RGB values for this particle */
  tint: string;
  /** gentle side-to-side snow sway */
  sway: number;
  phase: number;
  swaySpeed: number;
};

const REPEL_RADIUS = 170; // px around the pointer
const REPEL_FORCE = 1.55; // px of push per frame at the centre
const OFFSET_SPRING = 0.014; // pull back to the base path
const OFFSET_DAMPING = 0.9; // velocity loss per frame

export default function Particles({
  className = "",
  quantity = 150,
  staticity = 50,
  ease = 50,
  refresh = false,
  color = "255, 255, 255",
  colors,
  intensity = 1,
}: {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
  refresh?: boolean;
  /** RGB values, e.g. "56, 189, 248" */
  color?: string;
  /** Optional list of RGB values. Each particle picks one at random. */
  colors?: string[];
  /** Brightness and size boost for the particles. 1 is the default look. */
  intensity?: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const dimRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctxRef.current = ctx;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    // The two tuning props still nudge the feel: higher staticity = calmer field,
    // higher ease = softer push.
    const forceScale = Math.min(1.6, Math.max(0.5, staticity / 50));
    const easeScale = Math.min(1.6, Math.max(0.5, 50 / ease));

    const makeParticle = (): Particle => ({
      x: Math.random() * dimRef.current.w,
      y: Math.random() * dimRef.current.h,
      dx: (Math.random() - 0.5) * 0.07,
      dy: 0.22 + Math.random() * 0.5,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
      size: 1.5 * Math.random() + 0.2,
      alpha: 0,
      targetAlpha: 0.5 * Math.random() + 0.1,
      strength: 0.55 + Math.random() * 0.9,
      swirl: (Math.random() - 0.5) * 2,
      tint: colors && colors.length > 0 ? colors[Math.floor(Math.random() * colors.length)] : color,
      sway: 0.15 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      swaySpeed: 0.5 + Math.random() * 0.9,
    });

    const init = () => {
      dimRef.current.w = wrapper.offsetWidth;
      dimRef.current.h = wrapper.offsetHeight;
      canvas.width = dimRef.current.w * dpr;
      canvas.height = dimRef.current.h * dpr;
      canvas.style.width = `${dimRef.current.w}px`;
      canvas.style.height = `${dimRef.current.h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particlesRef.current = [];
      const count = window.innerWidth < 768 ? Math.min(quantity, 70) : quantity;
      for (let i = 0; i < count; i++) particlesRef.current.push(makeParticle());
    };

    let last = performance.now();
    let clock = 0;

    const render = (now: number) => {
      if (!ctxRef.current) return;
      const dt = Math.min(2.2, Math.max(0.4, (now - last) / 16.667));
      last = now;
      clock += 0.016 * dt;
      const { w, h } = dimRef.current;
      ctx.clearRect(0, 0, w, h);

      // Pointer in canvas space; ignored when it rests outside this canvas.
      let mx = 0;
      let my = 0;
      let pointerOn = false;
      if (pointerRef.current.active) {
        const rect = canvas.getBoundingClientRect();
        mx = pointerRef.current.x - rect.left;
        my = pointerRef.current.y - rect.top;
        pointerOn = mx > -REPEL_RADIUS && mx < w + REPEL_RADIUS && my > -REPEL_RADIUS && my < h + REPEL_RADIUS;
      }

      const list = particlesRef.current;
      const damp = Math.pow(OFFSET_DAMPING, dt);
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.alpha += 0.02 * dt;
        if (p.alpha > p.targetAlpha) p.alpha = p.targetAlpha;
        p.x += p.dx * dt * easeScale;
        p.y += p.dy * dt * easeScale;

        // ----- cursor repulsion (per particle) -----
        let glow = 0;
        if (pointerOn) {
          const px = p.x + p.ox;
          const py = p.y + p.oy;
          const rx = px - mx;
          const ry = py - my;
          const dist = Math.sqrt(rx * rx + ry * ry);
          if (dist < REPEL_RADIUS) {
            const t = 1 - dist / REPEL_RADIUS;
            glow = t * t;
            // Unit direction away from the pointer; a near-zero distance gets a
            // random heading so particles sitting on the pointer still scatter.
            let nx: number;
            let ny: number;
            if (dist > 0.6) {
              nx = rx / dist;
              ny = ry / dist;
            } else {
              const a = Math.random() * Math.PI * 2;
              nx = Math.cos(a);
              ny = Math.sin(a);
            }
            // Slight sideways curl makes the scatter feel alive, not radial.
            const curl = p.swirl * 0.28;
            const ux = nx - ny * curl;
            const uy = ny + nx * curl;
            const push = t * t * REPEL_FORCE * p.strength * forceScale * dt;
            p.vx += ux * push;
            p.vy += uy * push;
          }
        }

        // Spring back to the base path, with friction.
        p.vx -= p.ox * OFFSET_SPRING * dt;
        p.vy -= p.oy * OFFSET_SPRING * dt;
        p.vx *= damp;
        p.vy *= damp;
        p.ox += p.vx * dt;
        p.oy += p.vy * dt;
        // Keep offsets bounded so a fast swipe cannot fling a particle away.
        const off = Math.sqrt(p.ox * p.ox + p.oy * p.oy);
        if (off > 180) {
          p.ox = (p.ox / off) * 180;
          p.oy = (p.oy / off) * 180;
        }

        if (p.y > h + p.size + 4) {
          // Reached the bottom: start again as fresh snow at the top.
          const fresh = makeParticle();
          fresh.y = -fresh.size - 4;
          list[i] = fresh;
          continue;
        }
        if (p.x < -p.size - 24) p.x = w + p.size;
        if (p.x > w + p.size + 24) p.x = -p.size;

        const px = p.x + p.ox + Math.sin(clock * p.swaySpeed + p.phase) * p.sway;
        const py = p.y + p.oy;
        const alpha = Math.min(1, p.alpha * intensity * (1 + 2.2 * glow));
        const radius = p.size * (1 + 0.15 * (intensity - 1)) * (1 + 0.35 * glow);
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, 2 * Math.PI);
        ctx.fillStyle = `rgba(${p.tint},${alpha})`;
        ctx.fill();
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rafRef.current = window.requestAnimationFrame(render);
    };

    const onPointer = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };

    init();
    last = performance.now();
    rafRef.current = window.requestAnimationFrame(render);
    window.addEventListener("resize", init);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", init);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [quantity, staticity, ease, refresh, color, colors, intensity]);

  return (
    <div ref={wrapperRef} className={`pointer-events-none ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
