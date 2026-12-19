import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { z } from "zod";
import { pageHead } from "@/lib/metadata";
import { isSearchCategory } from "@/lib/search-options";
import { searchService } from "@/lib/search-service";
import type { SearchCategory, SearchResponse, SearchTime, SearchURLState } from "@/lib/search-types";
import { SearchHeader } from "@/components/search-header";
import { SearchFiltersBar } from "@/components/search-filters";
import { AIResponsePreview } from "@/components/ai-answer-panel";
import { EmptyResults, ErrorResults, InitialEmpty, ResultsSkeleton } from "@/components/results/result-state";
import { WebResults } from "@/components/results/web-results";
import { BookResults, ImageResults, ShoppingResults, VideoResults } from "@/components/results/media-results";
import { NewsResults, ScholarResults } from "@/components/results/text-results";
import { MapsResults } from "@/components/results/maps-results";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { useAtlas } from "@/components/app-provider";

const searchSchema = z.object({
  q: z.string().default("").catch(""),
  type: z.string().default("all").catch("all"),
  time: z.string().default("any").catch("any"),
  language: z.string().default("any").catch("any"),
  region: z.string().default("any").catch("any"),
  content: z.string().default("any").catch("any"),
  ai: z.boolean().default(false).catch(false),
  page: z.number().default(1).catch(1),
});
const times: SearchTime[] = ["any", "day", "week", "month", "year"];

export const Route = createFileRoute("/search")({
  validateSearch: (raw): SearchURLState => {
    const parsed = searchSchema.parse(raw);
    return {
      ...parsed,
      type: isSearchCategory(parsed.type) ? parsed.type : "all",
      time: times.includes(parsed.time as SearchTime) ? parsed.time as SearchTime : "any",
    };
  },
  head: () => pageHead("Search results", "Explore clearly labeled development fixtures across eight search categories in the Atlas frontend preview."),
  component: SearchPage,
});

function SearchPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [response, setResponse] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);
  const { privateMode } = useAtlas();

  useEffect(() => {
    let active = true;
    setLoading(true);
    if (!search.q.trim()) { setResponse(null); setLoading(false); return; }
    void searchService.search({
      query: search.q, category: search.type, filters: { time: search.time, language: search.language, region: search.region, content: search.content },
      page: Math.max(1, search.page), pageSize: search.type === "images" ? 6 : 4, privateMode,
    }).then((next) => { if (active) { setResponse(next); setLoading(false); } });
    return () => { active = false; };
  }, [retry, search]);

  const loadMore = () => void navigate({ to: "/search", search: { ...search, page: search.page + 1 } });
  const showAI = search.type === "all" && search.ai && response?.status === "success";
  const renderResults = () => {
    if (!response || response.status !== "success") return null;
    switch (search.type) {
      case "images": return <ImageResults items={response.items} />;
      case "videos": return <VideoResults items={response.items} />;
      case "news": return <NewsResults items={response.items} />;
      case "maps": return <MapsResults items={response.items} />;
      case "shopping": return <ShoppingResults items={response.items} />;
      case "scholar": return <ScholarResults items={response.items} />;
      case "books": return <BookResults items={response.items} />;
      default: return <WebResults items={response.items} />;
    }
  };

  return <div className="min-h-screen"><SearchHeader search={search} /><main className="mx-auto max-w-[1500px] px-4 sm:px-6">
    <div className="lg:pl-[176px]"><SearchFiltersBar search={search} /></div>
    <div className={search.type === "all" ? "grid gap-8 pb-16 pt-3 lg:grid-cols-[minmax(0,760px)_minmax(300px,390px)] lg:pl-[88px]" : "pb-16 pt-3"}>
      <div className="min-w-0">
        {search.q && <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-sm font-medium text-muted-foreground">Sample {search.type} results for <span className="font-semibold text-foreground">“{search.q}”</span></h1>{response && !loading && <p className="mt-1 text-xs text-muted-foreground">{response.totalSampleItems} matching development fixtures</p>}</div>{search.type === "all" && !search.ai && response?.status === "success" && <Button variant="outline" size="sm" onClick={() => void navigate({ to: "/search", search: { ...search, ai: true } })} className="rounded-full"><Sparkles />Preview AI answer</Button>}</div>}
        {response?.spellingSuggestion && <p className="mb-5 text-sm">Did you mean <Link to="/search" search={{ ...search, q: response.spellingSuggestion, page: 1 }} className="font-semibold text-primary hover:underline">{response.spellingSuggestion}</Link>?</p>}
        {loading ? <ResultsSkeleton category={search.type} /> : !search.q ? <InitialEmpty /> : response?.status === "error" ? <ErrorResults onRetry={() => { setResponse(null); setRetry((value) => value + 1); }} /> : response?.status === "empty" ? <EmptyResults search={search} /> : renderResults()}
        {!loading && response?.status === "success" && response.hasMore && <div className="mt-8 text-center"><Button variant="outline" onClick={loadMore} className="rounded-full px-6">Load more sample results<ArrowRight /></Button><p className="mt-2 text-xs text-muted-foreground">Accessible pagination through the fixture service</p></div>}
        {!loading && response?.status === "success" && search.type !== "maps" && <section className="mt-10 border-t pt-7"><h2 className="text-lg font-bold">Related sample searches</h2><div className="mt-4 grid gap-2 sm:grid-cols-2">{response.related.map((related) => <Link key={related} to="/search" search={{ ...search, q: related, page: 1 }} className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-3 text-sm font-medium transition-colors hover:bg-accent"><Sparkles className="size-4 shrink-0 text-primary" />{related}</Link>)}</div></section>}
      </div>
      {showAI && <aside className="min-w-0 lg:sticky lg:top-[165px] lg:self-start"><AIResponsePreview query={search.q} compact /></aside>}
    </div>
  </main><SiteFooter minimal /></div>;
}
