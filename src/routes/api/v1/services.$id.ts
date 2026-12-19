import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { apiError, apiOptions, apiRegistryError, apiSuccess } from "@/lib/api-response.server";
import { fetchRegistry } from "@/lib/service-registry.server";

const identifierSchema = z.union([
  z.string().uuid(),
  z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(80),
]);

export const Route = createFileRoute("/api/v1/services/$id")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: async ({ request, params }) => {
        const parsed = identifierSchema.safeParse(params.id);
        if (!parsed.success)
          return apiError(
            request,
            400,
            "INVALID_SERVICE_ID",
            "Provide a valid service ID or slug.",
          );
        try {
          const registry = await fetchRegistry();
          const service = registry.services.find(
            ({ id, slug }) => id === parsed.data || slug === parsed.data,
          );
          if (!service)
            return apiError(
              request,
              404,
              "SERVICE_NOT_FOUND",
              "No active Atlas service matches this ID.",
            );
          return apiSuccess(request, service, { cache: "public" });
        } catch (error) {
          return apiRegistryError(request, error);
        }
      },
    },
  },
});
