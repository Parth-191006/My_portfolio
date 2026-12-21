import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteParticles from "@/components/SiteParticles";
import BlurText from "@/components/BlurText";
import Reveal from "@/components/Reveal";
import { blogPosts, profile } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const idx = blogPosts.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();
  const post = blogPosts[idx];
  const next = blogPosts[(idx + 1) % blogPosts.length];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-black text-white">
      <SiteHeader />
      <SiteParticles />

      <main className="relative z-10 mx-auto max-w-3xl px-5 pb-24 pt-32 md:pt-40">
        <Link
          href="/blog"
          className="mb-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All writing
        </Link>

        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
          <span className="text-accent">{post.kind === "note" ? "Note" : "Article"}</span>
          <span className="text-zinc-700">/</span>
          <time dateTime={post.date.slice(0, 10)}>{post.dateLabel}</time>
          <span className="text-zinc-700">/</span>
          <span>{post.readTime} read</span>
        </div>

        <BlurText
          as="h1"
          text={post.title}
          delay={28}
          className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
        />

        <Reveal delay={260}>
          <p className="mt-6 border-l border-zinc-800 pl-5 text-base font-light italic leading-relaxed text-zinc-400 sm:text-lg">
            {post.excerpt}
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-zinc-800 bg-zinc-900/40 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500"
            >
              {tag}
            </span>
          ))}
        </div>

        <article className="mt-12 space-y-6">
          {post.body.map((para, i) => (
            <Reveal key={i} delay={i * 60}>
              <p className={`font-light leading-8 text-zinc-300 ${i === 0 ? "text-lg sm:text-xl" : "text-base sm:text-[17px]"}`}>
                {para}
              </p>
            </Reveal>
          ))}
        </article>

        <div className="mt-16 flex items-center gap-4 border-t border-zinc-900 pt-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 font-mono text-xs font-bold text-zinc-200">
            PP
          </div>
          <div>
            <p className="text-sm text-zinc-200">{profile.name}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
              {profile.role}
            </p>
          </div>
        </div>

        <Link
          href={`/blog/${next.slug}`}
          className="group mt-14 flex items-center justify-between rounded-2xl border border-zinc-800/70 bg-white/[0.02] p-6 transition-colors hover:border-zinc-600 hover:bg-white/[0.04]"
        >
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
              Next entry
            </span>
            <span className="mt-1 block font-display text-lg font-semibold text-zinc-100 group-hover:text-white">
              {next.title}
            </span>
          </span>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
        </Link>
      </main>

      <div className="relative z-10">
        <SiteFooter />
      </div>
    </div>
  );
}
