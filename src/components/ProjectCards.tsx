import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/content";

export function ProjectCover({ project, sizes = "(max-width: 768px) 100vw, 33vw" }: { project: Project; sizes?: string }) {
  const src = project.cover === "driftlight" ? "/images/driftlight.svg" : project.image;
  if (!src) {
    return <div className="h-full w-full bg-gradient-to-br from-zinc-800 via-zinc-900 to-black" />;
  }
  return (
    <Image
      src={src}
      alt={project.title}
      fill
      sizes={sizes}
      className="object-cover opacity-80 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
    />
  );
}

export default function AboutProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800/60 bg-zinc-900/20 shadow-lg transition-all duration-500 hover:border-accent/40 hover:shadow-[0_0_40px_-12px_var(--accent)]">
      <div className="relative h-56 overflow-hidden bg-zinc-950">
        <ProjectCover project={project} />
        <div className="absolute inset-0 z-10 bg-black/40 transition-colors duration-500 group-hover:bg-transparent" />
      </div>
      <div className="relative z-20 flex flex-grow flex-col p-7 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-3">
          <h3 className="text-lg font-medium text-zinc-200 transition-colors group-hover:text-white">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <div className="flex shrink-0 gap-4">
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-zinc-600 transition-colors hover:text-accent"
            >
              <ArrowUpRight className="h-[18px] w-[18px]" />
            </a>
            <a
              href={project.source}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} source code`}
              className="text-zinc-600 transition-colors hover:text-zinc-300"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
        <p className="mb-8 max-w-sm flex-grow text-sm font-light leading-7 text-zinc-400">{project.tagline}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-zinc-800/50 pt-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 opacity-70 transition-opacity group-hover:opacity-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
