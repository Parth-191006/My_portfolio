import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import TechGrid from "@/components/TechGrid";
import Marquee from "@/components/Marquee";
import SectionDivider from "@/components/SectionDivider";
import AboutProjectCard from "@/components/ProjectCards";
import AboutFx from "@/components/AboutFx";
import SiteParticles from "@/components/SiteParticles";
import { about, aboutFeaturedSlugs, favoriteGames, projects, toolkit } from "@/data/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Parth Patil — a developer and gamer from Nagpur, India who builds full-stack web and mobile apps.",
};

export default function AboutPage() {
  const featured = aboutFeaturedSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <div className="min-h-screen max-w-screen overflow-x-clip bg-black text-white">
      <AboutFx />
      <SiteParticles />
      <div className="scroll-progress-bar pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-accent to-transparent" />
      <SiteHeader />

      <main className="relative z-10">
        {/* Hero */}
        <section className="hero-section relative min-h-[50vh] overflow-hidden py-32 pt-40">
          <div className="absolute inset-0 -z-10">
            <div
              className="glowing-orb pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] rounded-full bg-white/15 opacity-0 blur-[120px]"
              style={{ transform: "translate(-50%, -50%)" }}
            />
          </div>
          <div className="container mx-auto px-4 text-center">
            <h1
              aria-label={about.title}
              className="mb-8 flex justify-center gap-0 text-6xl font-bold tracking-tight text-zinc-100 md:text-8xl"
              style={{ perspective: "800px" }}
            >
              {Array.from(about.title).map((ch, i) => (
                <span
                  key={`${ch}-${i}`}
                  aria-hidden="true"
                  className="hero-char inline-block"
                  style={{ "--i": i } as CSSProperties}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </h1>
            <div className="mx-auto max-w-2xl">
              {about.intro.map((line, i) => (
                <p
                  key={line}
                  className="hero-line mb-3 text-center text-balance text-lg leading-relaxed text-zinc-400 last:mb-0 md:text-xl"
                  style={{ "--d": `${880 + i * 120}ms` } as CSSProperties}
                >
                  {line}
                </p>
              ))}
              <p className="hero-quote mt-8 text-base italic text-zinc-500 md:text-lg">{about.quote}</p>
            </div>
          </div>
          <SectionDivider />
        </section>

        {/* Technologies */}
        <section className="relative py-24">
          <div className="container mx-auto px-4">
            <Reveal className="mb-16 text-center" y={20} duration={800}>
              <h2 className="mb-6 text-3xl font-semibold text-zinc-200 md:text-4xl">Technologies</h2>
              <p className="mx-auto max-w-2xl text-zinc-500">
                My core stack for building fast, friendly products.
              </p>
            </Reveal>

            <TechGrid />

            <div className="mx-auto max-w-full overflow-hidden py-8 text-center">
              <h3 className="mb-10 font-mono text-xs uppercase tracking-widest text-zinc-600">
                | Extended Toolkit &amp; Libraries |
              </h3>
              <Marquee items={toolkit} size="serif" />
              <p className="mb-3 mt-10 font-mono text-[10px] uppercase tracking-widest text-zinc-700">
                Games I love to play, in no particular order
              </p>
              <Marquee items={favoriteGames} size="mono" reverse />
            </div>
          </div>
          <SectionDivider />
        </section>

        {/* Calibration */}
        <section className="calibration-section relative flex min-h-[50vh] flex-col items-center justify-center py-32">
          <div className="absolute left-1/2 top-0 h-24 w-px -translate-x-1/2">
            <div className="h-full w-full bg-gradient-to-b from-zinc-800 to-transparent" data-fx="line-top" />
          </div>
          <div className="z-10 px-4 text-center">
            <p
              className="mx-auto max-w-2xl font-serif text-2xl italic leading-relaxed text-zinc-500 md:text-3xl"
              data-fx="calib-text"
            >
              &quot;Outside of the grid,
              <br />
              I play <span className="text-zinc-300">piano</span>, <span className="text-zinc-300">cook</span> and <span className="text-zinc-300">sketch</span>.&quot;
            </p>
            <Link
              href="/hobbies"
              data-fx="calib-link"
              className="group mt-12 inline-block font-mono text-[16px] uppercase tracking-[0.2em] text-zinc-600 transition-colors hover:text-accent"
            >
See my hobbies{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">-&gt;</span>
            </Link>
          </div>
          <div className="absolute bottom-0 left-1/2 h-24 w-px -translate-x-1/2">
            <div className="h-full w-full bg-gradient-to-t from-zinc-800 to-transparent" data-fx="line-bottom" />
          </div>
        </section>

        {/* Featured projects */}
        <section className="relative py-24">
          <div className="container mx-auto px-4">
            <div className="projects-header mb-16 text-center">
              <h2
                className="projects-title mb-6 text-3xl font-semibold text-zinc-200 md:text-4xl"
                data-fx="projects-title"
              >
                Featured Projects
              </h2>
              <p className="projects-subtitle mx-auto max-w-2xl text-zinc-500" data-fx="projects-subtitle">
                A few things I built recently. Each one started as a small idea and grew into something useful.
              </p>
            </div>
            <div
              className="projects-grid mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
              style={{ perspective: "1000px" }}
            >
              {featured.map((project, i) => (
                <Reveal
                  key={project.slug}
                  delay={i * 150}
                  y={70}
                  rotateX={15}
                  scale={0.9}
                  blur={10}
                  duration={900}
                  easing="cubic-bezier(0.16, 1, 0.3, 1)"
                  threshold={0.05}
                  rootMargin="0px 0px -15% 0px"
                  className="project-card-wrapper h-full"
                >
                  <AboutProjectCard project={project} />
                </Reveal>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-zinc-500 transition-colors hover:text-zinc-300"
              >
                View all projects <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <SectionDivider />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
