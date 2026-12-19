import { createFileRoute } from "@tanstack/react-router";
import { apiOptions, apiSuccess } from "@/lib/api-response.server";
import { ATLAS_ALLOWED_ORIGINS, ATLAS_SEARCH_URL, ATLAS_V1_API_BASE_URL } from "@/lib/ecosystem";

export const Route = createFileRoute("/api/v1/integration")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: ({ request }) =>
        apiSuccess(
          request,
          {
            provider: "Atlas Services",
            apiVersion: "v1",
            baseUrl: ATLAS_V1_API_BASE_URL,
            consumer: { name: "Atlas Search", origin: ATLAS_SEARCH_URL },
            authentication: "Not required for public read-only endpoints.",
            endpoints: {
              health: `${ATLAS_V1_API_BASE_URL}/health`,
              status: `${ATLAS_V1_API_BASE_URL}/status`,
              services: `${ATLAS_V1_API_BASE_URL}/services`,
              service: `${ATLAS_V1_API_BASE_URL}/services/{id-or-slug}`,
              integration: `${ATLAS_V1_API_BASE_URL}/integration`,
              documentation: `${ATLAS_V1_API_BASE_URL}/documentation`,
            },
            cors: { allowedOrigins: ATLAS_ALLOWED_ORIGINS, methods: ["GET", "OPTIONS"] },
          },
          { cache: "public" },
        ),
    },
  },
});
