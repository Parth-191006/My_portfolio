import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, MapPin } from "lucide-react";
import SiteParticles from "@/components/SiteParticles";
import { profile, resume, socials } from "@/data/content";

export const metadata: Metadata = {
  title: "Resume",
  description: `${profile.name}'s resume — ${profile.role}`,
};

const PDF_HREF = "/resume.pdf";
const PDF_NAME = "Parth_Patil_Resume.pdf";

export default function ResumePage() {
  const github = socials.find((s) => s.icon === "github");
  const linkedin = socials.find((s) => s.icon === "linkedin");

  return (
    <div className="fixed inset-0 flex bg-black">
      <SiteParticles className="absolute inset-0 z-0" />
      {/* Sidebar */}
      <aside className="relative z-10 hidden w-60 shrink-0 flex-col overflow-hidden border-r border-zinc-800/60 bg-zinc-950 md:flex">
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-600/40 to-transparent" />

        <div className="border-b border-zinc-800/40 px-6 pb-4 pt-6">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">{"//"} resume.sys</span>
          <div className="mt-3 flex gap-1">
            <div className="h-2 w-2 rounded-sm bg-zinc-800" />
            <div className="h-2 w-2 rounded-sm bg-zinc-800" />
            <div className="h-2 w-2 rounded-sm bg-zinc-700" />
          </div>
        </div>

        <div className="border-b border-zinc-800/40 px-6 py-6">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">{"//"} identity</p>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-zinc-100">
            Parth
            <br />
            Patil
          </h1>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">{profile.roleShort}</p>
          <div className="mt-3 flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="font-mono text-[9px] text-zinc-500">{profile.availability}</span>
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <MapPin className="h-2.5 w-2.5 text-zinc-700" />
            <span className="font-mono text-[9px] text-zinc-600">{profile.location}</span>
          </div>
        </div>

        <div className="border-b border-zinc-800/40 px-6 py-5">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">{"//"} stack</p>
          <div className="flex flex-wrap gap-1.5">
            {resume.sidebarStack.map((s) => (
              <span
                key={s}
                className="border border-zinc-800 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 transition-colors hover:border-zinc-600 hover:text-zinc-300"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="border-b border-zinc-800/40 px-6 py-5">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">{"//"} network</p>
          <div className="flex flex-col gap-2.5">
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
              >
                <span className="font-mono text-[9px] tracking-widest underline-offset-2 hover:underline">
                  {github.display}
                </span>
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
              >
                <span className="break-all font-mono text-[9px] tracking-widest underline-offset-2 hover:underline">
                  {linkedin.display}
                </span>
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <span className="font-mono text-[9px] tracking-widest underline-offset-2 hover:underline">
                {profile.email}
              </span>
            </a>
            <a
              href={profile.phoneHref}
              className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <span className="font-mono text-[9px] tracking-widest underline-offset-2 hover:underline">
                {profile.phone}
              </span>
            </a>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-2 px-6 py-5">
          <a
            href={PDF_HREF}
            download={PDF_NAME}
            className="flex items-center justify-center gap-2 bg-zinc-100 py-2.5 font-mono text-[10px] uppercase tracking-widest text-zinc-900 transition-colors hover:bg-white"
          >
            <Download className="h-3 w-3" /> Download PDF
          </a>
          <a
            href={PDF_HREF}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 border border-zinc-800 py-2.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 transition-colors hover:border-zinc-600 hover:text-zinc-200"
          >
            <ExternalLink className="h-3 w-3" /> Open in Tab
          </a>
          <Link
            href="/"
            className="group mt-1 flex items-center justify-center gap-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-700 transition-colors hover:text-zinc-400"
          >
            <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" /> Back to Site
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-600/30 to-transparent" />
      </aside>

      {/* Main */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* Mobile bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-zinc-800/60 bg-zinc-950/90 px-4 py-3 backdrop-blur-sm md:hidden">
          <Link
            href="/"
            className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500 transition-colors hover:text-zinc-200"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" /> Back
          </Link>
          <div className="flex items-center gap-2">
            <a
              href={PDF_HREF}
              target="_blank"
              rel="noreferrer"
              aria-label="Open resume PDF in a new tab"
              className="flex items-center gap-1.5 border border-zinc-800 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-200"
            >
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PDF_HREF}
              download={PDF_NAME}
              className="flex items-center gap-1.5 bg-zinc-100 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-900 transition-colors hover:bg-white"
            >
              <Download className="h-3 w-3" /> Download
            </a>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center gap-3 overflow-y-auto bg-zinc-900/30 p-4 md:p-8">
          <ResumePaper />

          <p className="px-4 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
            {"//"} preview is live text —{" "}
            <a
              href={PDF_HREF}
              download={PDF_NAME}
              className="text-zinc-300 underline underline-offset-2 transition-colors hover:text-white"
            >
              Download PDF
            </a>{" "}
            to save a copy.
          </p>
        </div>
      </div>
    </div>
  );
}

function ResumePaper() {
  const github = socials.find((s) => s.icon === "github");
  const linkedin = socials.find((s) => s.icon === "linkedin");

  return (
    <div className="w-full max-w-3xl rounded-sm bg-[#f7f5f0] p-6 text-zinc-900 shadow-2xl shadow-black/60 ring-1 ring-zinc-800/60 sm:p-10 md:p-12">
      {/* Header */}
      <header className="border-b border-zinc-300 pb-6">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Parth Patil</h2>
        <p className="mt-1 text-sm font-medium text-zinc-700">Software Developer | Web &amp; Mobile Applications</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-zinc-600">
          <span>{profile.phone}</span>
          <span>{profile.email}</span>
          <span>{profile.location}</span>
          {github && <span>github.com/Parth-191006</span>}
          {linkedin && <span>linkedin.com/in/parth-patil-988147321</span>}
        </p>
      </header>

      {/* Summary */}
      <section className="mt-7">
        <h3 className="mb-3 border-b border-zinc-300 pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Summary
        </h3>
        <p className="text-[13px] leading-relaxed text-zinc-700">{resume.summary}</p>
      </section>

      {/* Projects */}
      <section className="mt-7">
        <h3 className="mb-4 border-b border-zinc-300 pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Projects
        </h3>
        <div className="space-y-5">
          {resume.projects.map((project) => (
            <div key={project.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-[13px] font-bold text-zinc-900">{project.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">{project.stack}</p>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-zinc-700">
                {project.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {project.href && (
                <p className="mt-1 pl-5 font-mono text-[10px] text-zinc-500">
                  {project.href.replace("https://", "")}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-7">
        <h3 className="mb-3 border-b border-zinc-300 pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Technical Skills
        </h3>
        <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {resume.skills.map((group) => (
            <div key={group.group}>
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-800">{group.group}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-zinc-600">{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="mt-7">
        <h3 className="mb-3 border-b border-zinc-300 pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Leadership &amp; Activities
        </h3>
        <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-zinc-700">
          {resume.leadership.map((item) => (
            <li key={item.role}>
              <span className="font-bold text-zinc-900">{item.role}:</span> {item.text}
            </li>
          ))}
        </ul>
      </section>

      {/* Education & awards */}
      <section className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 border-b border-zinc-300 pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
            Education
          </h3>
          <p className="text-[13px] font-bold text-zinc-900">{resume.education.school}</p>
          <p className="text-[12px] text-zinc-600">{resume.education.degree}</p>
          {resume.education.period && (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              {resume.education.period}
            </p>
          )}
        </div>
        <div>
          <h3 className="mb-3 border-b border-zinc-300 pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
            Achievements
          </h3>
          <ul className="list-disc space-y-1 pl-4 text-[12px] leading-relaxed text-zinc-700">
            {resume.awards.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Languages */}
      <section className="mt-7">
        <h3 className="mb-3 border-b border-zinc-300 pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Languages
        </h3>
        <p className="text-[12px] leading-relaxed text-zinc-700">{resume.languages.join(" · ")}</p>
      </section>
    </div>
  );
}
