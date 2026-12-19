import { createFileRoute } from "@tanstack/react-router";
import { apiError, apiInternalError, apiOptions, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry } from "@/lib/service-registry.server";

export const Route = createFileRoute("/api/public/v1/availability/$slug")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: async ({ request, params }) => {
        try {
          const registry = await fetchRegistry();
          const service = registry.services.find((item) => item.slug === params.slug);
          if (!service) return apiError(request, 404, "SERVICE_NOT_FOUND", "No active Atlas service uses this slug.");
          return apiSuccess(request, {
            slug: service.slug,
            status: service.status,
            available: service.status === "operational" || service.status === "degraded",
            checkedAt: registry.generatedAt,
          });
        } catch (error) {
          return apiInternalError(request, error);
        }
      },
    },
  },
});
