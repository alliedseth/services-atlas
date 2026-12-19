import { describe, expect, it } from "vitest";
import { DEFAULT_FILTERS, filterSampleItems, shouldStoreQuery } from "@/lib/search-service";
import type { SearchRequest } from "@/lib/search-types";

const baseRequest: SearchRequest = {
  query: "national parks",
  category: "all",
  filters: { ...DEFAULT_FILTERS },
  page: 1,
  pageSize: 4,
  privateMode: false,
};

describe("history storage rules", () => {
  it("stores a non-empty query for a signed-in user with history enabled", () => {
    expect(shouldStoreQuery({ signedIn: true, historyPaused: false, privateMode: false, query: "national parks" })).toBe(true);
  });
  it("never stores a query in private mode", () => {
    expect(shouldStoreQuery({ signedIn: true, historyPaused: false, privateMode: true, query: "national parks" })).toBe(false);
  });
  it("never stores a query while history is paused", () => {
    expect(shouldStoreQuery({ signedIn: true, historyPaused: true, privateMode: false, query: "national parks" })).toBe(false);
  });
  it("never stores a query for a signed-out user", () => {
    expect(shouldStoreQuery({ signedIn: false, historyPaused: false, privateMode: false, query: "national parks" })).toBe(false);
  });
  it("never stores an empty query", () => {
    expect(shouldStoreQuery({ signedIn: true, historyPaused: false, privateMode: false, query: "   " })).toBe(false);
  });
});

describe("fixture search filtering", () => {
  it("returns only the selected vertical", () => {
    const items = filterSampleItems({ ...baseRequest, category: "images" });
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.category === "images")).toBe(true);
  });
  it("applies the selected time range", () => {
    const items = filterSampleItems({ ...baseRequest, filters: { ...DEFAULT_FILTERS, time: "day" } });
    expect(items.every((item) => item.ageDays <= 1)).toBe(true);
  });
  it("applies the selected category-specific content filter", () => {
    const items = filterSampleItems({ ...baseRequest, category: "books", filters: { ...DEFAULT_FILTERS, content: "ebook" } });
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.content === "ebook")).toBe(true);
  });
  it("returns no fixtures for an unrelated query", () => {
    expect(filterSampleItems({ ...baseRequest, query: "unmatched volcanic pottery taxonomy" })).toEqual([]);
  });
});
