"use client";

import { useEffect, useRef } from "react";

// Ambient star field used on inner pages. Each particle drifts slowly, twinkles,
// and gets pushed away from the pointer on its own path before settling back.

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  tw: number;
  star: boolean;
  /** pointer push offset + velocity */
  ox: number;
  oy: number;
  pvx: number;
  pvy: number;
  strength: number;
  curl: number;
};

const REPEL_RADIUS = 150;
const REPEL_FORCE = 1.35;

export default function ParticleField({
  className = "",
  density = 1,
  accent = true,
}: {
  className?: string;
  density?: number;
  accent?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    let t = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, px: 0, py: 0, active: false };

    const accentColor = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      return v || "#fafafa";
    };
    let accentHex = accentColor();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(420, Math.max(80, Math.floor((width * height) / 7000) * density * 2));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.35,
        vx: (Math.random() - 0.5) * 0.08,
        vy: 0.16 + Math.random() * 0.32,
        a: Math.random() * 0.45 + 0.08,
        tw: Math.random() * Math.PI * 2,
        star: Math.random() < 0.06,
        ox: 0,
        oy: 0,
        pvx: 0,
        pvy: 0,
        strength: 0.55 + Math.random() * 0.9,
        curl: (Math.random() - 0.5) * 2,
      }));
      accentHex = accentColor();
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
      const rect = canvas.getBoundingClientRect();
      mouse.px = e.clientX - rect.left;
      mouse.py = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(2.2, Math.max(0.4, (now - last) / 16.667));
      last = now;
      t += 0.016 * dt;
      mouse.x += (mouse.tx - mouse.x) * 0.04 * dt;
      mouse.y += (mouse.ty - mouse.y) * 0.04 * dt;
      ctx.clearRect(0, 0, width, height);

      const damp = Math.pow(0.9, dt);
      const pointerOn = mouse.active && mouse.px > -REPEL_RADIUS && mouse.px < width + REPEL_RADIUS && mouse.py > -REPEL_RADIUS && mouse.py < height + REPEL_RADIUS;

      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        let glow = 0;
        if (pointerOn) {
          const dx = p.x + p.ox - mouse.px;
          const dy = p.y + p.oy - mouse.py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < REPEL_RADIUS) {
            const k = 1 - dist / REPEL_RADIUS;
            glow = k * k;
            let nx: number;
            let ny: number;
            if (dist > 0.6) {
              nx = dx / dist;
              ny = dy / dist;
            } else {
              const a = Math.random() * Math.PI * 2;
              nx = Math.cos(a);
              ny = Math.sin(a);
            }
            const c = p.curl * 0.28;
            const push = k * k * REPEL_FORCE * p.strength * dt;
            p.pvx += (nx - ny * c) * push;
            p.pvy += (ny + nx * c) * push;
          }
        }

        p.pvx -= p.ox * 0.014 * dt;
        p.pvy -= p.oy * 0.014 * dt;
        p.pvx *= damp;
        p.pvy *= damp;
        p.ox += p.pvx * dt;
        p.oy += p.pvy * dt;
        const off = Math.sqrt(p.ox * p.ox + p.oy * p.oy);
        if (off > 170) {
          p.ox = (p.ox / off) * 170;
          p.oy = (p.oy / off) * 170;
        }

        const sway = Math.sin(t * (0.5 + p.strength) + p.tw) * (0.4 + p.strength * 0.7);
        const px = p.x + p.ox + sway + mouse.x * 26 * (p.star ? 1.6 : 1);
        const py = p.y + p.oy + mouse.y * 18 * (p.star ? 1.6 : 1);
        const alpha = Math.min(1, p.a * (0.65 + 0.35 * Math.sin(p.tw + t * 1.4)) * (1 + 2.2 * glow));

        if (p.star) {
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
          ctx.lineWidth = 0.7;
          const s = (3.2 + p.r) * (1 + 0.3 * glow);
          ctx.beginPath();
          ctx.moveTo(px - s, py);
          ctx.lineTo(px + s, py);
          ctx.moveTo(px, py - s);
          ctx.lineTo(px, py + s);
          ctx.stroke();
        } else {
          ctx.fillStyle = accent && p.r > 1.15 ? hexToRgba(accentHex, alpha * 0.9) : `rgba(255,255,255,${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, p.r * (1 + 0.3 * glow), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    last = performance.now();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [density, accent]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

function hexToRgba(hex: string, alpha: number) {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(255,255,255,${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}
