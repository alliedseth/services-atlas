import { RELATED_SEARCHES, SAMPLE_ITEMS, SAMPLE_SUGGESTIONS } from "./fixtures";
import type { SearchRequest, SearchResponse, SearchService } from "./search-types";

export const DEFAULT_FILTERS = {
  time: "any",
  language: "any",
  region: "any",
  content: "any",
} as const;

const TIME_LIMITS = { any: Infinity, day: 1, week: 7, month: 31, year: 366 } as const;

export function normaliseQuery(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function matchesSampleQuery(item: SearchItemLike, query: string): boolean {
  const terms = normaliseQuery(query).toLowerCase().split(" ").filter((term) => term.length > 1);
  if (terms.length === 0) return false;
  const haystack = [item.title, item.snippet, ...item.tags].join(" ").toLowerCase();
  return terms.some((term) => haystack.includes(term));
}

type SearchItemLike = Pick<(typeof SAMPLE_ITEMS)[number], "title" | "snippet" | "tags">;

export function filterSampleItems(request: SearchRequest) {
  const categoryItems = SAMPLE_ITEMS.filter((item) => item.category === request.category);
  return categoryItems.filter((item) => {
    if (!matchesSampleQuery(item, request.query)) return false;
    if (item.ageDays > TIME_LIMITS[request.filters.time]) return false;
    if (request.filters.language !== "any" && item.language !== request.filters.language) return false;
    if (request.filters.region !== "any" && item.region !== request.filters.region) return false;
    if (request.filters.content !== "any" && item.content !== request.filters.content) return false;
    return true;
  });
}

export function shouldStoreQuery(options: {
  signedIn: boolean;
  historyPaused: boolean;
  privateMode: boolean;
  query: string;
}): boolean {
  return Boolean(
    options.signedIn &&
      normaliseQuery(options.query) &&
      !options.historyPaused &&
      !options.privateMode,
  );
}

class FixtureSearchService implements SearchService {
  async search(request: SearchRequest): Promise<SearchResponse> {
    // This deterministic fixture adapter is replaced by a real search adapter in Phase 2.
    await new Promise((resolve) => setTimeout(resolve, 280));
    if (normaliseQuery(request.query).toLowerCase() === "service error") {
      return {
        request, status: "error", items: [], totalSampleItems: 0, hasMore: false, related: [],
        message: "The sample service was asked to demonstrate an error state.",
      };
    }
    const filtered = filterSampleItems(request);
    const start = Math.max(0, request.page - 1) * request.pageSize;
    const items = filtered.slice(0, start + request.pageSize);
    const suggestion = normaliseQuery(request.query).toLowerCase() === "national parkks" ? "national parks" : undefined;
    return {
      request,
      status: items.length > 0 ? "success" : "empty",
      items,
      totalSampleItems: filtered.length,
      hasMore: items.length < filtered.length,
      related: RELATED_SEARCHES,
      ...(suggestion ? { spellingSuggestion: suggestion } : {}),
    };
  }

  async getSuggestions(query: string): Promise<string[]> {
    const needle = normaliseQuery(query).toLowerCase();
    if (!needle) return SAMPLE_SUGGESTIONS.slice(0, 5);
    return SAMPLE_SUGGESTIONS.filter((suggestion) => suggestion.includes(needle)).slice(0, 6);
  }
}

// The only service instance imported by the UI. Phase 2 can provide an HTTP adapter
// implementing the same SearchService contract without rewriting result components.
export const searchService: SearchService = new FixtureSearchService();
