import { createFileRoute } from "@tanstack/react-router";
import { apiOptions, apiSuccess } from "@/lib/api-response.server";
import { atlasOpenApiDocument } from "@/lib/openapi";
import { ATLAS_SERVICES_URL } from "@/lib/ecosystem";

const document = {
  ...atlasOpenApiDocument,
  servers: [{ url: `${ATLAS_SERVICES_URL}/api/v1`, description: "Atlas Services version 1 API" }],
  paths: {
    "/health": atlasOpenApiDocument.paths["/health"],
    "/status": atlasOpenApiDocument.paths["/status"],
    "/services": {
      get: atlasOpenApiDocument.paths["/services"].get,
    },
    "/services/{id}": {
      get: {
        summary: "Retrieve one service by UUID or slug",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: {
          "200": atlasOpenApiDocument.paths["/services/{slug}"].get.responses["200"],
          "400": atlasOpenApiDocument.components.responses.Error,
          "404": atlasOpenApiDocument.paths["/services/{slug}"].get.responses["404"],
        },
      },
    },
    "/integration": {
      get: {
        summary: "Get Atlas Search integration configuration",
        responses: { "200": { description: "Integration information" } },
      },
    },
    "/documentation": {
      get: {
        summary: "Get this OpenAPI document",
        responses: { "200": { description: "OpenAPI documentation" } },
      },
    },
  },
};

export const Route = createFileRoute("/api/v1/documentation")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => apiOptions(request),
      GET: ({ request }) => apiSuccess(request, document, { cache: "public" }),
    },
  },
});
