export const SEARCH_CATEGORIES = [
  "all",
  "images",
  "videos",
  "news",
  "maps",
  "shopping",
  "scholar",
  "books",
] as const;

export type SearchCategory = (typeof SEARCH_CATEGORIES)[number];
export type SearchTime = "any" | "day" | "week" | "month" | "year";
export type ResultStatus = "success" | "empty" | "error";

export interface SearchFilters {
  time: SearchTime;
  language: string;
  region: string;
  content: string;
}

export interface SearchURLState {
  q: string;
  type: SearchCategory;
  time: SearchTime;
  language: string;
  region: string;
  content: string;
  ai: boolean;
  page: number;
}

export interface SearchRequest {
  query: string;
  category: SearchCategory;
  filters: SearchFilters;
  page: number;
  pageSize: number;
  privateMode: boolean;
}

export interface SearchItem {
  id: string;
  category: SearchCategory;
  title: string;
  url: string;
  domain: string;
  snippet: string;
  tags: string[];
  language: string;
  region: string;
  content: string;
  ageDays: number;
  publishedAt?: string;
  image?: string;
  imageAlt?: string;
  width?: number;
  height?: number;
  license?: string;
  duration?: string;
  source?: string;
  price?: string;
  merchant?: string;
  availability?: string;
  authors?: string;
  publication?: string;
  year?: string;
  citations?: number;
  address?: string;
  rating?: string;
  placeType?: string;
  format?: string;
}

export interface SearchResponse {
  request: SearchRequest;
  status: ResultStatus;
  items: SearchItem[];
  totalSampleItems: number;
  hasMore: boolean;
  related: string[];
  spellingSuggestion?: string;
  message?: string;
}

export interface SearchService {
  search(request: SearchRequest): Promise<SearchResponse>;
  getSuggestions(query: string): Promise<string[]>;
}

export interface HistoryEntry {
  id: string;
  query: string;
  category: SearchCategory;
  searchedAt: string;
}

export interface Preferences {
  language: string;
  region: string;
  safeSearch: "moderate" | "strict" | "off";
  personalisation: boolean;
  historyPaused: boolean;
}

export interface SavedSearch {
  id: string;
  query: string;
  category: SearchCategory;
  savedAt: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  itemIds: string[];
  color: "indigo" | "green" | "amber";
}

export interface FeedbackInput {
  kind: string;
  url: string;
  details: string;
  email: string;
}

export interface FeedbackReceipt {
  id: string;
  acceptedForPhase2: boolean;
  message: string;
}
