import { createFileRoute } from "@tanstack/react-router";
import { apiError, apiOptions, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry } from "@/lib/service-registry.server";

export const Route = createFileRoute("/api/public/v1/health")({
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
            checks: {
              registry: "reachable",
              publishedServices: registry.services.length,
            },
            responseTimeMs: Math.max(1, Math.round(performance.now() - startedAt)),
          });
        } catch {
          return apiError(request, 503, "REGISTRY_UNAVAILABLE", "The Atlas service registry is unavailable.");
        }
      },
    },
  },
});
