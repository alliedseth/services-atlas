import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Clock3, EyeOff, Sparkles } from "lucide-react";
import { pageHead } from "@/lib/metadata";
import { CATEGORY_OPTIONS } from "@/lib/search-options";
import type { SearchCategory } from "@/lib/search-types";
import { SearchBox } from "@/components/search-box";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useAtlas } from "@/components/app-provider";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => pageHead("Search with a wider point of view", "Atlas Search is a polished development preview for web, image, video, news, map, shopping, scholarly, and book discovery."),
  component: HomePage,
});

function HomePage() {
  const [category, setCategory] = useState<SearchCategory>("all");
  const { user, history, privateMode } = useAtlas();
  const navigate = useNavigate();
  const goToSample = (query: string, type: SearchCategory = category) => {
    void navigate({ to: "/search", search: { q: query, type, time: "any", language: "any", region: "any", content: "any", ai: type === "all", page: 1 } });
  };
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 flex-col px-5 pb-20 pt-10 sm:px-8 sm:pt-16 lg:pt-20">
        <section className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-xs">
            <Sparkles className="size-3.5 text-primary" />Search, with room to think
          </div>
          <h1 className="text-balance font-display text-[2.65rem] font-extrabold leading-[1.08] tracking-[-0.055em] sm:text-6xl">
            Where will your curiosity<br className="hidden sm:block" /> take you <span className="text-primary">next?</span>
          </h1>
          <p className="mt-5 max-w-xl text-balance text-base leading-7 text-muted-foreground sm:text-lg">One calm place to discover useful sources, fresh perspectives, and the world around you.</p>
          {privateMode && <div className="mt-4 flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium"><EyeOff className="size-3.5" />Private mode is on. Searches won't be added to preview history.</div>}
          <div className="mt-8 flex w-full justify-center"><SearchBox category={category} autoFocus /></div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button form="atlas-home-search" type="submit" className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Atlas Search</button>
            <button type="button" onClick={() => goToSample("national parks", "all")} className="inline-flex h-10 items-center gap-2 rounded-full border bg-card px-5 text-sm font-semibold transition-colors hover:bg-accent">Take me somewhere <ArrowRight className="size-4" /></button>
          </div>
          <div className="mt-8 flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Search categories">
            {CATEGORY_OPTIONS.map((option) => (
              <button key={option.value} type="button" aria-pressed={category === option.value} onClick={() => setCategory(option.value)} className={cn("inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all", category === option.value ? "border-primary/30 bg-brand-soft text-brand-soft-foreground" : "bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground")}>
                <option.icon className="size-4" />{option.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 w-full max-w-3xl sm:mt-20" aria-labelledby="explore-title">
          {user && history.length > 0 ? (
            <>
              <div className="mb-4 flex items-center justify-between"><h2 id="explore-title" className="flex items-center gap-2 text-sm font-semibold"><Clock3 className="size-4 text-muted-foreground" />Pick up where you left off</h2><button onClick={() => void navigate({ to: "/history" })} className="text-sm font-medium text-primary hover:underline">View history</button></div>
              <div className="grid gap-2 sm:grid-cols-2">{history.slice(0, 4).map((item) => <button key={item.id} onClick={() => goToSample(item.query, item.category)} className="group flex items-center gap-3 rounded-xl border bg-card px-4 py-3 text-left transition-colors hover:border-primary/30"><Clock3 className="size-4 text-muted-foreground" /><span className="min-w-0 flex-1 truncate text-sm">{item.query}</span><ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" /></button>)}</div>
            </>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between"><h2 id="explore-title" className="text-sm font-semibold">Try the development preview</h2><span className="text-xs text-muted-foreground">Sample queries · not trending</span></div>
              <div className="flex flex-wrap gap-2">{["national parks", "national parks conservation", "national parks field guide"].map((query) => <button key={query} onClick={() => goToSample(query)} className="rounded-full bg-secondary px-4 py-2 text-sm text-secondary-foreground transition-colors hover:bg-accent">{query}</button>)}</div>
            </>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
