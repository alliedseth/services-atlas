import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { apiError, apiOptions, apiRegistryError, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry } from "@/lib/service-registry.server";
import { serviceStatuses } from "@/lib/service-types";

const querySchema = z.object({
  category: z.string().max(100).default(""),
  status: z.string().max(30).default(""),
  q: z.string().max(200).default(""),
});

export const Route = createFileRoute("/api/v1/services")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: async ({ request }) => {
        try {
          const url = new URL(request.url);
          const parsed = querySchema.safeParse({
            category: url.searchParams.get("category") ?? "",
            status: url.searchParams.get("status") ?? "",
            q: url.searchParams.get("q") ?? "",
          });
          if (!parsed.success) {
            return apiError(request, 400, "INVALID_QUERY", "The service filters are invalid.");
          }
          const filters = parsed.data;
          if (
            filters.status &&
            !serviceStatuses.includes(filters.status as (typeof serviceStatuses)[number])
          ) {
            return apiError(
              request,
              400,
              "INVALID_STATUS",
              "Status must be operational, degraded, maintenance, or offline.",
            );
          }
          const registry = await fetchRegistry();
          const needle = filters.q.trim().toLowerCase();
          const services = registry.services.filter((service) => {
            if (filters.category && service.category.slug !== filters.category) return false;
            if (filters.status && service.status !== filters.status) return false;
            if (
              needle &&
              !`${service.name} ${service.tagline} ${service.description} ${service.capabilities.join(" ")}`
                .toLowerCase()
                .includes(needle)
            ) {
              return false;
            }
            return true;
          });
          return apiSuccess(request, services, {
            meta: { count: services.length },
            cache: "public",
          });
        } catch (error) {
          return apiRegistryError(request, error);
        }
      },
    },
  },
});
