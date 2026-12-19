import { createFileRoute } from "@tanstack/react-router";
import { apiInternalError, apiOptions, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry } from "@/lib/service-registry.server";

export const Route = createFileRoute("/api/public/v1/categories")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: async ({ request }) => {
        try {
          const registry = await fetchRegistry();
          return apiSuccess(request, registry.categories, { meta: { count: registry.categories.length }, cache: "public" });
        } catch (error) {
          return apiInternalError(request, error);
        }
      },
    },
  },
});
