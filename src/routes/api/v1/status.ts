import { createFileRoute } from "@tanstack/react-router";
import { apiOptions, apiRegistryError, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry } from "@/lib/service-registry.server";
import { summarizeServices } from "@/lib/service-types";

export const Route = createFileRoute("/api/v1/status")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: async ({ request }) => {
        try {
          const registry = await fetchRegistry();
          return apiSuccess(request, {
            summary: summarizeServices(registry.services),
            services: registry.services.map(({ slug, name, status, url }) => ({
              slug,
              name,
              status,
              available: status === "operational" || status === "degraded",
              url,
            })),
          });
        } catch (error) {
          return apiRegistryError(request, error);
        }
      },
    },
  },
});
