import { BookOpen, GraduationCap, Image, Map, Newspaper, Search, ShoppingBag, Video } from "lucide-react";
import type { SearchCategory } from "./search-types";

export const CATEGORY_OPTIONS = [
  { value: "all", label: "All", icon: Search },
  { value: "images", label: "Images", icon: Image },
  { value: "videos", label: "Videos", icon: Video },
  { value: "news", label: "News", icon: Newspaper },
  { value: "maps", label: "Maps", icon: Map },
  { value: "shopping", label: "Shopping", icon: ShoppingBag },
  { value: "scholar", label: "Scholar", icon: GraduationCap },
  { value: "books", label: "Books", icon: BookOpen },
] satisfies { value: SearchCategory; label: string; icon: typeof Search }[];

export const CONTENT_FILTERS: Record<SearchCategory, { label: string; options: { value: string; label: string }[] }> = {
  all: { label: "Content type", options: [{ value: "guide", label: "Guides" }, { value: "reference", label: "Reference" }] },
  images: { label: "Image type", options: [{ value: "photograph", label: "Photographs" }, { value: "illustration", label: "Illustrations" }] },
  videos: { label: "Duration", options: [{ value: "short", label: "Under 10 minutes" }, { value: "long", label: "Over 10 minutes" }] },
  news: { label: "Coverage", options: [{ value: "latest", label: "Latest updates" }, { value: "analysis", label: "Analysis" }] },
  maps: { label: "Place type", options: [{ value: "park", label: "Parks" }, { value: "landmark", label: "Landmarks" }, { value: "museum", label: "Visitor centers" }] },
  shopping: { label: "Availability", options: [{ value: "in-stock", label: "Sample in stock" }, { value: "online", label: "Online only" }] },
  scholar: { label: "Publication type", options: [{ value: "journal", label: "Journal articles" }, { value: "report", label: "Reports" }, { value: "conference", label: "Conference papers" }] },
  books: { label: "Format", options: [{ value: "ebook", label: "Ebooks" }, { value: "print", label: "Print books" }] },
};

export function isSearchCategory(value: string | undefined): value is SearchCategory {
  return CATEGORY_OPTIONS.some((category) => category.value === value);
}
