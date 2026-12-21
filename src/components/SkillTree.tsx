"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Boxes,
  Brain,
  Bug,
  Check,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  Gamepad2,
  Heart,
  Mountain,
  Palette,
  ScanEye,
  Shield,
  Sprout,
  Target,
  Timer,
  Users,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { gaming } from "@/data/content";

type SkillNode = (typeof gaming.skillNodes)[number];

const ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  brain: Brain,
  compass: Compass,
  box: Boxes,
  bug: Bug,
  palette: Palette,
  scan: ScanEye,
  target: Target,
  timer: Timer,
  wind: Wind,
  zap: Zap,
  users: Users,
  heart: Heart,
  sprout: Sprout,
  shield: Shield,
  mountain: Mountain,
  gamepad: Gamepad2,
  eye: Eye,
  clock: Clock,
};

type Line = { from: string; to: string; x1: number; y1: number; x2: number; y2: number };

// Tidy phone layout: ME at the top, the four branches in a 2 x 2 grid below.
const MOBILE_POS: Record<string, { x: number; y: number }> = {
  me: { x: 50, y: 14 },
  "thinking-root": { x: 25, y: 46 },
  "people-root": { x: 75, y: 46 },
  "resilience-root": { x: 25, y: 78 },
  "focus-root": { x: 75, y: 78 },
};

// Skill tree graph like the reference: ME in the center, four branches
// (Thinking, People, Resilience, Focus & Execution) and their skills.
// Connector lines are drawn between real node centres, animate on scroll in,
// and each node opens a small detail card with its proficiency level.
export default function SkillTree() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [inView, setInView] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const closeTimer = useRef<number | null>(null);
  const measureTimer = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "-50px", threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const nodes = gaming.skillNodes as SkillNode[];

  const branchOf = (n: SkillNode): string | null => {
    let cur: SkillNode | undefined = n;
    while (cur?.parent) {
      const parent = nodes.find((x) => x.id === cur!.parent);
      if (!parent) return null;
      if (parent.isBranchRoot) return parent.id;
      cur = parent;
    }
    return null;
  };

  // Phones show only ME and the four branch nodes in the graph. Expanded
  // skills appear as a simple list under the graph.
  const visibleNodes = useMemo(() => {
    if (!isMobile) return nodes;
    return nodes.filter((n) => n.id === "me" || n.isBranchRoot);
  }, [nodes, isMobile]);

  const visibleKey = visibleNodes.map((n) => n.id).join(",");

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const visibleIds = new Set(visibleNodes.map((n) => n.id));
    const next: Line[] = [];
    visibleNodes.forEach((n) => {
      n.connections.forEach((to) => {
        if (!visibleIds.has(to)) return;
        const a = nodeRefs.current[n.id];
        const b = nodeRefs.current[to];
        if (!a || !b) return;
        const ar = a.getBoundingClientRect();
        const br = b.getBoundingClientRect();
        next.push({
          from: n.id,
          to,
          x1: ar.left + ar.width / 2 - cRect.left,
          y1: ar.top + ar.height / 2 - cRect.top,
          x2: br.left + br.width / 2 - cRect.left,
          y2: br.top + br.height / 2 - cRect.top,
        });
      });
    });
    setLines(next);
  }, [visibleNodes]);

  useEffect(() => {
    measure();
    const first = window.setTimeout(measure, 500);
    const onResize = () => {
      if (measureTimer.current) window.clearTimeout(measureTimer.current);
      measureTimer.current = window.setTimeout(measure, 100);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener("resize", onResize);
      if (measureTimer.current) window.clearTimeout(measureTimer.current);
    };
  }, [measure, visibleKey]);

  const armClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setSelected(null), window.innerWidth < 768 ? 8000 : 12000);
  }, []);

  useEffect(() => {
    if (!selected) return;
    armClose();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
      document.removeEventListener("keydown", onKey);
    };
  }, [selected, armClose]);

  const onNodeClick = (n: SkillNode) => {
    if (isMobile && n.isBranchRoot) {
      setExpanded((prev) => {
        const next = new Set(prev);
        if (next.has(n.id)) next.delete(n.id);
        else next.add(n.id);
        return next;
      });
      return;
    }
    setSelected((prev) => (prev === n.id ? null : n.id));
  };

  const selectedNode = selected ? nodes.find((n) => n.id === selected) : null;
  const SelectedIcon = selectedNode ? ICONS[selectedNode.icon] ?? Brain : Brain;

  return (
    <div className="mx-auto w-full max-w-7xl backdrop-blur-[2px]">
      {isMobile && (
        <p className="mb-4 px-4 text-center text-sm text-zinc-400">
          Tap a category to see its skills • Tap a skill for details
        </p>
      )}

      <div
        ref={containerRef}
        className={`relative overflow-visible p-4 ${
          isMobile
            ? "mb-8 mt-4 h-[420px]"
            : "mb-32 mt-16 min-h-[400px] sm:left-[2.4vh] sm:mb-40 sm:mt-20 sm:min-h-[500px] md:-left-[4.2vh] lg:mb-52 lg:mt-28 lg:min-h-[600px] lg:p-10"
        }`}
      >
        {/* connector lines */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {lines.map((l, i) => (
            <line
              key={`${l.from}-${l.to}`}
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke="#52525b"
              strokeOpacity={0.4}
              strokeWidth={isMobile ? 1 : 1.5}
              pathLength={1}
              strokeDasharray={1}
              style={{
                strokeDashoffset: inView ? 0 : 1,
                opacity: inView ? 1 : 0,
                transition: `stroke-dashoffset 1s ease ${0.3 + 0.05 * i}s, opacity 0.5s ease ${0.3 + 0.05 * i}s`,
              }}
            />
          ))}
        </svg>

        {/* skill nodes */}
        {visibleNodes.map((n, i) => {
          const Icon = ICONS[n.icon] ?? Brain;
          const isMe = n.id === "me";
          const isRoot = Boolean(n.isBranchRoot);
          const active = selected === n.id;
          const expandedBranch = expanded.has(n.id);
          const pos = isMobile ? (MOBILE_POS[n.id] ?? n.position) : n.position;
          return (
            <button
              key={n.id}
              ref={(el) => {
                nodeRefs.current[n.id] = el;
              }}
              type="button"
              onClick={() => onNodeClick(n)}
              aria-label={`${n.name} - Level ${n.level}/10. ${n.description}`}
              aria-expanded={isMobile && isRoot ? expandedBranch : undefined}
              className="group absolute cursor-pointer touch-manipulation rounded-full focus:outline-none"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                zIndex: active ? 20 : isMe ? 15 : 10,
                opacity: inView ? 1 : 0,
                transform: `translate(-50%, -50%) scale(${inView ? 1 : 0.8})`,
                transition: `opacity 0.5s ease ${0.2 + 0.08 * i}s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${0.2 + 0.08 * i}s`,
              }}
            >
              <div className="relative">
                <div
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110 group-active:scale-95 sm:h-14 sm:w-14 lg:h-16 lg:w-16 ${
                    isMe
                      ? "border-2 border-white bg-zinc-100 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                      : isRoot
                        ? "border border-zinc-700 bg-black group-hover:border-zinc-500"
                        : "border border-zinc-800 bg-black group-hover:border-zinc-500"
                  } ${active ? "bg-zinc-800 ring-1 ring-white/50" : ""}`}
                >
                  <Icon
                    className={`${isMobile ? "h-5 w-5" : "h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7"} ${
                      isMe
                        ? "text-black"
                        : active
                          ? "text-white"
                          : isRoot
                            ? "text-zinc-100"
                            : "text-zinc-500 group-hover:text-zinc-300"
                    } transition-all duration-300`}
                    strokeWidth={1.5}
                  />
                </div>

                {isMobile && isRoot && (
                  <span className="absolute -right-1 -top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm">
                    {expandedBranch ? (
                      <Check className="h-3 w-3 text-black" />
                    ) : (
                      <ChevronRight className="h-3 w-3 text-black" />
                    )}
                  </span>
                )}

                <div className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 select-none whitespace-nowrap">
                  <span
                    className={`rounded-sm bg-black/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest backdrop-blur-sm transition-colors duration-300 sm:text-xs ${
                      isMe
                        ? "font-bold text-white"
                        : active
                          ? "text-white"
                          : "text-zinc-400 group-hover:text-zinc-200"
                      }`}
                  >
                    {n.name}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Phone skill list for expanded categories */}
      {isMobile && expanded.size > 0 && (
        <div className="mb-16 space-y-8 px-5">
          {nodes
            .filter((n) => n.isBranchRoot && expanded.has(n.id))
            .map((root) => {
              const branchSkills = nodes.filter((n) => branchOf(n) === root.id);
              return (
                <div key={root.id}>
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                    {root.name}
                  </p>
                  <div className="flex flex-col gap-2">
                    {branchSkills.map((n) => {
                      const SkillIcon = ICONS[n.icon] ?? Brain;
                      const active = selected === n.id;
                      return (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => setSelected((prev) => (prev === n.id ? null : n.id))}
                          className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                            active
                              ? "border-zinc-500 bg-zinc-900"
                              : "border-zinc-800 bg-black/50 hover:border-zinc-600 active:bg-zinc-900"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <SkillIcon className="h-4 w-4 text-zinc-300" strokeWidth={1.5} />
                            <span className="text-sm text-zinc-200">{n.name}</span>
                          </span>
                          <span className="font-mono text-[10px] text-zinc-500">{n.level}/10</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* skill detail card */}
      {selectedNode && (
        <div
          key={selectedNode.id}
          className="skill-card fixed bottom-6 left-6 right-6 z-50 mx-auto sm:bottom-10 sm:left-auto sm:right-10 sm:mx-0 sm:w-96"
          role="dialog"
          aria-labelledby="skill-title"
          aria-describedby="skill-description"
          onMouseEnter={armClose}
          onTouchStart={armClose}
        >
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/95 p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            <div className="pointer-events-none absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 p-12 blur-[60px]" />
            <div
              key={selectedNode.id}
              className="skill-card-bar absolute left-0 top-0 h-[2px] bg-zinc-600 shadow-[0_0_10px_rgba(255,255,255,0.2)]"
              style={{ animationDuration: isMobile ? "8s" : "12s" }}
            />
            <div className="relative flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-white shadow-inner">
                    <SelectedIcon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 id="skill-title" className="font-display text-lg uppercase leading-none tracking-wide text-white">
                    {selectedNode.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close skill details"
                  className="rounded-full p-1 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <p id="skill-description" className="text-sm leading-relaxed text-zinc-400">
                  {selectedNode.description}
                </p>
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                    <span>Proficiency</span>
                    <span>{selectedNode.level} / 10</span>
                  </div>
                  <div className="flex h-1 gap-1">
                    {Array.from({ length: 10 }).map((_, si) => (
                      <div
                        key={si}
                        className={`flex-1 rounded-full ${
                          si < selectedNode.level
                            ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.3)]"
                            : "bg-zinc-800"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
