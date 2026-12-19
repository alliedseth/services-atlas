import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function AtlasMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="12" className="fill-primary" />
      <circle cx="20" cy="20" r="10.25" className="stroke-primary-foreground" strokeWidth="1.7" />
      <path d="M10.5 20h19M20 9.75c3.2 3.15 4.8 6.57 4.8 10.25S23.2 27.1 20 30.25C16.8 27.1 15.2 23.68 15.2 20S16.8 12.9 20 9.75Z" className="stroke-primary-foreground" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m29.8 8.1.85 2.05 2.05.85-2.05.85-.85 2.05-.85-2.05-2.05-.85 2.05-.85.85-2.05Z" className="fill-highlight" />
    </svg>
  );
}

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="Atlas Services home" className={cn("inline-flex shrink-0 items-center gap-2.5 rounded-lg", className)}>
      <AtlasMark />
      {!compact && (
        <span className="flex items-center gap-2">
          <span className="font-display text-[1.35rem] font-extrabold tracking-[-0.045em]">atlas<span className="text-primary">.</span></span>
          <span className="rounded-md border px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Services</span>
        </span>
      )}
    </Link>
  );
}
