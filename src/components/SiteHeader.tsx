"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { navItems, profile, socials } from "@/data/content";

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div
        className="scroll-progress-bar pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-2 to-accent"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header
        className={`pointer-events-none fixed left-0 right-0 top-0 z-50 select-none px-6 pt-8 transition-colors duration-300 md:px-12 ${
          scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div
          className={`relative flex items-end justify-between border-b border-zinc-800/60 pb-4 transition-all duration-700 ${
            mounted ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          }`}
        >
          <Link href="/" className="group pointer-events-auto relative flex flex-col items-start gap-1" aria-label="Home">
            <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-500 transition-colors group-hover:text-zinc-300">
              {"// 127.0.0.1"}
              <span className="ml-0.5 inline-block text-zinc-400 animate-blink">_</span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-200">{profile.name}</span>
          </Link>

          <nav className="pointer-events-auto hidden items-center gap-7 lg:flex xl:gap-10" aria-label="Main">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link key={item.href} href={item.href} className="group relative flex flex-col items-end gap-1">
                  <span
                    className={`font-mono text-[9px] tracking-[0.25em] transition-colors duration-300 ${
                      active ? "text-zinc-400" : "text-zinc-600 group-hover:text-zinc-400"
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
                      active ? "text-zinc-100" : "text-zinc-400 group-hover:text-zinc-200"
                    }`}
                  >
                    {item.label}
                  </span>
                  {active && <span className="absolute -bottom-[17px] left-0 h-[2px] w-full bg-zinc-200" />}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-cmdk"))}
              className="group relative flex flex-col items-end gap-1"
              aria-label="Open command menu"
            >
              <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-600 transition-colors group-hover:text-zinc-400">
                SYS
              </span>
              <span className="flex items-center gap-1 text-[11px] font-bold tracking-[0.2em] text-zinc-400 transition-colors group-hover:text-zinc-100">
                <span className="rounded border border-zinc-700 bg-zinc-900/50 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 backdrop-blur-sm transition-colors group-hover:border-zinc-500 group-hover:text-zinc-300">
                  ⌘K
                </span>
              </span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="pointer-events-auto relative flex flex-col items-end gap-1 text-zinc-400 transition-colors hover:text-zinc-200 lg:hidden"
            aria-label="Open menu"
          >
            <span className="font-mono text-[9px] tracking-[0.25em]">09</span>
            <span className="text-[11px] font-bold uppercase tracking-widest">Menu</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[120] flex flex-col bg-black/95 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between border-b border-zinc-900 px-6 py-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              {"//"} navigation
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400 hover:text-zinc-100"
            >
              Close <X className="h-4 w-4" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 px-6 py-8" aria-label="Mobile">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4 border-b border-zinc-900/70 py-4"
                >
                  <span className={`font-mono text-xs ${active ? "text-accent" : "text-zinc-600"}`}>{item.index}</span>
                  <span
                    className={`text-2xl font-bold uppercase tracking-widest ${
                      active ? "text-white" : "text-zinc-400 group-hover:text-zinc-100"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-900 px-6 py-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 hover:text-zinc-200"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
