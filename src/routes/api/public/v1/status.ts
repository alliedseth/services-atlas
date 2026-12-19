import { createFileRoute } from "@tanstack/react-router";
import { apiInternalError, apiOptions, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry } from "@/lib/service-registry.server";
import { summarizeServices } from "@/lib/service-types";

export const Route = createFileRoute("/api/public/v1/status")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: async ({ request }) => {
        try {
          const registry = await fetchRegistry();
          return apiSuccess(request, {
            summary: summarizeServices(registry.services),
            services: registry.services.map((service) => ({
              slug: service.slug,
              name: service.name,
              status: service.status,
              available: service.status === "operational" || service.status === "degraded",
              url: service.url,
            })),
          });
        } catch (error) {
          return apiInternalError(request, error);
        }
      },
    },
  },
});
