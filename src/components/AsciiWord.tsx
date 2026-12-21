"use client";

import { useEffect, useRef } from "react";

// Wavy ASCII ghost word for extra-large screens, shown at low opacity behind
// the hero. The word is rasterised to a mask, sampled on an 8px character
// grid with a travelling wave and a slight RGB split, then printed as text
// characters in the theme colour.

const CHARSET = " .'`^\",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

export default function AsciiWord({
  text = "DEV",
  theme = "mono",
}: {
  text?: string;
  theme?: "mono" | "amber" | "green";
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const pre = preRef.current;
    if (!root || !pre) return;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;

    const mono =
      getComputedStyle(document.body).getPropertyValue("--font-jetbrains").trim() || "monospace";

    let disposed = false;
    let raf = 0;
    let cols = 0;
    let rows = 0;
    let charW = 4.8;
    let fontPx = 8;

    // Text mask (large, rendered once)
    const textCanvas = document.createElement("canvas");
    const textSize = 250;
    let tw = 0;
    let th = 0;
    let textData: Uint8ClampedArray | null = null;

    let offX = 0;
    let offY = 0;
    let drawScale = 1;

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const buildText = () => {
      const tctx = textCanvas.getContext("2d");
      if (!tctx) return;
      const font = `600 ${textSize}px ${mono}`;
      tctx.font = font;
      const m = tctx.measureText(text);
      const asc = m.actualBoundingBoxAscent || textSize * 0.72;
      const desc = m.actualBoundingBoxDescent || 0;
      tw = Math.ceil(m.width) + 20;
      th = Math.ceil(asc + desc) + 20;
      textCanvas.width = tw;
      textCanvas.height = th;
      tctx.clearRect(0, 0, tw, th);
      tctx.font = font;
      tctx.fillStyle = "#fff";
      tctx.textBaseline = "alphabetic";
      tctx.fillText(text, 10, 10 + asc);
      textData = tctx.getImageData(0, 0, tw, th).data;
    };

    const layout = () => {
      const rect = root.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      fontPx = 8;
      ctx.font = `500 ${fontPx}px ${mono}`;
      charW = ctx.measureText("A").width || 4.8;
      cols = Math.max(1, Math.floor(width / charW));
      rows = Math.max(1, Math.floor(height / fontPx));

      // Fit the word inside the container, centered. Matches the reference
      // plane size: about a third of the 600px container height.
      const maxH = height * 0.32;
      const maxW = width * 0.42;
      const aspect = tw / th;
      let displayH = maxH;
      let displayW = displayH * aspect;
      if (displayW > maxW) {
        displayW = maxW;
        displayH = displayW / aspect;
      }
      drawScale = displayH / th;
      offX = (width - displayW) / 2;
      offY = (height - displayH) / 2;

      pre.style.fontSize = `${fontPx}px`;
      pre.style.lineHeight = `${fontPx}px`;
      pre.style.width = `${cols * charW}px`;
      pre.style.height = `${rows * fontPx}px`;
      pre.style.left = "0px";
      pre.style.top = "0px";
      pre.style.letterSpacing = "0px";
      pre.style.fontFamily = mono;
      pre.style.fontWeight = "500";
    };

    const sample = (gx: number, gy: number) => {
      if (!textData) return 0;
      const px = gx * charW;
      const py = gy * fontPx;
      const tx = Math.round((px - offX) / drawScale);
      const ty = Math.round((py - offY) / drawScale);
      if (tx < 0 || ty < 0 || tx >= tw || ty >= th) return 0;
      return textData[(ty * tw + tx) * 4 + 3] / 255;
    };

    let lum = 0.83;
    const themeLum: Record<string, number> = { mono: 0.83, amber: 0.72, green: 0.69 };
    lum = themeLum[theme] ?? 0.83;

    const lastChar = CHARSET.length - 1;
    let lastDraw = -1000;
    const start = performance.now();

    const render = (now: number) => {
      if (now - lastDraw < 55) return;
      lastDraw = now;
      if (!textData || cols === 0) return;
      const t = (now - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      const lines: string[] = [];
      const rowCount = rows;
      const colCount = cols;
      const invColl = 1 / Math.max(1, colCount - 1);
      const invRow = 1 / Math.max(1, rowCount - 1);

      for (let r = 0; r < rowCount; r++) {
        const yNorm = r * invRow;
        const rowWaveX = Math.sin(t * 2.2 + yNorm * 4.8) * 2.6;
        const parallaxX = mouse.x * 6 * (1 - yNorm);
        const baseDy = Math.cos(t * 1.9 + yNorm * 3.6) * 1.3;
        const chars: string[] = new Array(colCount);
        for (let c = 0; c < colCount; c++) {
          const xNorm = c * invColl;
          const dx = rowWaveX + Math.sin(t * 3.3 + xNorm * 3.2) * 0.9 + parallaxX;
          const dy = baseDy + mouse.y * 3 * (xNorm - 0.5);
          const gx = c + dx;
          const gy = r + dy;
          const aG = sample(gx, gy);
          if (aG <= 0.02) {
            chars[c] = " ";
            continue;
          }
          const aR = sample(gx - 1, gy);
          const aB = sample(gx + 1, gy);
          const b = Math.min(1, lum * (0.3 * aR + 0.6 * aG + 0.1 * aB));
          const u = Math.floor((1 - b) * lastChar);
          const idx = Math.min(lastChar, Math.max(0, lastChar - u));
          chars[c] = CHARSET[idx];
        }
        lines.push(chars.join(""));
      }
      pre.textContent = lines.join("\n");
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      render(now);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };

    const begin = () => {
      if (disposed) return;
      buildText();
      layout();
      render(performance.now() + 100);
      raf = requestAnimationFrame(loop);
    };

    buildText();
    layout();
    render(performance.now() + 100);
    raf = requestAnimationFrame(loop);

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(begin).catch(() => {});
    try {
      fonts?.load(`600 ${textSize}px ${mono}`).then(begin).catch(() => {});
    } catch {}

    const ro = new ResizeObserver(() => {
      layout();
      render(performance.now() + 100);
    });
    ro.observe(root);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [text, theme]);

  return (
    <div ref={rootRef} className="relative h-full w-full overflow-hidden" aria-hidden="true">
      <pre
        ref={preRef}
        className="pointer-events-none absolute left-0 top-0 m-0 select-none whitespace-pre p-0 text-left"
        style={{
          color: "var(--hero-text)",
          textShadow: "0 0 5px var(--hero-text)",
          mixBlendMode: "difference",
          zIndex: 9,
        }}
      />
    </div>
  );
}
