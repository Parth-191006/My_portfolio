import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteParticles from "@/components/SiteParticles";
import BlurText from "@/components/BlurText";
import Reveal from "@/components/Reveal";
import { ProjectCover } from "@/components/ProjectCards";
import { projects } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();
  const project = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-black text-white">
      <SiteHeader />
      <SiteParticles />

      <main className="relative z-10 mx-auto max-w-4xl px-6 pb-24 pt-32 md:pt-40">
        <Link
          href="/projects"
          className="mb-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All projects
        </Link>

        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
          <span className="flex items-center gap-2 text-accent">
            <span className="h-1 w-1 animate-pulse rounded-full bg-accent" /> {project.role}
          </span>
          <span className="text-zinc-700">/</span>
          <time dateTime={project.date.slice(0, 10)}>{project.dateLabel}</time>
        </div>

        <BlurText
          as="h1"
          text={project.cardTitle}
          delay={35}
          className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl"
        />
        <Reveal delay={250}>
          <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-zinc-400">{project.tagline}</p>
        </Reveal>

        <Reveal delay={340} className="mt-10">
          <div className="group relative aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-800/70 bg-zinc-950">
            <ProjectCover project={project} sizes="(max-width: 896px) 100vw, 896px" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-3">
          {project.demo !== project.source && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-black shadow-md transition-all hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-xl"
          >
            Live demo <ExternalLink className="h-3.5 w-3.5" />
          </a>
          )}
          <a
            href={project.source}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 px-5 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
          >
            <Github className="h-4 w-4" /> Source code
          </a>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_240px]">
          <div>
            <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">Overview</h2>
            <p className="text-base font-light leading-8 text-zinc-300">{project.description}</p>
            <p className="mt-5 text-base font-light leading-8 text-zinc-400">{project.overview}</p>

            <h2 className="mb-6 mt-14 font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">
              What makes it work
            </h2>
            <div className="space-y-4">
              {project.highlights.map((h, i) => (
                <Reveal key={h.title} delay={i * 80}>
                  <div className="rounded-xl border border-zinc-800/70 bg-white/[0.02] p-5">
                    <div className="mb-2 flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                      <h3 className="text-base font-medium text-zinc-100">{h.title}</h3>
                    </div>
                    <p className="text-sm font-light leading-relaxed text-zinc-400">{h.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <aside>
            <div className="sticky top-28 rounded-xl border border-zinc-800/70 bg-white/[0.02] p-5">
              <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">Details</h2>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Role</dt>
                  <dd className="mt-1 text-zinc-300">{project.role}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Released</dt>
                  <dd className="mt-1 text-zinc-300">{project.dateLabel}</dd>
                </div>
                <div>
                  <dt className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Stack</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-zinc-800 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between rounded-2xl border border-zinc-800/70 bg-white/[0.02] p-6 transition-colors hover:border-zinc-600 hover:bg-white/[0.04]"
        >
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
              Next project
            </span>
            <span className="mt-1 block font-display text-xl font-semibold text-zinc-100 group-hover:text-white">
              {next.cardTitle}
            </span>
          </span>
          <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
        </Link>
      </main>

      <SiteFooter />
    </div>
  );
}
