import Image from "next/image";
import {
  BookOpen,
  Car,
  Crosshair,
  Flame,
  Gamepad2,
  Heart,
  Pickaxe,
  Shield,
  Swords,
  Target,
  Zap,
} from "lucide-react";
import { gaming } from "@/data/content";
import Reveal from "./Reveal";

const ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  sword: Swords,
  flame: Flame,
  crosshair: Crosshair,
  pickaxe: Pickaxe,
  book: BookOpen,
  car: Car,
  target: Target,
  palette: Target,
  brain: Gamepad2,
  shield: Shield,
  heart: Heart,
  zap: Zap,
};

const TINTS: Record<string, { icon: string; border: string; glow: string; text: string }> = {
  violet: {
    icon: "from-violet-500/20 to-indigo-500/10 border-violet-500/30 text-violet-300",
    border: "group-hover:border-violet-400/40",
    glow: "from-violet-500/[0.12] via-transparent to-transparent",
    text: "text-violet-300",
  },
  amber: {
    icon: "from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-300",
    border: "group-hover:border-amber-400/40",
    glow: "from-amber-500/[0.12] via-transparent to-transparent",
    text: "text-amber-300",
  },
  rose: {
    icon: "from-rose-500/20 to-pink-500/10 border-rose-500/30 text-rose-300",
    border: "group-hover:border-rose-400/40",
    glow: "from-rose-500/[0.12] via-transparent to-transparent",
    text: "text-rose-300",
  },
  emerald: {
    icon: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-300",
    border: "group-hover:border-emerald-400/40",
    glow: "from-emerald-500/[0.12] via-transparent to-transparent",
    text: "text-emerald-300",
  },
  sky: {
    icon: "from-sky-500/20 to-blue-600/10 border-sky-500/30 text-sky-300",
    border: "group-hover:border-sky-400/40",
    glow: "from-sky-500/[0.12] via-transparent to-transparent",
    text: "text-sky-300",
  },
  teal: {
    icon: "from-teal-500/20 to-cyan-500/10 border-teal-500/30 text-teal-300",
    border: "group-hover:border-teal-400/40",
    glow: "from-teal-500/[0.12] via-transparent to-transparent",
    text: "text-teal-300",
  },
};

export function GameCards() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 lg:gap-12">
      {gaming.gameCards.map((game, i) => {
        const tint = TINTS[game.tint] ?? TINTS.violet;
        const shift = i % 4 === 0 || i % 4 === 2 ? "lg:translate-y-12" : "lg:-translate-y-12";
        return (
          <Reveal
            key={game.title}
            delay={i * 100}
            y={30}
            duration={700}
            easing="cubic-bezier(0.22, 1, 0.36, 1)"
            threshold={0.05}
            className={shift}
          >
            <div className="group relative h-full min-h-[220px] w-full">
              <div
                className={`relative z-10 flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-md transition-all duration-500 sm:p-8 lg:bg-zinc-900/20 lg:group-hover:bg-zinc-900/80 ${tint.border}`}
              >
                {/* hover atmosphere */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tint.glow} opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100`}
                />
                <div className="bg-cyber-scanline pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-30" />
                <div className="pointer-events-none absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-700 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  archive_clip_0{i + 1}.mp4
                </div>

                <div className="relative">
                  <div className="mb-6 flex items-center gap-4">
                    <div
                      className={`flex h-12 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-800 p-1.5 transition-all duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-14 sm:w-28 ${
                        game.logoOnLight ? "bg-zinc-100" : "bg-black/50"
                      }`}
                    >
                      <Image
                        src={game.logo}
                        alt={`${game.title} logo`}
                        width={160}
                        height={72}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium tracking-wide text-zinc-200 transition-colors group-hover:text-white sm:text-xl">
                        {game.title}
                      </h3>
                      <div className={`mt-2 h-px w-8 bg-zinc-700 transition-all duration-500 group-hover:w-full ${tint.text} group-hover:opacity-60`} />
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {game.lessons.map((lesson) => {
                      const [head, ...rest] = lesson.split(": ");
                      return (
                        <li key={lesson} className="group/item flex items-start gap-3">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full border border-zinc-500 transition-all duration-300 lg:border-zinc-600 lg:group-hover/item:border-zinc-300 lg:group-hover/item:bg-zinc-300" />
                          <span className="text-sm leading-relaxed text-zinc-300 transition-colors duration-300 lg:text-zinc-500 lg:group-hover:text-zinc-300">
                            <span className="font-medium text-zinc-200 lg:text-zinc-400 lg:group-hover:text-zinc-200">{head}:</span>{" "}
                            {rest.join(": ")}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export function InventoryCards() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {gaming.inventory.map((item, i) => {
        return (
          <Reveal
            key={item.name}
            delay={i * 100}
            y={20}
            duration={700}
            easing="cubic-bezier(0.22, 1, 0.36, 1)"
            threshold={0.05}
            className="h-full"
          >
            <div className="group relative h-full overflow-hidden border border-zinc-900 bg-black/40 p-6 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-950/70">
            <div className="bg-cyber-scanline pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-20" />
            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-3">
                <div
                  className={`flex h-9 w-16 shrink-0 items-center justify-center overflow-hidden border border-zinc-800 p-1 transition-colors group-hover:border-zinc-600 ${
                    item.logoOnLight ? "bg-zinc-100" : "bg-black"
                  }`}
                >
                  <Image
                    src={item.logo}
                    alt={`${item.name} logo`}
                    width={128}
                    height={56}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="text-sm font-medium uppercase tracking-widest text-zinc-400 transition-colors group-hover:text-white">
                  {item.name}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-zinc-700/60 bg-zinc-900/70 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-400 transition-colors group-hover:border-zinc-600 group-hover:text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
