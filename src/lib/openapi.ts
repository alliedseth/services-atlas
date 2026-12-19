import { ATLAS_API_BASE_URL } from "./ecosystem";

const serviceSchema = {
  type: "object",
  required: ["id", "slug", "name", "tagline", "description", "url", "version", "status", "capabilities", "metadata", "category"],
  properties: {
    id: { type: "string", format: "uuid" },
    slug: { type: "string", example: "url-inspector" },
    name: { type: "string", example: "URL Inspector" },
    tagline: { type: "string" },
    description: { type: "string" },
    url: { type: "string", format: "uri" },
    version: { type: "string", example: "1.0.0" },
    status: { type: "string", enum: ["operational", "degraded", "maintenance", "offline"] },
    capabilities: { type: "array", items: { type: "string" } },
    metadata: { type: "object", additionalProperties: { type: ["string", "number", "boolean", "null"] } },
    category: { $ref: "#/components/schemas/Category" },
  },
} as const;

export const atlasOpenApiDocument = {
  openapi: "3.1.0",
  info: {
    title: "Atlas Services API",
    version: "1.0.0",
    description: "Service discovery, categories, metadata, availability, health, and authenticated service registration for the Atlas ecosystem.",
  },
  servers: [{ url: ATLAS_API_BASE_URL, description: "Atlas Services production API" }],
  paths: {
    "/services": {
      get: {
        summary: "List active services",
        parameters: [
          { name: "category", in: "query", schema: { type: "string" }, required: false },
          { name: "status", in: "query", schema: { type: "string", enum: ["operational", "degraded", "maintenance", "offline"] }, required: false },
          { name: "q", in: "query", schema: { type: "string" }, required: false },
        ],
        responses: { "200": { $ref: "#/components/responses/ServiceList" } },
      },
      post: {
        summary: "Register a future Atlas service",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/ServiceRegistration" } } },
        },
        responses: {
          "201": { description: "Service registered", content: { "application/json": { schema: { $ref: "#/components/schemas/ServiceEnvelope" } } } },
          "400": { $ref: "#/components/responses/Error" },
          "401": { $ref: "#/components/responses/Error" },
          "409": { $ref: "#/components/responses/Error" },
        },
      },
    },
    "/services/{slug}": {
      get: {
        summary: "Retrieve one service",
        parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Service", content: { "application/json": { schema: { $ref: "#/components/schemas/ServiceEnvelope" } } } }, "404": { $ref: "#/components/responses/Error" } },
      },
    },
    "/categories": { get: { summary: "List service categories", responses: { "200": { description: "Categories returned" } } } },
    "/status": { get: { summary: "Get registry and service status", responses: { "200": { description: "Current operational status" } } } },
    "/availability/{slug}": {
      get: {
        summary: "Check one service's availability",
        parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Current availability" }, "404": { $ref: "#/components/responses/Error" } },
      },
    },
    "/health": { get: { summary: "Check API and registry health", responses: { "200": { description: "Registry reachable" }, "503": { $ref: "#/components/responses/Error" } } } },
  },
  components: {
    securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", description: "Shared Atlas Services API key. Required only for registration." } },
    schemas: {
      Category: {
        type: "object",
        properties: { id: { type: "string", format: "uuid" }, slug: { type: "string" }, name: { type: "string" }, description: { type: "string" }, sortOrder: { type: "integer" } },
      },
      Service: serviceSchema,
      Meta: {
        type: "object",
        properties: { apiVersion: { type: "string", example: "v1" }, requestId: { type: "string", format: "uuid" }, timestamp: { type: "string", format: "date-time" } },
      },
      ServiceEnvelope: {
        type: "object",
        properties: { data: { $ref: "#/components/schemas/Service" }, meta: { $ref: "#/components/schemas/Meta" } },
      },
      ErrorEnvelope: {
        type: "object",
        properties: {
          error: { type: "object", properties: { code: { type: "string" }, message: { type: "string" } } },
          meta: { $ref: "#/components/schemas/Meta" },
        },
      },
      ServiceRegistration: {
        type: "object",
        required: ["slug", "name", "tagline", "description", "categorySlug", "url"],
        properties: {
          slug: { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
          name: { type: "string" }, tagline: { type: "string" }, description: { type: "string" },
          categorySlug: { type: "string", example: "developer-tools" }, url: { type: "string", format: "uri" },
          version: { type: "string", default: "1.0.0" }, status: { type: "string", enum: ["operational", "degraded", "maintenance", "offline"], default: "operational" },
          isActive: { type: "boolean", default: true }, capabilities: { type: "array", items: { type: "string" } },
          metadata: { type: "object" }, sortOrder: { type: "integer", default: 100 },
        },
      },
    },
    responses: {
      ServiceList: { description: "Active services", content: { "application/json": { schema: { type: "object", properties: { data: { type: "array", items: { $ref: "#/components/schemas/Service" } }, meta: { $ref: "#/components/schemas/Meta" } } } } } },
      Error: { description: "Error", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorEnvelope" } } } },
    },
  },
} as const;
