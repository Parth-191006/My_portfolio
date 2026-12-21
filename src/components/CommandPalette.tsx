"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CornerDownLeft,
  FileText,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  Mail,
  Search,
  User,
} from "lucide-react";
import { navItems, profile, projects, socials } from "@/data/content";

type Item = {
  id: string;
  label: string;
  hint: string;
  group: string;
  href: string;
  external?: boolean;
  icon: string;
  keywords?: string;
};

const pageIcons: Record<string, string> = {
  "/": "home",
  "/about": "user",
  "/projects": "folder",
  "/gaming": "folder",
  "/hobbies": "folder",
  "/guestbook": "folder",
  "/blog": "file",
  "/contact": "mail",
  "/resume": "file",
};

function ItemIcon({ name }: { name: string }) {
  const cls = "h-4 w-4 text-zinc-500";
  if (name === "home") return <Home className={cls} />;
  if (name === "user") return <User className={cls} />;
  if (name === "folder") return <FolderKanban className={cls} />;
  if (name === "github") return <Github className={cls} />;
  if (name === "linkedin") return <Linkedin className={cls} />;
  if (name === "mail") return <Mail className={cls} />;
  return <FileText className={cls} />;
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<Item[]>(() => {
    const pages: Item[] = [
      {
        id: "page-home",
        label: "Home",
        hint: "Back to the start",
        group: "Pages",
        href: "/",
        icon: "home",
        keywords: "index terminal landing",
      },
      ...navItems.map((n) => ({
        id: `page-${n.href}`,
        label: n.label,
        hint: `Section ${n.index}`,
        group: "Pages",
        href: n.href,
        icon: pageIcons[n.href] ?? "file",
        keywords: n.label.toLowerCase(),
      })),
    ];
    const projectItems: Item[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      label: p.cardTitle,
      hint: `${p.dateLabel} · ${p.role}`,
      group: "Projects",
      href: `/projects/${p.slug}`,
      icon: "folder",
      keywords: `${p.title} ${p.tags.join(" ")} ${p.tagline}`.toLowerCase(),
    }));
    const socialItems: Item[] = socials.map((s) => ({
      id: `social-${s.label}`,
      label: `${s.label} — ${s.display}`,
      hint: s.note,
      group: "Connect",
      href: s.href,
      external: true,
      icon: s.icon,
      keywords: `${s.label} ${s.display} social contact`,
    }));
    return [...pages, ...projectItems, ...socialItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) => `${it.label} ${it.hint} ${it.keywords ?? ""}`.toLowerCase().includes(q));
  }, [items, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const run = useCallback(
    (item: Item | undefined) => {
      if (!item) return;
      close();
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
    },
    [close, router]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => {
          if (v) {
            setQuery("");
            setActive(0);
          }
          return !v;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };
    const onOpenEvent = () => {
      setQuery("");
      setActive(0);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-cmdk", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-cmdk", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[active]);
    }
  };

  if (!open) return null;

  let lastGroup = "";
  return (
    <div className="fixed inset-0 z-[400] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Command menu">
      <button
        type="button"
        aria-label="Close command menu"
        onClick={close}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        tabIndex={-1}
      />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/95 shadow-2xl shadow-black/80 backdrop-blur-xl">
        <div className="flex items-center gap-3 border-b border-zinc-800/80 px-4">
          <Search className="h-4 w-4 shrink-0 text-zinc-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Search pages, projects, links…"
            className="h-14 w-full bg-transparent font-mono text-sm text-zinc-100 placeholder-zinc-600 outline-none"
            aria-label="Search"
          />
          <kbd className="hidden shrink-0 rounded border border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 sm:block">
            ESC
          </kbd>
        </div>
        <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <p className="px-4 py-10 text-center font-mono text-xs text-zinc-600">
              No results for “{query}”. Try “projects” or “contact”.
            </p>
          )}
          {filtered.map((item, i) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            return (
              <div key={item.id}>
                {showGroup && (
                  <p className="px-3 pb-1.5 pt-3 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                    {item.group}
                  </p>
                )}
                <button
                  type="button"
                  data-idx={i}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => run(item)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                    i === active ? "bg-white/[0.07] text-zinc-100" : "text-zinc-400 hover:bg-white/[0.04]"
                  }`}
                >
                  <ItemIcon name={item.icon} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm">{item.label}</span>
                    <span className="block truncate font-mono text-[10px] text-zinc-600">{item.hint}</span>
                  </span>
                  {item.external ? (
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600" />
                  ) : i === active ? (
                    <CornerDownLeft className="h-3.5 w-3.5 text-zinc-500" />
                  ) : null}
                </button>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between border-t border-zinc-800/80 px-4 py-2.5 font-mono text-[10px] text-zinc-600">
          <span className="flex items-center gap-3">
            <span>↑↓ move</span>
            <span>↵ open</span>
          </span>
          <span className="truncate pl-4">{profile.name} · quick nav</span>
        </div>
      </div>
    </div>
  );
}
