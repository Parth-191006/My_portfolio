import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteParticles from "@/components/SiteParticles";
import Reveal from "@/components/Reveal";
import BlurText from "@/components/BlurText";
import CountUp from "@/components/CountUp";
import SpotlightCard from "@/components/SpotlightCard";
import type { Project } from "@/data/content";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Parth Patil: web apps, mobile apps, and AI tools built with TypeScript, React, Node.js, Express, and PostgreSQL.",
};

function dateTime(p: Project) {
  return p.date.slice(0, 10);
}

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const hero = featured[0];
  const side = featured.slice(1);
  const rest = projects.filter((p) => !p.featured);

  return (
    <div className="relative min-h-screen bg-black">
      <div className="relative min-h-screen overflow-hidden bg-black pb-16">
        <SiteParticles />

        <SiteHeader />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-20 px-6 pb-16 pt-28 md:pt-36 lg:px-8">
          {/* Header */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <BlurText
                as="h1"
                text="Projects"
                delay={70}
                startDelay={100}
                className="text-edge-outline flex flex-wrap font-display text-6xl tracking-tight text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.15)] sm:text-8xl"
              />
              <div className="mt-5 h-1 flex-1 bg-gradient-to-r from-transparent via-white/[0.2] to-transparent" />
              <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-zinc-400">
                Web apps, mobile apps, and AI tools from my GitHub. Each project starts with one real problem I
                wanted to solve.
              </p>
            </div>

            <Reveal delay={300} className="flex shrink-0 gap-6">
              <div className="flex flex-col items-center gap-1 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-4 backdrop-blur-sm">
                <CountUp value={projects.length} className="font-display text-3xl font-bold text-white" />
                <span className="text-xs uppercase tracking-widest text-zinc-500">Projects</span>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-4 backdrop-blur-sm">
                <CountUp value={3} className="font-display text-3xl font-bold text-white" />
                <span className="text-xs uppercase tracking-widest text-zinc-500">Mobile apps</span>
              </div>
            </Reveal>
          </div>

          {/* Featured */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
            <Reveal className="relative lg:col-span-3">
              <Link href={`/projects/${hero.slug}`} className="block h-full">
                <SpotlightCard className="h-full">
                  <article className="relative flex h-full min-h-[380px] w-full flex-col justify-between overflow-hidden rounded-2xl p-8 md:p-12">
                    <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
                    <div className="relative mb-auto flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                        <span className="h-1 w-1 animate-pulse rounded-full bg-accent" />
                        Featured
                      </span>
                      <span className="h-1" />
                    </div>
                    <div className="relative mt-10">
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
                        {hero.role}
                      </p>
                      <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-zinc-200 sm:text-5xl">
                        {hero.cardTitle}
                      </h2>
                      <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300 sm:text-base">
                        {hero.tagline}
                      </p>
                    </div>
                    <div className="relative mt-8 flex items-center justify-between border-t border-white/[0.06] pt-6">
                      <span className="font-mono text-xs text-zinc-600">{hero.dateLabel}</span>
                      <span className="flex items-center gap-2 text-sm font-medium tracking-wide text-zinc-400 transition-colors group-hover:text-white">
                        View project
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </article>
                </SpotlightCard>
              </Link>
            </Reveal>

            <div className="flex flex-col gap-6 lg:col-span-2">
              {side.map((p, i) => (
                <Reveal key={p.slug} delay={120 + i * 110} className="block flex-1">
                  <Link href={`/projects/${p.slug}`} className="block h-full">
                    <SpotlightCard className="h-full">
                      <article className="flex h-full min-h-[200px] w-full flex-col justify-between p-6 text-left md:p-7">
                        <div className="mb-5 flex items-start justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                            <time dateTime={dateTime(p)}>{p.dateLabel}</time>
                          </span>
                          <span />
                        </div>
                        <div className="flex-1">
                          <h2 className="font-display text-lg font-semibold leading-snug tracking-tight text-zinc-100 transition-colors duration-200 group-hover:text-white">
                            {p.cardTitle}
                          </h2>
                          <p className="mt-2.5 line-clamp-2 text-sm font-light leading-relaxed text-zinc-500 transition-colors duration-200 group-hover:text-zinc-400">
                            {p.tagline}
                          </p>
                        </div>
                        <div className="mt-5 flex justify-end">
                          <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-zinc-600 transition-colors group-hover:text-zinc-300">
                            View
                            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
                          </span>
                        </div>
                      </article>
                    </SpotlightCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* All work divider */}
          <div className="flex items-center gap-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.3] to-transparent" />
            <div className="flex items-center gap-2 text-zinc-600">
              <Layers className="h-3.5 w-3.5" />
              <span className="font-mono text-xs uppercase tracking-[0.25em]">All work</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.3] to-transparent" />
          </div>

          {/* Remaining projects */}
          <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 90} className="mb-5 break-inside-avoid">
                <Link href={`/projects/${p.slug}`} className="block">
                  <SpotlightCard>
                    <article className="relative flex min-h-[200px] w-full flex-col justify-between p-6 text-left md:p-7">
                      <div className="mb-5 flex items-start justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                          <time dateTime={dateTime(p)}>{p.dateLabel}</time>
                        </span>
                        <span />
                      </div>
                      <div className="flex-1">
                        <h2 className="font-display text-lg font-semibold leading-snug tracking-tight text-zinc-100 transition-colors duration-200 group-hover:text-white">
                          {p.cardTitle}
                        </h2>
                        <p className="mt-2.5 text-sm font-light leading-relaxed text-zinc-500 transition-colors duration-200 group-hover:text-zinc-400">
                          {p.tagline}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                          {p.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-5 flex justify-end">
                        <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-zinc-600 transition-colors group-hover:text-zinc-300">
                          View
                          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
                        </span>
                      </div>
                    </article>
                  </SpotlightCard>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={120} className="mb-5 break-inside-avoid">
              <div className="flex min-h-[200px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 p-7 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">More soon</p>
                <p className="mt-2 max-w-[220px] text-sm font-light leading-relaxed text-zinc-600">
                  New experiments are on the workbench right now.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
