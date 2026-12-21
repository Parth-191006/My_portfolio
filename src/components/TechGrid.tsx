"use client";

import { useRef } from "react";
import { Atom, Braces, Cog, Database, GitBranch, Hexagon, Layers } from "lucide-react";
import Reveal from "./Reveal";
import { technologies } from "@/data/content";

function TechIcon({ name }: { name: string }) {
  const cls = "h-8 w-8 text-zinc-500 transition-all duration-500 group-hover:scale-110 group-hover:text-accent";
  if (name === "react") return <Atom className={cls} strokeWidth={1.4} />;
  if (name === "nextjs") return <Layers className={cls} strokeWidth={1.4} />;
  if (name === "typescript") return <Braces className={cls} strokeWidth={1.4} />;
  if (name === "rust") return <Cog className={cls} strokeWidth={1.4} />;
  if (name === "nodejs") return <Hexagon className={cls} strokeWidth={1.4} />;
  if (name === "express") return <Layers className={cls} strokeWidth={1.4} />;
  if (name === "git") return <GitBranch className={cls} strokeWidth={1.4} />;
  return <Database className={cls} strokeWidth={1.4} />;
}

function TechCard({ tech, index }: { tech: (typeof technologies)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = (e.clientX - r.left - r.width / 2) * 0.1;
    const my = (e.clientY - r.top - r.height / 2) * 0.1;
    el.style.transform = `translate(${mx}px, ${my}px) rotateX(${-0.12 * my}deg) rotateY(${0.12 * mx}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Reveal
      delay={index * 80}
      y={60}
      rotateX={20}
      scale={0.88}
      blur={6}
      duration={900}
      easing="cubic-bezier(0.34, 1.56, 0.64, 1)"
      threshold={0.05}
      rootMargin="0px 0px -15% 0px"
      className="tech-card-wrapper"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/40 px-2 py-5 shadow-lg transition-[transform,border-color,background-color] duration-300 will-change-transform hover:border-accent/30 hover:bg-zinc-900/60"
        style={{ transformStyle: "preserve-3d", transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <div className="absolute inset-0 bg-zinc-800/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="relative mb-4 flex h-10 w-10 items-center justify-center">
            <TechIcon name={tech.icon} />
          </div>
          <h3 className="mb-1 text-sm font-medium text-zinc-300 transition-colors group-hover:text-white">
            {tech.name}
          </h3>
          <p className="text-xs text-zinc-500 transition-colors group-hover:text-zinc-400">{tech.role}</p>
        </div>
      </div>
    </Reveal>
  );
}

export default function TechGrid() {
  return (
    <div
      className="tech-grid mx-auto mb-24 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-6"
      style={{ perspective: "1000px" }}
    >
      {technologies.map((t, i) => (
        <TechCard key={t.name} tech={t} index={i} />
      ))}
    </div>
  );
}
