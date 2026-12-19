export interface InspectedUrl {
  normalized: string;
  cleaned: string;
  protocol: string;
  hostname: string;
  port: string;
  pathname: string;
  origin: string;
  parameters: { key: string; value: string; tracking: boolean }[];
  removedTrackingParameters: number;
}

const trackingNames = new Set(["gclid", "dclid", "fbclid", "msclkid", "mc_cid", "mc_eid", "igshid", "ref", "ref_src"]);

export function isTrackingParameter(name: string) {
  const normalized = name.toLowerCase();
  return normalized.startsWith("utm_") || trackingNames.has(normalized);
}

export function inspectUrl(input: string): InspectedUrl {
  const trimmed = input.trim();
  if (!trimmed) throw new Error("Enter a web address to inspect.");
  const withProtocol = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const parsed = new URL(withProtocol);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Use an HTTP or HTTPS web address.");
  }
  if (!parsed.hostname.includes(".") && parsed.hostname !== "localhost") {
    throw new Error("Enter a complete address, including a valid domain.");
  }

  const cleaned = new URL(parsed.toString());
  const parameters = [...parsed.searchParams.entries()].map(([key, value]) => ({ key, value, tracking: isTrackingParameter(key) }));
  const trackingKeys = new Set(parameters.filter((parameter) => parameter.tracking).map((parameter) => parameter.key));
  for (const key of trackingKeys) cleaned.searchParams.delete(key);

  return {
    normalized: parsed.toString(),
    cleaned: cleaned.toString(),
    protocol: parsed.protocol.replace(":", ""),
    hostname: parsed.hostname,
    port: parsed.port || (parsed.protocol === "https:" ? "443" : "80"),
    pathname: parsed.pathname,
    origin: parsed.origin,
    parameters,
    removedTrackingParameters: parameters.filter((parameter) => parameter.tracking).length,
  };
}

export interface TextMetrics {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  readingMinutes: number;
}

export function getTextMetrics(text: string): TextMetrics {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/u).filter(Boolean).length : 0;
  const sentences = trimmed ? trimmed.split(/[.!?]+(?:\s|$)/u).filter((part) => part.trim()).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/u).filter((part) => part.trim()).length : 0;
  return {
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/gu, "").length,
    words,
    sentences,
    paragraphs,
    readingMinutes: words === 0 ? 0 : Math.max(1, Math.ceil(words / 200)),
  };
}

export type TextCase = "uppercase" | "lowercase" | "title" | "sentence";

export function convertTextCase(text: string, textCase: TextCase) {
  if (textCase === "uppercase") return text.toUpperCase();
  if (textCase === "lowercase") return text.toLowerCase();
  if (textCase === "title") {
    return text.toLowerCase().replace(/(^|\s)([\p{L}\p{N}])/gu, (_match, prefix: string, letter: string) => `${prefix}${letter.toUpperCase()}`);
  }
  const lower = text.toLowerCase();
  return lower.replace(/(^|[.!?]\s+)([\p{L}\p{N}])/gu, (_match, prefix: string, letter: string) => `${prefix}${letter.toUpperCase()}`);
}

export type JsonResult =
  | { ok: true; output: string; bytes: number; keys: number | null }
  | { ok: false; error: string };

export function transformJson(input: string, mode: "format" | "minify"): JsonResult {
  if (!input.trim()) return { ok: false, error: "Paste a JSON document first." };
  try {
    const parsed: unknown = JSON.parse(input);
    const output = JSON.stringify(parsed, null, mode === "format" ? 2 : 0);
    return {
      ok: true,
      output,
      bytes: new TextEncoder().encode(output).length,
      keys: parsed && typeof parsed === "object" && !Array.isArray(parsed) ? Object.keys(parsed).length : null,
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "The JSON document is invalid." };
  }
}
