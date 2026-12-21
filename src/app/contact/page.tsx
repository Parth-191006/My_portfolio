import type { Metadata } from "next";
import { ArrowDown, Radio } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteParticles from "@/components/SiteParticles";
import BlurText from "@/components/BlurText";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { SocialIcon } from "@/components/SiteFooter";
import { profile, socials } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Parth Patil — available for new projects, collaborations, and full-time opportunities.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <SiteParticles />

      <SiteHeader />

      <main className="relative z-10 container mx-auto flex min-h-screen flex-col items-center px-4 pb-24 pt-32 md:pt-40">
        <Reveal>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-4 py-1.5 font-mono text-[10px] text-zinc-400 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
            <Radio className="ml-1 h-3 w-3 text-zinc-600" />
          </div>
        </Reveal>

        <div className="mb-14 text-center">
          <BlurText
            as="h1"
            text="Contact"
            startDelay={150}
            className="mb-4 flex flex-wrap justify-center font-display text-6xl font-bold tracking-tight text-white md:text-7xl"
          />
          <Reveal delay={450}>
            <p className="mx-auto max-w-sm text-base font-light leading-relaxed text-zinc-400">
              Reach out through any of these channels.
              <br />I usually reply within one working day.
            </p>
          </Reveal>
        </div>

        <div className="grid w-full max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
          {socials.map((s, i) => (
            <Reveal key={s.label} delay={520 + i * 90}>
              <a href={s.href} target="_blank" rel="noreferrer" className="block h-full">
                <div className="group relative flex h-full cursor-pointer flex-col items-center gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-white/[0.14] hover:bg-white/[0.04]">
                  <div className="absolute left-1/4 right-1/4 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex h-16 w-16 items-center justify-center">
                    <svg
                      width="84"
                      height="84"
                      viewBox="0 0 84 84"
                      className={`pointer-events-none absolute -inset-[10px] ${i % 2 === 0 ? "animate-spin-slow" : "animate-spin-slower"}`}
                      aria-hidden="true"
                    >
                      <circle cx="42" cy="42" r="40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 10" />
                      <circle cx="42" cy="2" r="2.5" fill="white" opacity="0.7" />
                    </svg>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 shadow-lg transition-all duration-300 group-hover:border-accent/50 group-hover:bg-white/[0.07] group-hover:text-accent">
                      <SocialIcon name={s.icon} className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-1 text-center">
                    <span className="font-display text-sm font-medium tracking-tight text-zinc-200 transition-colors duration-200 group-hover:text-white">
                      {s.display}
                    </span>
                    <span className="text-[10px] font-light text-zinc-500">{s.note}</span>
                  </div>
                  <span className="rounded-full border border-white/[0.04] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                    {s.label}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mb-8 mt-16 text-zinc-600" >
          <ArrowDown className="h-5 w-5" aria-hidden="true" />
        </Reveal>

        <Reveal delay={260} className="w-full">
          <ContactForm />
        </Reveal>
      </main>
    </div>
  );
}
