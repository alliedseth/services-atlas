import { useNavigate } from "@tanstack/react-router";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CONTENT_FILTERS } from "@/lib/search-options";
import type { SearchTime, SearchURLState } from "@/lib/search-types";

interface FilterSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

function FilterSelect({ label, value, onChange, options }: FilterSelectProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="h-8 w-auto min-w-[112px] rounded-full border-transparent bg-secondary px-3 text-xs font-medium shadow-none hover:bg-accent"><SelectValue /></SelectTrigger>
      <SelectContent className="rounded-xl"><SelectItem value="any">Any {label.toLowerCase()}</SelectItem>{options.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
    </Select>
  );
}

export function SearchFiltersBar({ search }: { search: SearchURLState }) {
  const navigate = useNavigate();
  const update = (key: "time" | "language" | "region" | "content", value: string) => {
    void navigate({ to: "/search", search: { ...search, [key]: value, page: 1 } });
  };
  const hasFilters = search.time !== "any" || search.language !== "any" || search.region !== "any" || search.content !== "any";
  const content = CONTENT_FILTERS[search.type];
  return (
    <div className="scrollbar-none flex items-center gap-2 overflow-x-auto py-3" aria-label="Search filters">
      <SlidersHorizontal className="mr-1 size-4 shrink-0 text-muted-foreground" />
      <FilterSelect label="Time range" value={search.time} onChange={(value) => update("time", value)} options={[{ value: "day", label: "Past 24 hours" }, { value: "week", label: "Past week" }, { value: "month", label: "Past month" }, { value: "year", label: "Past year" }]} />
      <FilterSelect label="Language" value={search.language} onChange={(value) => update("language", value)} options={[{ value: "en", label: "English" }, { value: "es", label: "Spanish" }, { value: "fr", label: "French" }]} />
      <FilterSelect label="Region" value={search.region} onChange={(value) => update("region", value)} options={[{ value: "us", label: "United States" }, { value: "ca", label: "Canada" }, { value: "global", label: "Global" }]} />
      <FilterSelect label={content.label} value={search.content} onChange={(value) => update("content", value)} options={content.options} />
      {hasFilters && <Button variant="ghost" size="sm" onClick={() => void navigate({ to: "/search", search: { ...search, time: "any" as SearchTime, language: "any", region: "any", content: "any", page: 1 } })} className="shrink-0 rounded-full text-xs"><RotateCcw />Reset</Button>}
    </div>
  );
}
