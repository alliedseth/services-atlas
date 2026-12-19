import { Link } from "@tanstack/react-router";
import { Bookmark, EyeOff, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Brand } from "./brand";
import { SearchBox } from "./search-box";
import { ThemeToggle } from "./theme-toggle";
import { useAtlas } from "./app-provider";
import { CATEGORY_OPTIONS } from "@/lib/search-options";
import type { SearchURLState } from "@/lib/search-types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SearchHeader({ search }: { search: SearchURLState }) {
  const { privateMode, saveSearch, savedSearches } = useAtlas();
  const isSaved = savedSearches.some(
    (item) => item.query.toLowerCase() === search.q.toLowerCase() && item.category === search.type,
  );
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
        <div className="flex min-h-[76px] items-center gap-3 py-3 lg:gap-7">
          <Brand className="hidden sm:inline-flex" />
          <Brand compact className="sm:hidden" />
          <div className="min-w-0 flex-1">
            <SearchBox initialQuery={search.q} category={search.type} variant="header" />
          </div>
          <div className="flex shrink-0 items-center gap-0.5">
            {privateMode && (
              <span className="mr-1 hidden items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium xl:flex">
                <EyeOff className="size-3.5" />
                Private
              </span>
            )}
            <Button
              variant="ghost"
              size="icon"
              aria-label={isSaved ? "Search saved" : "Save this search"}
              disabled={!search.q || isSaved}
              onClick={() => {
                saveSearch(search.q, search.type);
                toast("Search saved in the preview library");
              }}
              className="hidden rounded-full sm:inline-flex"
            >
              <Bookmark className={cn(isSaved && "fill-current text-primary")} />
            </Button>
            <ThemeToggle />
            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label="Account"
              className="rounded-full"
            >
              <Link to="/account">
                <UserRound />
              </Link>
            </Button>
          </div>
        </div>
        <nav
          aria-label="Search categories"
          className="scrollbar-none flex gap-1 overflow-x-auto pb-0 lg:pl-[176px]"
        >
          {CATEGORY_OPTIONS.map((option) => {
            const active = option.value === search.type;
            return (
              <Link
                key={option.value}
                to="/search"
                search={{
                  ...search,
                  type: option.value,
                  content: "any",
                  page: 1,
                  ai: option.value === "all" ? search.ai : false,
                }}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex shrink-0 items-center gap-1.5 px-3 py-3 text-sm font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <option.icon className="size-4" />
                {option.label}
                {active && (
                  <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
      {search.q && (
        <div className="border-t bg-secondary/45 px-4 py-2 text-center text-xs text-muted-foreground">
          Development preview · Results below are isolated sample fixtures, not live search.
        </div>
      )}
    </header>
  );
}
