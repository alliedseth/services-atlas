import { createFileRoute } from "@tanstack/react-router";
import { apiOptions, apiRegistryError, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry } from "@/lib/service-registry.server";

export const Route = createFileRoute("/api/v1/health")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: async ({ request }) => {
        const startedAt = performance.now();
        try {
          const registry = await fetchRegistry();
          return apiSuccess(request, {
            status: "operational",
            service: "atlas-services",
            version: "v1",
            checks: { registry: "reachable", publishedServices: registry.services.length },
            responseTimeMs: Math.max(1, Math.round(performance.now() - startedAt)),
          });
        } catch (error) {
          return apiRegistryError(request, error);
        }
      },
    },
  },
});
