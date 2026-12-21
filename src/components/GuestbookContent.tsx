"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Lock, Send } from "lucide-react";
import BlurText from "./BlurText";
import Reveal from "./Reveal";
import { guestbookSeed, profile } from "@/data/content";

type Entry = {
  name: string;
  role: string;
  message: string;
  social: string;
  href: string;
  local?: boolean;
};

const STORAGE_KEY = "am-guestbook-v1";

export default function GuestbookContent() {
  const [entries, setEntries] = useState<Entry[]>(guestbookSeed.featured);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [toast, setToast] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Entry[];
        if (Array.isArray(saved) && saved.length) {
          setEntries([...saved, ...guestbookSeed.featured]);
        }
      }
    } catch {}
    setLoaded(true);
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMsg = message.trim();
    if (!cleanMsg) {
      setToast("Write a short message first.");
      window.setTimeout(() => setToast(""), 2600);
      return;
    }
    const entry: Entry = {
      name: name.trim() || "Anonymous",
      role: isPublic ? "Visitor" : "Hidden visitor",
      message: cleanMsg,
      social: "",
      href: "",
      local: true,
    };
    const next = [entry, ...entries.filter((x) => !guestbookSeed.featured.includes(x))];
    setEntries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next.filter((x) => x.local)));
    } catch {}
    setName("");
    setMessage("");
    setToast("Message saved to your browser. Thanks for stopping by.");
    window.setTimeout(() => setToast(""), 3200);
  };

  const total = entries.length + guestbookSeed.logs.length;

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 md:pt-40">
      {/* Header */}
      <div className="mb-14 text-center">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-600">
          {"//"} guestbook_database
        </p>
        <BlurText
          as="h1"
          text="Guestbook"
          startDelay={150}
          className="flex flex-wrap justify-center font-display text-6xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl"
        />
        <Reveal delay={500}>
          <p className="mx-auto mt-5 max-w-md text-sm font-light leading-relaxed text-zinc-400">
            {guestbookSeed.intro}
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
            {total === 0 ? "No messages yet" : `${total} messages received`}
          </p>
        </Reveal>
      </div>

      {/* Form */}
      <Reveal delay={150} className="mx-auto mb-24 w-full max-w-xl">
        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 shadow-2xl backdrop-blur-md sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold tracking-tight text-zinc-100">Leave a message</h2>
            <button
              type="button"
              onClick={() => setIsPublic((v) => !v)}
              className={`flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                isPublic
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-zinc-700 bg-zinc-900/60 text-zinc-500"
              }`}
              aria-pressed={isPublic}
            >
              {isPublic ? "Public" : <><Lock className="h-3 w-3" /> Private</>}
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label htmlFor="gb-name" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600">
                Name
              </label>
              <input
                id="gb-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Anonymous works too"
                maxLength={40}
                className="input-dark"
              />
            </div>
            <div>
              <label htmlFor="gb-message" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600">
                Message <span className="text-zinc-500">*</span>
              </label>
              <textarea
                id="gb-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                required
                maxLength={400}
                placeholder="Say hi, share a game recommendation, or leave a small note…"
                className="input-dark resize-none"
              />
              <p className="mt-1 text-right font-mono text-[10px] text-zinc-700">{message.length}/400</p>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="font-mono text-[10px] text-zinc-500" role="status">
              {toast}
            </p>
            <button
              type="submit"
              className="flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-black transition-all hover:-translate-y-0.5 hover:bg-zinc-100"
            >
              Transmit <Send className="h-3.5 w-3.5" />
            </button>
          </div>
          {loaded && (
            <p className="mt-4 font-mono text-[10px] leading-relaxed text-zinc-700">
              Messages you add stay in this browser only.
            </p>
          )}
        </form>
      </Reveal>

      {/* Featured entries */}
      {entries.length > 0 && (
      <>
      <div className="mb-8 flex items-center gap-4">
        <h2 className="shrink-0 font-display text-2xl font-semibold tracking-tight text-zinc-100">
          Signals From Visitors
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-zinc-800 to-transparent" />
      </div>
      <div className="mb-24 grid grid-cols-1 gap-5 md:grid-cols-2">
        {entries.map((entry, i) => (
          <Reveal key={`${entry.name}-${i}`} delay={(i % 4) * 80}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800/70 bg-zinc-900/20 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-zinc-700 hover:bg-zinc-900/40 sm:p-7">
              <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-black font-mono text-xs font-bold text-zinc-300">
                    {entry.name.trim().charAt(0).toUpperCase() || "A"}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium text-zinc-100">{entry.name}</h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                      {entry.role}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-700">
                  #{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="flex-1 text-sm font-light leading-relaxed text-zinc-400">
                <span className="mr-1 font-serif text-lg text-zinc-600">&ldquo;</span>
                {entry.message}
                <span className="ml-1 font-serif text-lg text-zinc-600">&rdquo;</span>
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-zinc-800/60 pt-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-700">
                  {entry.local ? "This browser" : "Guestbook"}
                </span>
                {entry.href ? (
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500 transition-colors hover:text-zinc-200"
                  >
                    {entry.social} <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-700">
                    {profile.handle}
                  </span>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      </>
      )}

      {entries.length === 0 && guestbookSeed.logs.length === 0 && (
        <Reveal delay={200}>
          <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 px-6 py-14 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">No messages yet</p>
            <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-zinc-600">
              Be the first to leave a message using the form above.
            </p>
          </div>
        </Reveal>
      )}

      {/* Short logs */}
      {guestbookSeed.logs.length > 0 && (
      <>
      <div className="mb-8 flex items-center gap-4">
        <h2 className="shrink-0 font-display text-2xl font-semibold tracking-tight text-zinc-100">
          Logs From The Internet
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-zinc-800 to-transparent" />
      </div>
      <div className="overflow-hidden rounded-xl border border-zinc-800/60 bg-zinc-900/10">
        {guestbookSeed.logs.map((log, i) => (
          <Reveal key={log.name + i} delay={(i % 4) * 50}>
            <div className="flex items-start gap-4 border-b border-zinc-900 px-4 py-4 transition-colors last:border-b-0 hover:bg-white/[0.02] sm:px-6">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-black font-mono text-[10px] text-zinc-400">
                {log.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="text-sm text-zinc-300">{log.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-700">{log.time}</span>
                </div>
                <p className="text-sm font-light leading-relaxed text-zinc-500">{log.message}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      </>
      )}
    </main>
  );
}
