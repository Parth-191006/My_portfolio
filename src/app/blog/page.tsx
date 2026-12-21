import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteParticles from "@/components/SiteParticles";
import Reveal from "@/components/Reveal";
import BlurText from "@/components/BlurText";
import { blogPosts, profile } from "@/data/content";

export const metadata: Metadata = {
  title: "Blog",
  description: `Notes and writing by ${profile.name}.`,
};

export default function BlogPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-black text-white">
      <SiteHeader />
      <SiteParticles />

      <main className="relative z-10 mx-auto max-w-5xl px-4 pb-24 pt-32 sm:px-6 md:pt-40">
        <div className="mb-14">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-600">
            {"//"} blog_archive
          </p>
          <BlurText
            as="h1"
            text="Writing"
            startDelay={150}
            className="flex flex-wrap font-display text-6xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl"
          />
          <Reveal delay={450}>
            <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-zinc-400">
              Notes on building things — tools, games, and lessons learned the slow way.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
              {blogPosts.length} entries
            </p>
          </Reveal>
        </div>

        {blogPosts.length === 0 ? (
          <Reveal delay={200}>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 px-6 py-20 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">No posts yet</p>
              <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-zinc-600">
                New writing will appear here soon. Check back later.
              </p>
              <Link
                href="/projects"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-white"
              >
                See projects <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="border-t border-zinc-900">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 70}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid grid-cols-1 items-start gap-4 border-b border-zinc-900 px-2 py-7 transition-colors hover:bg-white/[0.02] sm:px-4 md:grid-cols-[150px_1fr_auto] md:gap-8 md:py-9"
                >
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600 md:flex-col md:items-start md:gap-2">
                    <span className="text-zinc-700">{post.index}</span>
                    <time dateTime={post.date.slice(0, 10)}>{post.dateLabel}</time>
                    <span>{post.readTime}</span>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-semibold leading-snug tracking-tight text-zinc-100 transition-colors duration-300 group-hover:text-white sm:text-2xl">
                      {post.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-zinc-500">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {post.kind === "note" && (
                        <span className="rounded-full border border-white/[0.07] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                          Note
                        </span>
                      )}
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-zinc-800/80 bg-zinc-900/40 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 transition-colors group-hover:border-zinc-700 group-hover:text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="hidden items-center gap-2 self-center font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600 transition-colors group-hover:text-zinc-200 md:flex">
                    Read <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </main>

      <div className="relative z-10">
        <SiteFooter />
      </div>
    </div>
  );
}
