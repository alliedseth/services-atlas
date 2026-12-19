import { AlertCircle, ArrowRight, FileQuestion, SearchX } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { SearchCategory, SearchURLState } from "@/lib/search-types";

export function ResultsSkeleton({ category }: { category: SearchCategory }) {
  if (category === "images") return <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="aspect-[4/3] rounded-2xl" />)}</div>;
  if (category === "maps") return <div className="grid h-[520px] gap-4 md:grid-cols-[320px_1fr]"><Skeleton className="rounded-2xl" /><Skeleton className="rounded-2xl" /></div>;
  return <div className="grid gap-7 py-4" aria-label="Loading sample results" aria-busy="true">{Array.from({ length: 4 }, (_, index) => <div key={index} className="flex gap-4"><Skeleton className="size-10 shrink-0 rounded-xl" /><div className="flex-1 space-y-3"><Skeleton className="h-3 w-1/3" /><Skeleton className="h-5 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></div></div>)}</div>;
}

export function EmptyResults({ search }: { search: SearchURLState }) {
  const navigate = useNavigate();
  const hasFilters = search.time !== "any" || search.language !== "any" || search.region !== "any" || search.content !== "any";
  return (
    <section className="flex flex-col items-center rounded-2xl border border-dashed px-6 py-16 text-center">
      <div className="grid size-14 place-items-center rounded-2xl bg-secondary text-muted-foreground"><SearchX className="size-6" /></div>
      <h2 className="mt-5 text-xl font-bold tracking-tight">No sample matches found</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">The small development fixture set doesn't have a match for “{search.q}” with these filters. Try broader words or reset the filters.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {hasFilters && <Button onClick={() => void navigate({ to: "/search", search: { ...search, time: "any", language: "any", region: "any", content: "any", page: 1 } })}>Clear filters</Button>}
        <Button variant={hasFilters ? "outline" : "default"} onClick={() => void navigate({ to: "/search", search: { ...search, q: "national parks", time: "any", language: "any", region: "any", content: "any", page: 1 } })}>Try “national parks”<ArrowRight /></Button>
      </div>
    </section>
  );
}

export function ErrorResults({ onRetry }: { onRetry: () => void }) {
  return <section role="alert" className="flex flex-col items-center rounded-2xl border border-destructive/25 bg-destructive/5 px-6 py-16 text-center"><AlertCircle className="size-8 text-destructive" /><h2 className="mt-4 text-xl font-bold">This search couldn't be loaded</h2><p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">You're viewing the intentional error state of the fixture service. No network request was made.</p><Button onClick={onRetry} className="mt-6">Retry sample search</Button></section>;
}

export function InitialEmpty() {
  return <section className="flex flex-col items-center rounded-2xl border border-dashed px-6 py-16 text-center"><FileQuestion className="size-8 text-muted-foreground" /><h2 className="mt-4 text-xl font-bold">Start with a question or topic</h2><p className="mt-2 text-sm text-muted-foreground">Use the search bar above to explore the isolated sample library.</p></section>;
}
