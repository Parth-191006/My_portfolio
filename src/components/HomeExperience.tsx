"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Code2, Gamepad2, X } from "lucide-react";
import BootLoader from "./BootLoader";
import IntroFilm from "./IntroFilm";
import AsciiWord from "./AsciiWord";
import WaveField from "./WaveField";
import SiteParticles from "./SiteParticles";
import { favoriteGames, homeHud, homeLinks, homeTyped, profile, projects, socials, technologies, toolkit } from "@/data/content";

type Theme = "mono" | "amber" | "green";
const THEMES: Theme[] = ["mono", "amber", "green"];
const THEME_LABEL: Record<Theme, string> = {
  mono: "MONOCHROME",
  amber: "AMBER_RETRO",
  green: "MATRIX_GREEN",
};
const THEME_ALIASES: Record<string, Theme> = {
  mono: "mono",
  monochrome: "mono",
  amber: "amber",
  amber_retro: "amber",
  retro: "amber",
  green: "green",
  matrix: "green",
  matrix_green: "green",
};

const GLITCH_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>";

function GlitchText({ text, active, enabled }: { text: string; active: boolean; enabled: boolean }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!enabled || !active) {
      setDisplay(text);
      return;
    }
    let tick = 0;
    const id = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < (tick / 8) * text.length ? ch : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]))
          .join("")
      );
      tick += 1;
      if (tick >= 8) {
        window.clearInterval(id);
        setDisplay(text);
      }
    }, 30);
    return () => {
      window.clearInterval(id);
      setDisplay(text);
    };
  }, [active, enabled, text]);

  return <span className="inline-block whitespace-pre">{display}</span>;
}

type TermLine = { kind: "in" | "out" | "accent" | "dim" | "ok"; text: string };

export default function HomeExperience() {
  const router = useRouter();
  const [showFilm, setShowFilm] = useState(true);
  const [filmFading, setFilmFading] = useState(false);
  const [entered, setEntered] = useState(false);
  const [theme, setTheme] = useState<Theme>("mono");
  const [glitch, setGlitch] = useState(true);
  const [hovered, setHovered] = useState<string | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [lines, setLines] = useState<TermLine[]>([]);
  const [input, setInput] = useState("");
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);

  // ----- start film (plays on every load, like the reference) -----
  useEffect(() => {
    const fade = window.setTimeout(() => {
      setFilmFading(true);
      setEntered(true);
    }, 3000);
    const hide = window.setTimeout(() => setShowFilm(false), 3800);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(hide);
    };
  }, []);

  // ----- preferences -----
  useEffect(() => {
    try {
      const t = localStorage.getItem("am-theme") as Theme | null;
      if (t && (THEMES as string[]).includes(t)) {
        setTheme(t);
        document.documentElement.setAttribute("data-theme", t);
      }
      const g = localStorage.getItem("am-glitch");
      if (g === "off") {
        setGlitch(false);
        document.documentElement.classList.remove("glitch-on");
      }
    } catch {}
  }, []);

  const applyTheme = useCallback((t: Theme) => {
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem("am-theme", t);
    } catch {}
  }, []);

  const cycleTheme = () => {
    const next = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    applyTheme(next);
  };

  const toggleGlitch = () => {
    setGlitch((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("glitch-on", next);
      try {
        localStorage.setItem("am-glitch", next ? "on" : "off");
      } catch {}
      return next;
    });
  };

  // ----- terminal -----
  const welcomeLines = useMemo<TermLine[]>(
    () => [
      { kind: "dim", text: `${profile.name} — interactive shell (${profile.role})` },
      { kind: "dim", text: "Type 'help' for commands. Esc or Ctrl + ` closes this panel." },
    ],
    []
  );

  const openTerminal = useCallback(() => {
    setLines(welcomeLines);
    setTerminalOpen(true);
  }, [welcomeLines]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "`" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setTerminalOpen((v) => {
          if (!v) {
            setLines(welcomeLines);
            return true;
          }
          return false;
        });
      } else if (e.key === "Escape") {
        setTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [welcomeLines]);

  useEffect(() => {
    if (terminalOpen) {
      const id = window.setTimeout(() => terminalInputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [terminalOpen]);

  useEffect(() => {
    terminalBodyRef.current?.scrollTo({ top: terminalBodyRef.current.scrollHeight });
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    const [name, ...rest] = cmd.split(/\s+/);
    const low = (name || "").toLowerCase();
    const arg = rest.join(" ").trim().toLowerCase();
    const push = (out: TermLine[]) => setLines((prev) => [...prev, { kind: "in", text: cmd }, ...out]);

    if (!low) {
      setLines((prev) => [...prev]);
      return;
    }

    switch (low) {
      case "help":
        push([
          { kind: "out", text: "Available commands:" },
          { kind: "out", text: "  whoami        who is behind this site" },
          { kind: "out", text: "  skills        core stack and tools" },
          { kind: "out", text: "  projects      project list" },
          { kind: "out", text: "  open <slug>   go to a page or project (e.g. open about)" },
          { kind: "out", text: "  gaming        games that shaped how I work" },
          { kind: "out", text: "  contact       ways to reach me" },
          { kind: "out", text: "  theme [name]  monochrome | amber | green" },
          { kind: "out", text: "  glitch        toggle the glitch effect" },
          { kind: "out", text: "  clear         wipe the screen" },
          { kind: "out", text: "  exit          close the terminal" },
        ]);
        break;
      case "whoami":
      case "about":
        push([
          { kind: "ok", text: `${profile.name} — ${profile.role}` },
          { kind: "out", text: profile.metaDescription },
          { kind: "dim", text: `base: ${profile.location}` },
        ]);
        break;
      case "skills":
        push([
          { kind: "out", text: `Core: ${technologies.map((t) => t.name).join(", ")}` },
          { kind: "out", text: `Toolkit: ${toolkit.join(", ")}` },
        ]);
        break;
      case "projects":
        push(
          projects.map((p) => ({
            kind: "out" as const,
            text: `  ${p.slug.padEnd(12)} ${p.tagline}`,
          }))
        );
        push([{ kind: "dim", text: `Tip: 'open ${projects[0]?.slug ?? "projects"}' opens the project page.` }]);
        break;
      case "open": {
        if (!arg) {
          push([{ kind: "dim", text: "Which page? Try: open about, open projects" + (projects[0] ? `, open ${projects[0].slug}` : "") }]);
          break;
        }
        const clean = arg.replace(/^\//, "").replace(/\s+/g, "-");
        const pages = ["about", "projects", "gaming", "hobbies", "guestbook", "blog", "contact", "resume", ""];
        const project = projects.find((p) => p.slug === clean || p.title.toLowerCase() === arg);
        if (pages.includes(clean)) {
          setTerminalOpen(false);
          router.push(`/${clean}`);
        } else if (project) {
          setTerminalOpen(false);
          router.push(`/projects/${project.slug}`);
        } else {
          push([{ kind: "out", text: `No page named '${arg}'. Try: about, projects, gaming, contact, resume.` }]);
        }
        break;
      }
      case "gaming":
      case "games":
        push([
          { kind: "out", text: `Favourites: ${favoriteGames.join(", ")}` },
          { kind: "dim", text: "Open the gaming page for lessons from each one." },
        ]);
        break;
      case "contact":
      case "socials":
        push([
          { kind: "out", text: `email    ${profile.email}` },
          ...socials.filter((s) => s.icon !== "mail").map((s) => ({ kind: "out" as const, text: `${s.label.toLowerCase().padEnd(8)} ${s.href}` })),
        ]);
        break;
      case "resume":
        push([{ kind: "out", text: "Resume: open /resume — or run 'open resume'." }]);
        break;
      case "theme": {
        if (!arg) {
          push([{ kind: "out", text: `Current theme: ${THEME_LABEL[theme]}. Options: monochrome, amber, green.` }]);
        } else if (THEME_ALIASES[arg]) {
          const next = THEME_ALIASES[arg];
          applyTheme(next);
          push([{ kind: "ok", text: `Theme set to ${THEME_LABEL[next]}.` }]);
        } else {
          push([{ kind: "out", text: "Unknown theme. Choose monochrome, amber or green." }]);
        }
        break;
      }
      case "glitch":
        toggleGlitch();
        push([{ kind: "ok", text: `Glitch effect ${glitch ? "OFF" : "ON"}.` }]);
        break;
      case "clear":
        setLines([]);
        break;
      case "date":
        push([{ kind: "out", text: new Date().toString() }]);
        break;
      case "ls":
        push([{ kind: "out", text: "about  projects  gaming  hobbies  guestbook  blog  contact  resume" }]);
        break;
      case "sudo":
        push([{ kind: "out", text: "Nice try. Permission denied, politely." }]);
        break;
      case "exit":
        setTerminalOpen(false);
        break;
      default:
        push([{ kind: "out", text: `command not found: ${name}. Type 'help' to see what works.` }]);
    }
  };

  const onTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <main className="relative flex h-screen w-full flex-col justify-center overflow-hidden bg-black p-4 font-mono text-white selection:bg-white selection:text-black sm:p-8 md:justify-end md:p-16 lg:p-24">
      {/* ---------- Start film + boot loader ---------- */}
      {showFilm && (
        <IntroFilm
          className={
            filmFading ? "opacity-0 transition-opacity duration-[800ms] ease-in-out" : "opacity-100"
          }
        />
      )}
      <BootLoader />

      {/* ---------- Backdrop layers ---------- */}
      <div className="absolute inset-0 z-0">
        {entered && <WaveField theme={theme} className="h-full w-full" />}
      </div>
      <SiteParticles className="absolute inset-0 z-[1]" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-cyber-scanline opacity-30 mix-blend-overlay animate-scanline" />

      {/* Giant ASCII ghost word */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-0 hidden h-[600px] w-full -translate-x-1/2 -translate-y-1/2 opacity-20 mix-blend-screen transition-colors duration-1000 xl:flex"
      >
        {entered && <AsciiWord text="DEV" theme={theme} />}
      </div>

      {/* ---------- Main content ---------- */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-12 lg:flex-row lg:gap-8 ${
          entered ? "animate-fade-in" : "opacity-0"
        }`}
      >
        {/* Left column */}
        <div className="flex w-full flex-col items-start lg:w-[55%] xl:w-1/2">
          <div className="mb-4 hidden flex-col items-start space-y-1 text-[10px] uppercase tracking-widest text-zinc-500 sm:flex md:mb-8 md:text-xs">
            {homeTyped.map((line) => (
              <p
                key={line.text}
                className="overflow-hidden whitespace-nowrap"
                style={{ animation: `type-in ${line.dur} steps(30,end) ${line.delay} forwards`, width: 0 }}
              >
                &gt; {line.text} {line.result && <span className="text-accent">{line.result}</span>}
              </p>
            ))}
          </div>

          <div className="group relative -ml-1 mb-8 flex h-32 w-full cursor-none select-none items-center md:-ml-2 md:mb-12 md:h-56 lg:h-72">
            <div className="pointer-events-none absolute inset-0 z-0 flex scale-90 items-center justify-center opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] delay-75 group-hover:scale-100 group-hover:opacity-100">
              <span className="whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.4em] text-white opacity-50 sm:text-sm md:text-xl md:tracking-[0.6em]">
                {profile.tagline}
              </span>
            </div>
            <h1
              aria-label={`${profile.firstName} ${profile.lastName}`}
              className="relative z-10 flex flex-col items-start font-sans text-5xl font-bold uppercase leading-[0.85] tracking-tighter text-[color:var(--hero-text)] sm:text-7xl md:text-8xl lg:text-[9rem]"
            >
              <span className="block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-6 md:group-hover:-translate-y-10">
                {profile.firstName}
              </span>
              <span className="block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-6 md:group-hover:translate-y-10">
                {profile.lastName}
              </span>
            </h1>
          </div>

          <nav className="flex flex-col space-y-2 md:space-y-4" aria-label="Sections">
            {homeLinks.map((link) => {
              const active = hovered === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHovered(link.href)}
                  onMouseLeave={() => setHovered(null)}
                  className="group flex w-fit cursor-none items-center"
                >
                  <span
                    className={`flex h-8 items-center text-sm font-bold uppercase tracking-widest transition-none md:text-xl lg:text-2xl ${
                      active ? "text-accent" : "text-zinc-500"
                    }`}
                  >
                    <span className="inline-block w-6 font-mono text-[10px] tracking-normal md:text-xs">{active ? "> " : ""}</span>
                    <span>[{link.index}]</span>
                    <span className="w-4 md:w-5" />
                    <GlitchText text={link.label} active={active} enabled={glitch} />
                    {active && <span className="ml-3 inline-block h-5 w-3 animate-pulse bg-accent align-middle md:h-6 md:w-4" />}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right column: status card */}
        <div className="mt-12 hidden w-full justify-center opacity-0 [animation:fade-in_1s_ease-out_1s_forwards] lg:flex lg:w-[45%] lg:justify-end xl:w-1/2">
          {entered && <StatusCard ready={entered} />}
        </div>
      </div>

      {/* Top-right HUD */}
      <div
        className={`absolute right-8 top-8 z-20 flex flex-col items-end gap-2 text-right text-[9px] uppercase tracking-[0.3em] text-zinc-600 md:text-[10px] ${
          entered ? "animate-fade-in" : "opacity-0"
        }`}
      >
        <p>SYS.RDY</p>
        <div className="flex items-center justify-end">
          <span className="mr-2 h-1.5 w-1.5 animate-pulse rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
          <span className="text-accent">ONLINE</span>
        </div>
        <div className="my-2 h-px w-full bg-zinc-800" />
        <button type="button" onClick={cycleTheme} className="cursor-pointer text-right transition-colors hover:text-white">
          [ THEME: {THEME_LABEL[theme]} ]
        </button>
        <button type="button" onClick={toggleGlitch} className="cursor-pointer text-right transition-colors hover:text-white">
          [ GLITCH_FX: {glitch ? "ON" : "OFF"} ]
        </button>
      </div>

      {/* Bottom terminal trigger */}
      <button
        type="button"
        onClick={openTerminal}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 cursor-pointer whitespace-nowrap rounded border border-zinc-800 bg-black/50 px-4 py-2 font-mono text-[10px] tracking-widest text-zinc-500 backdrop-blur-sm transition-all duration-300 hover:border-green-500/50 hover:text-green-500 md:text-xs"
      >
        <span className="sm:hidden">[ OPEN_TERMINAL ]</span>
        <span className="hidden sm:inline">[ OPEN_TERMINAL: Ctrl + ` ]</span>
      </button>

      {/* Terminal overlay */}
      {terminalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label="Terminal">
          <button type="button" aria-label="Close terminal" className="absolute inset-0" onClick={() => setTerminalOpen(false)} tabIndex={-1} />
          <div className="relative flex h-[72vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-zinc-800 bg-black/95 shadow-2xl shadow-black">
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="ml-2 font-mono text-[10px] tracking-widest text-zinc-500">{profile.handle}@portfolio: ~</span>
              </div>
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                className="text-zinc-500 transition-colors hover:text-white"
                aria-label="Close terminal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div ref={terminalBodyRef} className="flex-1 space-y-1.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
              {lines.map((line, i) => (
                <p key={i} className="break-words">
                  {line.kind === "in" ? (
                    <>
                      <span className="mr-2 text-green-500">➜</span>
                      <span className="text-sky-400">~</span> <span className="text-zinc-200">{line.text}</span>
                    </>
                  ) : line.kind === "ok" ? (
                    <span className="text-accent">{line.text}</span>
                  ) : line.kind === "dim" ? (
                    <span className="text-zinc-600">{line.text}</span>
                  ) : (
                    <span className="text-zinc-400">{line.text}</span>
                  )}
                </p>
              ))}
            </div>
            <form onSubmit={onTerminalSubmit} className="flex items-center gap-2 border-t border-zinc-800 bg-zinc-950/60 px-4 py-3">
              <span className="text-green-500">➜</span>
              <span className="text-sky-400">~</span>
              <input
                ref={terminalInputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent font-mono text-xs text-zinc-100 outline-none placeholder-zinc-700 sm:text-sm"
                placeholder="type a command… (help)"
                aria-label="Terminal command"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

function useCountUp(target: number, duration: number, delay: number, start: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) {
      setValue(0);
      return;
    }
    let raf = 0;
    let begin = 0;
    const kick = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!begin) begin = now;
        const t = Math.min(1, (now - begin) / duration);
        setValue(Math.floor((1 - Math.pow(1 - t, 3)) * target));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(kick);
      cancelAnimationFrame(raf);
    };
  }, [target, duration, delay, start]);
  return value;
}

function StatBar({
  label,
  value,
  max,
  unit,
  delay,
  ready,
  color,
  tone = "github",
}: {
  label: string;
  value: number;
  max: number;
  unit: string;
  delay: number;
  ready: boolean;
  color: string;
  tone?: "github" | "steam";
}) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ready) {
      setOn(false);
      return;
    }
    const id = window.setTimeout(() => setOn(true), delay);
    return () => window.clearTimeout(id);
  }, [ready, delay]);

  const pct = Math.min((value / Math.max(max, 1)) * 100, 100);
  const steam = tone === "steam";

  return (
    <div className="group/bar relative">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span
          className="truncate pr-3 text-[10px] uppercase tracking-[0.18em]"
          style={{ color: steam ? "#9a8a78" : "#a0a0a0" }}
        >
          {label}
        </span>
        <span className="shrink-0 text-[11px] font-bold tabular-nums tracking-widest" style={{ color }}>
          {value}
          {unit}
        </span>
      </div>
      <div className="flex h-[5px] gap-[2px]">
        {Array.from({ length: 20 }).map((_, i) => {
          const active = on && i / 20 < pct / 100;
          const last = active && (i + 1) / 20 >= pct / 100;
          return (
            <div
              key={i}
              className="flex-1"
              style={{
                backgroundColor: active ? color : steam ? "#1c1812" : "#1a1a1a",
                transition: "all 300ms",
                transitionDelay: `${delay + 25 * i}ms`,
                boxShadow: last ? `0 0 6px ${color}, 0 0 2px ${color}` : "none",
                opacity: active ? (last ? 1 : 0.7) : 0.3,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function StatusCard({ ready }: { ready: boolean }) {
  const level = useCountUp(homeHud.level, 1000, 200, ready);
  const allies = useCountUp(homeHud.allies, 1200, 300, ready);
  const games = useCountUp(homeHud.games, 1400, 400, ready);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => setShown(true), 100);
    return () => window.clearTimeout(id);
  }, [ready]);

  const c = (alpha: number) => `rgb(var(--hero-rgb) / ${alpha})`;
  const topGames = homeHud.topGames.length ? homeHud.topGames : [{ name: homeHud.mostPlayed, hours: 60, max: 60 }];
  const maxHours = Math.max(...topGames.map((g) => g.max), 1);

  return (
    <div className="relative w-full max-w-sm font-mono xl:max-w-md">
      <div
        className="relative overflow-hidden border"
        style={{
          borderColor: c(0.19),
          backgroundColor: "rgba(4,4,4,0.92)",
          backdropFilter: "blur(16px)",
          boxShadow: `0 0 40px ${c(0.06)}, inset 0 0 60px rgba(0,0,0,0.5)`,
          opacity: shown ? 1 : 0,
          transform: shown ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        {/* scanline */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
          }}
        />

        {/* header */}
        <div
          className="flex items-center justify-between border-b px-4 py-2 text-[9px] uppercase tracking-[0.25em]"
          style={{ borderColor: c(0.125), backgroundColor: c(0.03) }}
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: "var(--hero-text)" }} />
            <span style={{ color: c(0.6) }}>PLAYER_STATUS</span>
          </div>
          <div className="flex items-center gap-3" style={{ color: "#444" }}>
            <span>SYS.ONLINE</span>
            <span style={{ color: c(0.38) }}>{homeHud.version}</span>
          </div>
        </div>

        {/* stats */}
        <div className="grid grid-cols-3 border-b" style={{ borderColor: c(0.08) }}>
          {[
            { label: "LEVEL", value: level },
            { label: "ALLIES", value: allies },
            { label: "GAMES", value: games },
          ].map((s, i) => (
            <div
              key={s.label}
              className="flex flex-col items-center px-2 py-4"
              style={i > 0 ? { borderLeft: `1px solid ${c(0.08)}` } : undefined}
            >
              <span className="mb-1 text-[8px] uppercase tracking-[0.3em]" style={{ color: "#666" }}>
                {s.label}
              </span>
              <span
                className="text-2xl font-bold leading-none tabular-nums"
                style={{ color: "var(--hero-text)", textShadow: `0 0 16px ${c(0.38)}` }}
              >
                {s.value}
              </span>
            </div>
          ))}
        </div>

        {/* skills + most played */}
        <div className="grid grid-cols-2">
          <div className="space-y-3 p-4" style={{ borderRight: `1px solid ${c(0.08)}` }}>
            <div className="mb-3 flex items-center gap-1.5 border-b pb-2" style={{ borderColor: "#1f1f1f" }}>
              <Code2 className="h-2.5 w-2.5" style={{ color: "var(--hero-text)", opacity: 0.7 }} />
              <span className="text-[9px] uppercase tracking-[0.25em]" style={{ color: c(0.5) }}>
                Skills
              </span>
            </div>
            {homeHud.skills.map((s, i) => (
              <StatBar
                key={s.name}
                label={s.name}
                value={s.value}
                max={100}
                unit="%"
                delay={400 + 120 * i}
                ready={ready}
                color="var(--hero-text)"
                tone="github"
              />
            ))}
            <div className="mt-2 border-t pt-3 text-[9px] tracking-[0.2em]" style={{ borderColor: "#1a1a1a", color: "#444" }}>
              EXP_W2 <span style={{ color: "var(--hero-text)" }}>{homeHud.expW2}</span>
            </div>
          </div>
          <div className="space-y-3 p-4" style={{ backgroundColor: "rgba(20,12,4,0.5)" }}>
            <div className="mb-3 flex items-center gap-1.5 border-b pb-2" style={{ borderColor: "#2a1f12" }}>
              <Gamepad2 className="h-2.5 w-2.5" style={{ color: "#e07b39", opacity: 0.7 }} />
              <span className="text-[9px] uppercase tracking-[0.25em]" style={{ color: "rgba(224,123,57,0.6)" }}>
                MOST_PLAYED
              </span>
            </div>
            {topGames.map((g, i) => (
              <StatBar
                key={g.name}
                label={g.name}
                value={g.hours}
                max={maxHours}
                unit="H"
                delay={500 + 120 * i}
                ready={ready}
                color="#e07b39"
                tone="steam"
              />
            ))}
            <div className="mt-2 truncate border-t pt-3 text-[9px] tracking-[0.2em]" style={{ borderColor: "#2a1f12", color: "#5a4a38" }}>
              Currently: <span style={{ color: "#e07b39" }}>{homeHud.playing}</span>
            </div>
          </div>
        </div>

        {/* footer */}
        <div
          className="flex items-center justify-between overflow-hidden border-t px-4 py-2 text-[8px] uppercase tracking-[0.25em]"
          style={{ borderColor: c(0.08), color: "#555" }}
        >
          <span>GUILD: {homeHud.guild}</span>
          <div className="flex items-center gap-1">
            <span className="h-1 w-1 animate-ping rounded-full" style={{ backgroundColor: "var(--hero-text)", opacity: 0.5 }} />
            <span style={{ color: c(0.25) }}>LIVE</span>
          </div>
        </div>

        {/* corner brackets */}
        {[
          "left-0 top-0 border-l border-t",
          "right-0 top-0 border-r border-t",
          "bottom-0 left-0 border-b border-l",
          "bottom-0 right-0 border-b border-r",
        ].map((pos) => (
          <div key={pos} className={`pointer-events-none absolute h-4 w-4 ${pos}`} style={{ borderColor: "var(--hero-text)" }} />
        ))}
      </div>
    </div>
  );
}
