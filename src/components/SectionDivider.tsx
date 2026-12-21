export default function SectionDivider() {
  return (
    <div className="relative mt-2" aria-hidden="true">
      <div className="absolute mt-16 h-px w-full animate-glow bg-gradient-to-r from-zinc-800/0 via-zinc-800 to-zinc-800/0 md:block" />
      <div className="absolute mt-16 h-px w-full animate-fade-right bg-gradient-to-r from-zinc-800/0 via-zinc-500/50 to-zinc-800/0 md:block" />
    </div>
  );
}
