import { ATLAS_ALLOWED_ORIGINS } from "./ecosystem";

interface ApiEnvelopeMeta {
  apiVersion: "v1";
  requestId: string;
  timestamp: string;
  [key: string]: unknown;
}

function responseHeaders(request: Request, methods: string, cache: "no-store" | "public") {
  const headers = new Headers({
    "Cache-Control":
      cache === "public" ? "public, max-age=30, stale-while-revalidate=60" : "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Methods": methods,
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  });
  const origin = request.headers.get("Origin");
  if (origin && ATLAS_ALLOWED_ORIGINS.includes(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  }
  return headers;
}

export function apiSuccess<T>(
  request: Request,
  data: T,
  options: {
    status?: number;
    meta?: Record<string, unknown>;
    cache?: "no-store" | "public";
    methods?: string;
  } = {},
) {
  const meta: ApiEnvelopeMeta = {
    apiVersion: "v1",
    requestId: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    ...options.meta,
  };
  return Response.json(
    { data, meta },
    {
      status: options.status ?? 200,
      headers: responseHeaders(
        request,
        options.methods ?? "GET, OPTIONS",
        options.cache ?? "no-store",
      ),
    },
  );
}

export function apiError(
  request: Request,
  status: number,
  code: string,
  message: string,
  methods = "GET, OPTIONS",
) {
  const meta: ApiEnvelopeMeta = {
    apiVersion: "v1",
    requestId: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };
  return Response.json(
    { error: { code, message }, meta },
    { status, headers: responseHeaders(request, methods, "no-store") },
  );
}

export function apiOptions(request: Request, methods = "GET, OPTIONS") {
  return new Response(null, {
    status: 204,
    headers: responseHeaders(request, methods, "no-store"),
  });
}

export function apiInternalError(request: Request, error: unknown, methods = "GET, OPTIONS") {
  console.error("Atlas Services API request failed", error);
  return apiError(
    request,
    500,
    "INTERNAL_ERROR",
    "The Atlas Services API could not complete this request.",
    methods,
  );
}

export function apiRegistryError(request: Request, error: unknown, methods = "GET, OPTIONS") {
  console.error("Atlas Services registry request failed", error);
  const timedOut =
    error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
  return apiError(
    request,
    timedOut ? 504 : 503,
    timedOut ? "REGISTRY_TIMEOUT" : "REGISTRY_UNAVAILABLE",
    timedOut
      ? "The Atlas service registry did not respond before the request timed out."
      : "The Atlas service registry is temporarily unavailable.",
    methods,
  );
}
