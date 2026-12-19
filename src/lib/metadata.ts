export function pageHead(title: string, description: string) {
  const fullTitle = title === "Atlas Services" ? "Atlas Services — Tools for the Atlas ecosystem" : `${title} · Atlas Services`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
