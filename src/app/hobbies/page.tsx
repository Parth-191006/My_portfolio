import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteParticles from "@/components/SiteParticles";
import BlurText from "@/components/BlurText";
import Reveal from "@/components/Reveal";
import { hobbies } from "@/data/content";

export const metadata: Metadata = {
  title: "My Hobbies",
  description: "Off the clock with Parth Patil — playing the piano, cooking and sketching.",
};

// 14 white keys with a simple black-key pattern (C D E F G A B, twice).
const WHITE_KEYS = 14;
const BLACK_AFTER = new Set([0, 1, 3, 4, 5, 7, 8, 10, 11, 12]);

type Hobby = {
  index: string;
  label: string;
  text: string;
  images?: string[];
};

function HobbySection({ hobby, children }: { hobby: Hobby; children?: ReactNode }) {
  const images = hobby.images ?? [];
  return (
    <section className="mb-24">
      <div className="mb-8 flex items-baseline gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">{hobby.index}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">{"///"} SECTION</span>
        <h2 className="font-display text-2xl font-semibold tracking-wide text-zinc-100">{hobby.label}</h2>
      </div>
      <Reveal>
        <p className="text-base font-light leading-relaxed text-zinc-400">{hobby.text}</p>
      </Reveal>

      {images.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {images.map((src, i) => (
            <Reveal key={src} delay={i * 120} className={images.length === 1 ? "sm:col-span-2" : undefined}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-zinc-900 bg-zinc-950">
                <Image
                  src={src}
                  alt={hobby.label}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-90 transition-all duration-500 hover:scale-[1.03] hover:opacity-100"
                />
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {children}
    </section>
  );
}

export default function HobbiesPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-black text-white">
      <SiteHeader />
      <SiteParticles />

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-6 md:pt-40">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <BlurText
            as="h1"
            text={hobbies.titleWords}
            startDelay={150}
            className="flex flex-wrap font-display text-6xl font-bold lowercase tracking-tighter text-white sm:text-8xl md:text-[7.5rem]"
          />
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              {hobbies.rawLabel}
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-zinc-800 to-transparent" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-700">
              piano / cooking / sketching
            </span>
          </div>
        </div>

        <HobbySection hobby={hobbies.piano}>
          {/* Decorative keyboard */}
          <Reveal delay={160} className="mt-12">
            <div className="relative overflow-hidden rounded-xl border border-zinc-900 bg-zinc-950 p-4 sm:p-6">
              <div className="relative flex h-28 gap-1 sm:h-36">
                {Array.from({ length: WHITE_KEYS }).map((_, i) => (
                  <div
                    key={i}
                    className="relative flex-1 rounded-b-md border border-zinc-800 bg-zinc-200 transition-colors duration-200"
                    style={
                      i % 5 === 2
                        ? { animation: "pulse-soft 1.6s ease-in-out infinite", animationDelay: `${i * 120}ms` }
                        : undefined
                    }
                  >
                    {BLACK_AFTER.has(i) && i < WHITE_KEYS - 1 && (
                      <span className="absolute -right-2.5 top-0 z-10 h-[60%] w-4 rounded-b-sm bg-zinc-900 shadow-md shadow-black/60 sm:w-5" />
                    )}
                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-mono text-[8px] tracking-widest text-zinc-500">
                      {i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </HobbySection>

        <HobbySection hobby={hobbies.cooking} />
        <HobbySection hobby={hobbies.sketching} />
      </main>

      <div className="relative z-10">
        <SiteFooter />
      </div>
    </div>
  );
}
