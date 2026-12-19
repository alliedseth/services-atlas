import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, LoaderCircle, Search, X } from "lucide-react";
import { searchService } from "@/lib/search-service";
import { cn } from "@/lib/utils";
import type { SearchCategory } from "@/lib/search-types";
import { useAtlas } from "./app-provider";

interface SearchBoxProps {
  initialQuery?: string;
  category?: SearchCategory;
  variant?: "home" | "header";
  autoFocus?: boolean;
}

export function SearchBox({ initialQuery = "", category = "all", variant = "home", autoFocus = false }: SearchBoxProps) {
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { recordQuery, history, user, privateMode } = useAtlas();
  const listId = useId();

  useEffect(() => setQuery(initialQuery), [initialQuery]);

  useEffect(() => {
    if (!open) return;
    let current = true;
    setLoading(true);
    const timer = window.setTimeout(() => {
      void searchService.getSuggestions(query).then((items) => {
        if (!current) return;
        setSuggestions(items);
        setActiveIndex(-1);
        setLoading(false);
      });
    }, 120);
    return () => { current = false; window.clearTimeout(timer); };
  }, [open, query]);

  const submitQuery = (value: string) => {
    const clean = value.trim();
    if (!clean) { inputRef.current?.focus(); return; }
    recordQuery(clean, category);
    setOpen(false);
    void navigate({
      to: "/search",
      search: { q: clean, type: category, time: "any", language: "any", region: "any", content: "any", ai: false, page: 1 },
    });
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const selected = activeIndex >= 0 ? (user && !query ? history[activeIndex]?.query : suggestions[activeIndex]) : undefined;
    submitQuery(selected ?? query);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault(); setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, suggestions.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault(); setActiveIndex((index) => Math.max(index - 1, -1));
    } else if (event.key === "Escape") {
      setOpen(false); setActiveIndex(-1);
    }
  };

  const recent = user && !query ? history.slice(0, 4) : [];
  const showRecent = open && recent.length > 0;

  return (
    <div className={cn("relative w-full", variant === "home" ? "max-w-[720px]" : "max-w-[680px]")}>
      <form id={variant === "home" ? "atlas-home-search" : undefined} onSubmit={onSubmit} role="search" className={cn(
        "relative flex items-center rounded-full border bg-card shadow-search transition-[border-color,box-shadow] focus-within:border-primary/60 focus-within:ring-4 focus-within:ring-primary/10",
        variant === "home" ? "h-16 pl-5 pr-2 sm:pl-6" : "h-12 pl-4 pr-1.5",
      )}>
        <Search className={cn("shrink-0 text-muted-foreground", variant === "home" ? "size-5" : "size-[18px]")} />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => { setQuery(event.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 100)}
          onKeyDown={onKeyDown}
          autoFocus={autoFocus}
          autoComplete="off"
          aria-label="Search Atlas"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
          role="combobox"
          placeholder={privateMode ? "Search privately" : "Search the web, ideas, places, and more"}
          className={cn("min-w-0 flex-1 bg-transparent px-3 text-foreground outline-hidden placeholder:text-muted-foreground/80", variant === "home" ? "text-base sm:text-lg" : "text-[15px]")}
        />
        {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); inputRef.current?.focus(); }} className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"><X className="size-4" /></button>}
        <button type="submit" aria-label="Submit search" className={cn("grid shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95", variant === "home" ? "size-12" : "size-9")}>
          <Search className={variant === "home" ? "size-5" : "size-4"} />
        </button>
      </form>
      {open && (showRecent || suggestions.length > 0 || loading) && (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border bg-popover p-2 text-popover-foreground shadow-lifted animate-fade-up">
          {showRecent && <div className="mb-1 flex items-center gap-2 px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground"><Clock3 className="size-3.5" />Recent searches</div>}
          <ul id={listId} role="listbox" aria-label="Search suggestions">
            {showRecent ? recent.map((item, index) => (
              <li key={item.id} id={`${listId}-${index}`} role="option" aria-selected={activeIndex === index}>
                <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => submitQuery(item.query)} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm", activeIndex === index && "bg-accent")}>
                  <Clock3 className="size-4 text-muted-foreground" /><span className="min-w-0 flex-1 truncate">{item.query}</span><ArrowUpRight className="size-4 text-muted-foreground" />
                </button>
              </li>
            )) : suggestions.map((suggestion, index) => (
              <li key={suggestion} id={`${listId}-${index}`} role="option" aria-selected={activeIndex === index}>
                <button type="button" onMouseDown={(event) => event.preventDefault()} onMouseEnter={() => setActiveIndex(index)} onClick={() => submitQuery(suggestion)} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm", activeIndex === index ? "bg-accent text-accent-foreground" : "hover:bg-accent/60")}>
                  <Search className="size-4 shrink-0 text-muted-foreground" /><span className="min-w-0 flex-1 truncate">{suggestion}</span><ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
          {loading && <div className="flex items-center gap-2 border-t px-3 py-2 text-xs text-muted-foreground"><LoaderCircle className="size-3 animate-spin" />Loading sample suggestions</div>}
          <div className="border-t px-3 py-2 text-[11px] text-muted-foreground">Suggestions are local development fixtures, not live trends.</div>
        </div>
      )}
    </div>
  );
}
