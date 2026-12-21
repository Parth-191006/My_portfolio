"use client";

import { useState } from "react";
import { Send, Zap } from "lucide-react";
import { profile } from "@/data/content";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [note, setNote] = useState("");

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || "Hello from your site");
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name || "A visitor"}\nReply to: ${form.email}`
    );
    setNote("Your mail app should open with the message ready to send.");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-4 pb-24">
      <div className="w-full rounded-2xl border border-white/[0.1] bg-white/[0.05] p-6 shadow-2xl backdrop-blur-md sm:p-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.05]">
            <Zap className="h-4 w-4 text-accent" />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold tracking-tight text-zinc-100">
              Send a message
            </h3>
            <p className="text-xs font-light text-zinc-600">
              Fields marked with <span className="text-zinc-400">*</span> are required
            </p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600">
                Your name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={update("name")}
                placeholder="What should I call you?"
                className="input-dark"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600">
                Email <span className="text-zinc-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                className="input-dark"
              />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600">
              Subject <span className="text-zinc-500">*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              required
              value={form.subject}
              onChange={update("subject")}
              placeholder="A project, a game jam, or just saying hi"
              className="input-dark"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600">
              Message <span className="text-zinc-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={update("message")}
              placeholder="Tell me what you are building or how I can help…"
              className="input-dark resize-none"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="min-h-[1rem] max-w-[260px] font-mono text-[10px] text-zinc-500" role="status">
              {note}
            </p>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-black shadow-md transition-all hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" /> Send message
            </button>
          </div>
        </form>
      </div>
      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-700">
        Or email directly:{" "}
        <a href={`mailto:${profile.email}`} className="text-zinc-500 underline-offset-4 hover:text-zinc-300 hover:underline">
          {profile.email}
        </a>
      </p>
    </div>
  );
}
