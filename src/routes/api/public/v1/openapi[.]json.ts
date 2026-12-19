import { createFileRoute } from "@tanstack/react-router";
import { apiOptions, apiSuccess } from "@/lib/api-response.server";
import { atlasOpenApiDocument } from "@/lib/openapi";

export const Route = createFileRoute("/api/public/v1/openapi.json")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: ({ request }) => apiSuccess(request, atlasOpenApiDocument, { cache: "public" }),
    },
  },
});
