import { Bookmark, CalendarDays, Check, ExternalLink, Globe2 } from "lucide-react";
import { toast } from "sonner";
import type { SearchItem } from "@/lib/search-types";
import { useAtlas } from "@/components/app-provider";
import { cn } from "@/lib/utils";

export function BookmarkButton({ item }: { item: SearchItem }) {
  const { bookmarkIds, toggleBookmark } = useAtlas();
  const saved = bookmarkIds.includes(item.id);
  return <button type="button" aria-label={saved ? `Remove bookmark: ${item.title}` : `Bookmark: ${item.title}`} aria-pressed={saved} onClick={() => { toggleBookmark(item.id); toast(saved ? "Bookmark removed" : "Saved to preview library"); }} className={cn("grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground", saved && "text-primary")}><Bookmark className={cn("size-4", saved && "fill-current")} /></button>;
}

export function WebResults({ items }: { items: SearchItem[] }) {
  return <div className="divide-y divide-border/80">{items.map((item) => (
    <article key={item.id} className="group py-6 first:pt-1">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5"><span className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg border bg-card text-muted-foreground"><Globe2 className="absolute size-4" /><img src={`https://${item.domain}/favicon.ico`} alt="" className="relative size-4 bg-card object-contain" onError={(event) => { event.currentTarget.style.display = "none"; }} /></span><div className="min-w-0"><p className="truncate text-sm font-medium">{item.source ?? item.domain}</p><p className="truncate text-xs text-muted-foreground">{item.domain} · sample organic result</p></div></div>
          <a href={item.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex max-w-full items-start gap-2 rounded-sm font-display text-[1.25rem] font-semibold leading-7 tracking-[-0.02em] text-primary hover:underline"><span>{item.title}</span><ExternalLink className="mt-1.5 size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-60" /></a>
          <p className="mt-2 max-w-2xl text-[15px] leading-6 text-muted-foreground">{item.snippet}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">{item.publishedAt && <span className="flex items-center gap-1"><CalendarDays className="size-3.5" />{item.publishedAt}</span>}<span className="flex items-center gap-1"><Check className="size-3.5" />Organic · not sponsored</span></div>
        </div>
        <BookmarkButton item={item} />
      </div>
    </article>
  ))}</div>;
}
