import { createFileRoute } from "@tanstack/react-router";
import { timingSafeEqual } from "crypto";
import { z } from "zod";
import { apiError, apiInternalError, apiOptions, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry, toServiceDefinition } from "@/lib/service-registry.server";
import { serviceStatuses } from "@/lib/service-types";

const methods = "GET, POST, OPTIONS";
const filterSchema = z.object({
  category: z.string().max(100).default(""),
  status: z.string().max(30).default(""),
  q: z.string().max(200).default(""),
});
const registrationSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80),
  name: z.string().trim().min(2).max(100),
  tagline: z.string().trim().min(2).max(180),
  description: z.string().trim().min(10).max(2000),
  categorySlug: z.string().regex(/^[a-z0-9-]+$/),
  url: z.url().refine((value) => value.startsWith("https://"), "Only HTTPS service URLs are allowed."),
  version: z.string().trim().min(1).max(30).default("1.0.0"),
  status: z.enum(serviceStatuses).default("operational"),
  isActive: z.boolean().default(true),
  capabilities: z.array(z.string().trim().min(1).max(100)).max(20).default([]),
  metadata: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])).default({}),
  sortOrder: z.number().int().min(0).max(100000).default(100),
});

function isAuthorized(request: Request) {
  const expected = process.env["ATLAS_SERVICES_API_KEY"];
  if (!expected) return false;
  const authorization = request.headers.get("Authorization") ?? "";
  const provided = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  const providedBytes = Buffer.from(provided);
  const expectedBytes = Buffer.from(expected);
  return providedBytes.length === expectedBytes.length && timingSafeEqual(providedBytes, expectedBytes);
}

export const Route = createFileRoute("/api/public/v1/services")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request, methods),
      GET: async ({ request }) => {
        try {
          const url = new URL(request.url);
          const filters = filterSchema.parse({
            category: url.searchParams.get("category") ?? "",
            status: url.searchParams.get("status") ?? "",
            q: url.searchParams.get("q") ?? "",
          });
          if (filters.status && !serviceStatuses.includes(filters.status as (typeof serviceStatuses)[number])) {
            return apiError(request, 400, "INVALID_STATUS", "Status must be operational, degraded, maintenance, or offline.", methods);
          }
          const registry = await fetchRegistry();
          const needle = filters.q.trim().toLowerCase();
          const services = registry.services.filter((service) => {
            if (filters.category && service.category.slug !== filters.category) return false;
            if (filters.status && service.status !== filters.status) return false;
            if (needle && !`${service.name} ${service.tagline} ${service.description} ${service.capabilities.join(" ")}`.toLowerCase().includes(needle)) return false;
            return true;
          });
          return apiSuccess(request, services, { meta: { count: services.length }, cache: "public", methods });
        } catch (error) {
          if (error instanceof z.ZodError) return apiError(request, 400, "INVALID_QUERY", "The service filters are invalid.", methods);
          return apiInternalError(request, error, methods);
        }
      },
      POST: async ({ request }) => {
        if (!isAuthorized(request)) {
          return apiError(request, 401, "UNAUTHORIZED", "A valid Atlas Services API key is required.", methods);
        }
        try {
          const body: unknown = await request.json();
          const parsed = registrationSchema.safeParse(body);
          if (!parsed.success) {
            return apiError(request, 400, "INVALID_SERVICE", "The service registration does not match the API contract.", methods);
          }
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data: category, error: categoryError } = await supabaseAdmin
            .from("service_categories")
            .select("*")
            .eq("slug", parsed.data.categorySlug)
            .single();
          if (categoryError || !category) {
            return apiError(request, 400, "UNKNOWN_CATEGORY", "Register the service under an existing category.", methods);
          }
          const { data: created, error } = await supabaseAdmin.from("services").insert({
            slug: parsed.data.slug,
            name: parsed.data.name,
            tagline: parsed.data.tagline,
            description: parsed.data.description,
            category_id: category.id,
            url: parsed.data.url,
            version: parsed.data.version,
            status: parsed.data.status,
            is_active: parsed.data.isActive,
            capabilities: parsed.data.capabilities,
            metadata: parsed.data.metadata,
            sort_order: parsed.data.sortOrder,
          }).select("*").single();
          if (error) {
            if (error.code === "23505") return apiError(request, 409, "SERVICE_EXISTS", "A service with this slug already exists.", methods);
            throw error;
          }
          return apiSuccess(request, toServiceDefinition(created, category), { status: 201, methods });
        } catch (error) {
          if (error instanceof SyntaxError) return apiError(request, 400, "INVALID_JSON", "Send a valid JSON request body.", methods);
          return apiInternalError(request, error, methods);
        }
      },
    },
  },
});
