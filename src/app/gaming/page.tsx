import type { Metadata } from "next";
import { ArrowUpRight, Sparkles, Terminal } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteParticles from "@/components/SiteParticles";
import Reveal from "@/components/Reveal";
import BlurText from "@/components/BlurText";
import SkillTree from "@/components/SkillTree";
import { GameCards, InventoryCards } from "@/components/GamingSections";
import KonamiEgg from "@/components/KonamiEgg";
import { gaming } from "@/data/content";

export const metadata: Metadata = {
  title: "Gaming",
  description:
    "Games I play and what they taught me about patience, teamwork, design, and resilience — Parth Patil.",
};

export default function GamingPage() {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white/20 selection:text-white">
      <SiteHeader />

      <SiteParticles />

      <div className="relative z-10">
        {/* Hero */}
        <section className="relative flex min-h-[85vh] flex-col justify-center px-4 pt-28 sm:px-6 lg:px-8">
          <div className="page-enter mx-auto w-full max-w-5xl">
            <div className="mb-10 mt-8 flex w-full select-none flex-col sm:mb-16">
              <div className="flex justify-start">
                <BlurText
                  as="h1"
                  text={gaming.titleWords[0]}
                  startDelay={250}
                  className="z-10 flex flex-wrap font-display text-7xl font-bold leading-[0.85] tracking-tighter text-white sm:text-8xl md:text-[9rem] lg:text-[11rem]"
                />
              </div>
              <div className="relative z-20 mt-4 flex items-start justify-end sm:-mt-8 md:mt-6">
                <span className="mr-3 mt-4 cursor-default font-mono text-xs tracking-[0.3em] text-zinc-500 sm:mr-8 sm:text-sm md:mr-12 md:mt-10 md:text-base">
                  [ &amp; ]
                </span>
                <BlurText
                  as="h1"
                  text={gaming.titleWords[2]}
                  startDelay={650}
                  className="z-30 flex flex-wrap font-display text-7xl font-bold leading-[0.85] tracking-tighter text-white drop-shadow-[0_20px_30px_rgba(255,255,255,0.05)] sm:text-8xl md:text-[9rem] lg:text-[11rem]"
                />
              </div>
            </div>
            <Reveal delay={800} className="flex w-full justify-end">
              <div className="relative z-10 mx-0 max-w-xl border-l border-white/10 pl-6 text-left sm:pl-8">
                <p className="text-lg font-light leading-relaxed text-zinc-300 drop-shadow-md sm:text-xl">
                  {gaming.heroLines[0]}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Skill tree */}
        <section className="relative px-4">
          <div className="h-10 sm:h-24" aria-hidden="true" />
          <Reveal className="relative z-10 mx-auto max-w-2xl px-4 text-center">
            <p className="text-lg font-light leading-relaxed text-zinc-300 drop-shadow-md sm:text-xl">
              {gaming.heroLines[1]}
            </p>
          </Reveal>
          <div className="h-6 sm:h-20" aria-hidden="true" />
          <SkillTree />
        </section>

        {/* The Source Material */}
        <section className="relative px-4">
          <div className="h-12 sm:h-48" aria-hidden="true" />
          <Reveal>
            <h2 className="relative z-10 mb-10 text-center font-display text-3xl text-white sm:mb-14 sm:text-4xl md:text-5xl">
              The Source Material
            </h2>
            <p className="relative z-10 mx-auto max-w-2xl px-4 text-center text-lg font-light leading-relaxed text-zinc-300 drop-shadow-md sm:text-xl">
              {gaming.sourceMaterialIntro}
            </p>
          </Reveal>
          <div className="h-10 sm:h-28" aria-hidden="true" />
          <div className="mb-10 text-center text-sm italic tracking-wider text-zinc-500 sm:mb-20">
            <span className="lg:hidden">EACH CARD HOLDS ITS LESSONS</span>
            <span className="hidden lg:inline">HOVER CARDS TO REVEAL</span>
          </div>
          <GameCards />
        </section>

        {/* Inventory */}
        <section className="relative px-4">
          <div className="h-16 sm:h-64" aria-hidden="true" />
          <Reveal>
            <h2 className="relative z-10 mb-8 text-center font-display text-3xl text-white sm:mb-10 sm:text-4xl md:text-5xl">
              The Inventory
            </h2>
            <p className="relative z-10 mx-auto max-w-2xl px-4 text-center text-lg font-light leading-relaxed text-zinc-300 drop-shadow-md sm:text-xl">
              {gaming.inventoryIntro}
            </p>
          </Reveal>
          <div className="h-10 sm:h-24" aria-hidden="true" />
          <InventoryCards />
        </section>

        {/* Why these lessons matter */}
        <section className="relative px-4">
          <div className="h-12 sm:h-48" aria-hidden="true" />
          <div className="mx-auto max-w-5xl px-0 py-12 sm:px-6 sm:py-16">
            <Reveal className="mb-14 text-center">
              <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-zinc-800 bg-black/50 px-3 py-1 font-mono text-[10px] text-zinc-500 backdrop-blur-sm sm:text-xs">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500" />
                {gaming.whyMatter.badge}
              </div>
              <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {gaming.whyMatter.titleA}{" "}
                <span className="bg-gradient-to-r from-zinc-600 to-zinc-300 bg-clip-text text-transparent">
                  {gaming.whyMatter.titleB}
                </span>
              </h2>
              <p className="mx-auto max-w-lg text-sm text-zinc-500 sm:text-base">{gaming.whyMatter.subtitle}</p>
            </Reveal>

            <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
              {gaming.whyMatter.cards.map((card, i) => {
                const color =
                  card.color === "blue"
                    ? {
                        border: "border-sky-500/30",
                        corner: "border-sky-500/40",
                        text: "text-sky-400",
                        bg: "bg-sky-500/5 group-hover:bg-sky-500/10",
                        icon: <ArrowUpRight className="h-5 w-5 text-sky-400" />,
                      }
                    : {
                        border: "border-emerald-500/30",
                        corner: "border-emerald-500/40",
                        text: "text-emerald-400",
                        bg: "bg-emerald-500/5 group-hover:bg-emerald-500/10",
                        icon: <Sparkles className="h-5 w-5 text-emerald-400" />,
                      };
                return (
                  <Reveal key={card.code} delay={i * 120}>
                    <div className="group relative h-full overflow-hidden">
                      <div className={`absolute inset-0 border bg-black/40 backdrop-blur-sm ${color.border} opacity-60`} />
                      <span className={`absolute left-0 top-0 h-2 w-2 border-l border-t ${color.corner}`} />
                      <span className={`absolute right-0 top-0 h-2 w-2 border-r border-t ${color.corner}`} />
                      <span className={`absolute bottom-0 left-0 h-2 w-2 border-b border-l ${color.corner}`} />
                      <span className={`absolute bottom-0 right-0 h-2 w-2 border-b border-r ${color.corner}`} />
                      <div className={`relative flex h-full flex-col p-6 transition-colors duration-500 sm:p-8 ${color.bg}`}>
                        <div className="mb-6 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {color.icon}
                            <span className={`font-mono text-xs tracking-widest ${color.text}`}>{card.code}</span>
                          </div>
                          <span className="font-mono text-xs text-zinc-600">ID_::0{i + 1}</span>
                        </div>
                        <h3 className="mb-4 text-xl font-bold text-white">{card.title}</h3>
                        <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">{card.text}</p>
                        <div className="bg-cyber-scanline pointer-events-none absolute inset-0 opacity-[0.04]" />
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={120} className="relative mx-auto max-w-3xl">
              <div className="overflow-hidden rounded-lg border border-zinc-800 bg-black/60 backdrop-blur-xl">
                <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900/50 px-4 py-2.5">
                  <Terminal className="h-3 w-3 text-zinc-500" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    {gaming.reflections.path}
                  </span>
                </div>
                <div className="p-5 font-mono text-sm leading-relaxed text-zinc-300 sm:p-6 sm:text-base">
                  <p>
                    <span className="mr-2 text-green-500">➜</span>
                    <span className="text-sky-400">cat</span> summary.txt
                  </p>
                  <p className="mt-4 italic text-zinc-400">&quot;{gaming.reflections.quote}&quot;</p>
                  <div className="mt-6 select-none border-t border-zinc-800 pt-4 text-xs opacity-30 text-zinc-600">
                    <span className="text-zinc-700"># TODO: remove secret code logic</span>
                    <br />
                    <span className="text-zinc-700"># sequence: </span>
                    <span className="font-bold">{gaming.reflections.secret}</span>
                  </div>
                  <span className="mt-2 inline-block h-4 w-2 animate-blink bg-green-500 align-middle" />
                </div>
              </div>
            </Reveal>
          </div>
          <div className="h-16 sm:h-56" aria-hidden="true" />
        </section>
      </div>

      <KonamiEgg />
      <SiteFooter />
    </div>
  );
}
