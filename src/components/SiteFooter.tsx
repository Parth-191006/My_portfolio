import Link from "next/link";
import { Gamepad2, Github, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import Particles from "./Particles";
import Meteors from "./Meteors";
import Reveal from "./Reveal";
import { profile, socials } from "@/data/content";

export function SocialIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  if (name === "github") return <Github className={className} />;
  if (name === "linkedin") return <Linkedin className={className} />;
  if (name === "twitter") return <Twitter className={className} />;
  if (name === "gamepad") return <Gamepad2 className={className} />;
  if (name === "phone") return <Phone className={className} />;
  return <Mail className={className} />;
}

export default function SiteFooter() {
  const footerSocials = socials.filter((s) => ["Github", "Linkedin", "Email", "Phone"].includes(s.label));

  return (
    <footer className="relative overflow-hidden py-20">
      <div className="absolute inset-0 z-10 w-full">
        <Particles />
        <Meteors number={50} minDuration={8} maxDuration={12} minDelay={0.4} maxDelay={2} angle={110} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4">
        <Reveal className="mb-12 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Let&apos;s Connect</h2>
          <p className="mx-auto max-w-xl text-zinc-400">
            Have a project in mind, a question, or just want to say hi? Send a note. I answer every real message.
          </p>
        </Reveal>

        <Reveal delay={100} className="relative z-50 mb-12 flex justify-center gap-6">
          {footerSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800/80 text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-700 hover:text-white"
            >
              <SocialIcon name={s.icon} />
            </a>
          ))}
        </Reveal>

        <Reveal delay={180} className="text-center text-sm text-zinc-500">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-700">
            Built with Next.js &amp; too much coffee ·{" "}
            <Link href="/contact" className="underline-offset-4 transition-colors hover:text-zinc-400 hover:underline">
              Say hello
            </Link>
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
