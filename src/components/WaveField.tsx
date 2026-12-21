"use client";

import { useEffect, useRef } from "react";

type ThemeName = "mono" | "amber" | "green";

// Same palette values as the reference: waveColor per theme.
const WAVE_COLORS: Record<ThemeName, [number, number, number]> = {
  mono: [0.15, 0.15, 0.15],
  amber: [0.6, 0.3, 0.0],
  green: [0.0, 0.5, 0.1],
};

const BAYER_VALUES = [
  0, 48, 12, 60, 3, 51, 15, 63,
  32, 16, 44, 28, 35, 19, 47, 31,
  8, 56, 4, 52, 11, 59, 7, 55,
  40, 24, 36, 20, 43, 27, 39, 23,
  2, 50, 14, 62, 1, 49, 13, 61,
  34, 18, 46, 30, 33, 17, 45, 29,
  10, 58, 6, 54, 9, 57, 5, 53,
  42, 26, 38, 22, 41, 25, 37, 21,
];

const BAYER_GLSL = BAYER_VALUES.map((v) => `${(v / 64).toFixed(6)}`).join(", ");

const NOISE_GLSL = `
vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec2 fade(vec2 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }

float cnoise(vec2 P) {
  vec4 Pi = floor(P.xyxy) + vec4(0.0,0.0,1.0,1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0,0.0,1.0,1.0);
  Pi = mod289(Pi);
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;
  vec4 i = permute(permute(ix) + iy);
  vec4 gx = fract(i * (1.0/41.0)) * 2.0 - 1.0;
  vec4 gy = abs(gx) - 0.5;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;
  vec2 g00 = vec2(gx.x, gy.x);
  vec2 g10 = vec2(gx.y, gy.y);
  vec2 g01 = vec2(gx.z, gy.z);
  vec2 g11 = vec2(gx.w, gy.w);
  vec4 norm = taylorInvSqrt(vec4(dot(g00,g00), dot(g01,g01), dot(g10,g10), dot(g11,g11)));
  g00 *= norm.x; g01 *= norm.y; g10 *= norm.z; g11 *= norm.w;
  float n00 = dot(g00, vec2(fx.x, fy.x));
  float n10 = dot(g10, vec2(fx.y, fy.y));
  float n01 = dot(g01, vec2(fx.z, fy.z));
  float n11 = dot(g11, vec2(fx.w, fy.w));
  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  return 2.3 * mix(n_x.x, n_x.y, fade_xy.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 1.0;
  float freq = 120.0;
  for (int i = 0; i < 4; i++) {
    value += amp * abs(cnoise(p));
    p *= freq;
    amp *= 0.4;
  }
  return value;
}

float pattern(vec2 p) {
  vec2 p2 = p - uTime * 0.05;
  return fbm(p + fbm(p2));
}
`;

// WebGL2: exact 8x8 Bayer matrix lookup, 2px pixelation, 4 tones.
const FRAG_V2 = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uWaveColor;
uniform vec2 uMouse;
out vec4 outColor;

const float BAYER[64] = float[64](${BAYER_GLSL});
${NOISE_GLSL}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 cell = floor(frag / 2.0);

  vec2 uv = (cell * 2.0) / uRes - 0.5;
  uv.x *= uRes.x / uRes.y;

  float f = pattern(uv);

  vec2 mouseNDC = (uMouse / uRes - 0.5) * vec2(1.0, -1.0);
  mouseNDC.x *= uRes.x / uRes.y;
  float dist = length(uv - mouseNDC);
  float effect = 1.0 - smoothstep(0.0, 1.0, dist);
  f -= 0.5 * effect;

  vec3 col = mix(vec3(0.0), uWaveColor, f);

  int x = int(mod(cell.x, 8.0));
  int y = int(mod(cell.y, 8.0));
  float threshold = BAYER[y * 8 + x] - 0.25;
  float stepv = 1.0 / 3.0;
  col += threshold * stepv;
  col = clamp(col - 0.2, 0.0, 1.0);
  col = floor(col * 3.0 + 0.5) / 3.0;

  outColor = vec4(col, 1.0);
}
`;

// WebGL1 fallback: same math, recursive ordered-dither pattern.
const FRAG_V1 = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uWaveColor;
uniform vec2 uMouse;

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

${NOISE_GLSL}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 cell = floor(frag / 2.0);

  vec2 uv = (cell * 2.0) / uRes - 0.5;
  uv.x *= uRes.x / uRes.y;

  float f = pattern(uv);

  vec2 mouseNDC = (uMouse / uRes - 0.5) * vec2(1.0, -1.0);
  mouseNDC.x *= uRes.x / uRes.y;
  float dist = length(uv - mouseNDC);
  float effect = 1.0 - smoothstep(0.0, 1.0, dist);
  f -= 0.5 * effect;

  vec3 col = mix(vec3(0.0), uWaveColor, f);

  float threshold = bayer8(cell) - 0.25;
  float stepv = 1.0 / 3.0;
  col += threshold * stepv;
  col = clamp(col - 0.2, 0.0, 1.0);
  col = floor(col * 3.0 + 0.5) / 3.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT_V2 = `#version 300 es
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const VERT_V1 = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export default function WaveField({
  theme = "mono",
  className = "",
}: {
  theme?: ThemeName;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<ThemeName>(theme);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    let isV2 = false;
    try {
      gl = canvas.getContext("webgl2", { antialias: true, alpha: false, preserveDrawingBuffer: true });
      if (gl) isV2 = true;
    } catch {
      gl = null;
    }
    if (!gl) {
      try {
        gl = canvas.getContext("webgl", { antialias: true, alpha: false, preserveDrawingBuffer: true });
      } catch {
        gl = null;
      }
    }
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, isV2 ? VERT_V2 : VERT_V1);
    const fs = compile(gl.FRAGMENT_SHADER, isV2 ? FRAG_V2 : FRAG_V1);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uWaveColor = gl.getUniformLocation(program, "uWaveColor");
    const uMouse = gl.getUniformLocation(program, "uMouse");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    const start = performance.now();
    // Pointer position in canvas pixels (top-left origin), same as the reference.
    const mouse = { x: 0, y: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    const renderFrame = (seconds: number) => {
      const color = WAVE_COLORS[themeRef.current] ?? WAVE_COLORS.mono;
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, seconds);
      gl.uniform3f(uWaveColor, color[0], color[1], color[2]);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const loop = (now: number) => {
      if (!running) return;
      renderFrame((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };

    const drawOnce = () => {
      renderFrame((performance.now() - start) / 1000);
    };
    redrawRef.current = drawOnce;

    const startLoop = () => {
      if (running || reduce.matches) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = t.clientX - rect.left;
      mouse.y = t.clientY - rect.top;
    };

    resize();
    drawOnce();
    startLoop();

    const ro = new ResizeObserver(() => {
      resize();
      if (!running) drawOnce();
    });
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    const onMotionChange = () => {
      if (reduce.matches) {
        stopLoop();
        drawOnce();
      } else {
        startLoop();
      }
    };
    reduce.addEventListener?.("change", onMotionChange);

    return () => {
      stopLoop();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onTouch);
      reduce.removeEventListener?.("change", onMotionChange);
      redrawRef.current = null;
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
