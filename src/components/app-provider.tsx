import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SAMPLE_BOOKMARK_IDS, SAMPLE_COLLECTIONS, SAMPLE_HISTORY, SAMPLE_SAVED_SEARCHES } from "@/lib/fixtures";
import { shouldStoreQuery } from "@/lib/search-service";
import type { Collection, HistoryEntry, Preferences, SavedSearch, SearchCategory } from "@/lib/search-types";

export type ThemeChoice = "light" | "dark" | "system";
export interface PreviewUser { name: string; email: string }

interface AtlasContextValue {
  theme: ThemeChoice;
  setTheme: (theme: ThemeChoice) => void;
  user: PreviewUser | null;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  privateMode: boolean;
  setPrivateMode: (enabled: boolean) => void;
  preferences: Preferences;
  updatePreferences: (patch: Partial<Preferences>) => void;
  history: HistoryEntry[];
  recordQuery: (query: string, category: SearchCategory) => void;
  deleteHistory: (id: string) => void;
  deleteHistoryBefore: (isoDate: string) => void;
  clearHistory: () => void;
  savedSearches: SavedSearch[];
  saveSearch: (query: string, category: SearchCategory) => void;
  removeSavedSearch: (id: string) => void;
  bookmarkIds: string[];
  toggleBookmark: (id: string) => void;
  collections: Collection[];
  createCollection: (name: string, description: string) => void;
  deleteCollection: (id: string) => void;
  resetPreviewData: () => void;
}

const AtlasContext = createContext<AtlasContextValue | null>(null);

const DEFAULT_PREFERENCES: Preferences = {
  language: "en",
  region: "us",
  safeSearch: "moderate",
  personalisation: true,
  historyPaused: false,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeChoice>("system");
  const [user, setUser] = useState<PreviewUser | null>(null);
  const [privateMode, setPrivateMode] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
  const [history, setHistory] = useState<HistoryEntry[]>(SAMPLE_HISTORY);
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(SAMPLE_SAVED_SEARCHES);
  const [bookmarkIds, setBookmarkIds] = useState<string[]>(SAMPLE_BOOKMARK_IDS);
  const [collections, setCollections] = useState<Collection[]>(SAMPLE_COLLECTIONS);

  useEffect(() => {
    const saved = window.localStorage.getItem("atlas-theme");
    if (saved === "light" || saved === "dark" || saved === "system") setThemeState(saved);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => document.documentElement.classList.toggle("dark", theme === "dark" || (theme === "system" && media.matches));
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);

  const value = useMemo<AtlasContextValue>(() => ({
    theme,
    setTheme: (next) => {
      setThemeState(next);
      window.localStorage.setItem("atlas-theme", next);
    },
    user,
    signIn: (email, name) => setUser({ email, name: name ?? email.split("@")[0] ?? "Explorer" }),
    signOut: () => { setUser(null); setPrivateMode(false); },
    privateMode,
    setPrivateMode,
    preferences,
    updatePreferences: (patch) => setPreferences((current) => ({ ...current, ...patch })),
    history,
    recordQuery: (query, category) => {
      if (!shouldStoreQuery({ signedIn: Boolean(user), historyPaused: preferences.historyPaused, privateMode, query })) return;
      const entry: HistoryEntry = {
        id: `query-${Date.now()}`,
        query: query.trim(),
        category,
        searchedAt: new Date().toISOString(),
      };
      setHistory((current) => [entry, ...current.filter((item) => item.query.toLowerCase() !== entry.query.toLowerCase() || item.category !== category)]);
    },
    deleteHistory: (id) => setHistory((current) => current.filter((item) => item.id !== id)),
    deleteHistoryBefore: (isoDate) => {
      const cutoff = new Date(isoDate).getTime();
      if (Number.isNaN(cutoff)) return;
      setHistory((current) => current.filter((item) => new Date(item.searchedAt).getTime() >= cutoff));
    },
    clearHistory: () => setHistory([]),
    savedSearches,
    saveSearch: (query, category) => {
      const clean = query.trim();
      if (!clean) return;
      setSavedSearches((current) => {
        if (current.some((item) => item.query.toLowerCase() === clean.toLowerCase() && item.category === category)) return current;
        return [{ id: `saved-${Date.now()}`, query: clean, category, savedAt: new Date().toISOString() }, ...current];
      });
    },
    removeSavedSearch: (id) => setSavedSearches((current) => current.filter((item) => item.id !== id)),
    bookmarkIds,
    toggleBookmark: (id) => setBookmarkIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]),
    collections,
    createCollection: (name, description) => setCollections((current) => [
      { id: `collection-${Date.now()}`, name: name.trim(), description: description.trim(), itemIds: [], color: "amber" },
      ...current,
    ]),
    deleteCollection: (id) => setCollections((current) => current.filter((item) => item.id !== id)),
    resetPreviewData: () => {
      setUser(null);
      setHistory([]);
      setSavedSearches([]);
      setBookmarkIds([]);
      setCollections([]);
      setPreferences(DEFAULT_PREFERENCES);
      setPrivateMode(false);
    },
  }), [bookmarkIds, collections, history, preferences, privateMode, savedSearches, theme, user]);

  return <AtlasContext.Provider value={value}>{children}</AtlasContext.Provider>;
}

export function useAtlas() {
  const context = useContext(AtlasContext);
  if (!context) throw new Error("useAtlas must be used within AppProvider");
  return context;
}
