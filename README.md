# Atlas Services

Atlas Services is the independently hosted service registry and API provider for Atlas Search.

- Atlas Search: https://web-atlas.lovable.app/
- Atlas Services Render URL (default): https://services-atlas.onrender.com/
- API base URL after deploying the Blueprint: `https://services-atlas.onrender.com/api/v1`
- OpenAPI documentation: `https://services-atlas.onrender.com/api/v1/documentation`

The public API reads the Lovable Cloud service registry. It returns active services and categories only; services and their operational status are not hard-coded in Atlas Search.

## Website pages

The Render-hosted site includes these service pages:

- `/services` — live catalog and category filters.
- `/status` — registry-reported status for active services.
- `/api-docs` — browser-readable endpoint guide and OpenAPI link.
- `/tools/url-inspector`, `/tools/text-studio`, `/tools/json-toolkit` — local browser tools.
- `/tools/connection-check` — a real request to the Atlas health endpoint and measured browser round-trip.

The registered URL Inspector, Text Studio, JSON Toolkit, Connection Check, and API documentation links resolve on the Render host. Old hostnames stored in registry seed records are rewritten to the configured Render origin when returned by the service registry; the managed database migration is not modified.

## API contract

Successful requests return `{ "data": ..., "meta": ... }`. Errors return `{ "error": { "code": "...", "message": "..." }, "meta": ... }`. Metadata includes `apiVersion`, `requestId`, and `timestamp`. Public reads require no API key.

| Method | Endpoint         | Description                                                                   |
| ------ | ---------------- | ----------------------------------------------------------------------------- |
| GET    | `/health`        | API and registry health; returns `503` if registry access fails.              |
| GET    | `/status`        | Overall status plus each active service's status and canonical URL.           |
| GET    | `/services`      | Active service catalog; supports `category`, `status`, and `q` query filters. |
| GET    | `/services/:id`  | Retrieve by service UUID or slug; unknown services return `404`.              |
| GET    | `/integration`   | Atlas Search integration metadata, endpoints, and allowed CORS origin.        |
| GET    | `/documentation` | OpenAPI 3.1 document for this API version.                                    |

`OPTIONS` is supported for browser preflight. CORS allows the exact origins `https://web-atlas.lovable.app` and `https://services-atlas.onrender.com`. Other origins do not receive `Access-Control-Allow-Origin`. Public endpoints are read-only and use short-lived public caching where appropriate. Legacy endpoints under `/api/public/v1/` remain available for existing clients.

### Example: list services

```http
GET https://services-atlas.onrender.com/api/v1/services
Origin: https://web-atlas.lovable.app
```

The response is a JSON object with `data` set to the current active service list and `meta` containing `apiVersion`, `requestId`, `timestamp`, and `count`. The exact response is determined by the live registry; no catalog data is duplicated here.

```json
{
  "data": [
    {
      "id": "<registry UUID>",
      "slug": "<service slug>",
      "name": "<registered name>",
      "tagline": "<registered tagline>",
      "description": "<registered description>",
      "url": "<canonical HTTPS service URL>",
      "version": "<registered version>",
      "status": "operational",
      "capabilities": [],
      "metadata": {},
      "sortOrder": 0,
      "category": {
        "id": "<category UUID>",
        "slug": "<category slug>",
        "name": "<category name>",
        "description": "<category description>",
        "sortOrder": 0
      }
    }
  ],
  "meta": {
    "apiVersion": "v1",
    "requestId": "<generated UUID>",
    "timestamp": "<generated ISO timestamp>",
    "count": 1
  }
}
```

Angle-bracketed fields are documentation placeholders, not service records or hard-coded catalog data.

### Example: invalid status filter (`400 Bad Request`)

```json
{
  "error": {
    "code": "INVALID_STATUS",
    "message": "Status must be operational, degraded, maintenance, or offline."
  },
  "meta": {
    "apiVersion": "v1",
    "requestId": "<generated UUID>",
    "timestamp": "<generated ISO timestamp>"
  }
}
```

## Connecting Atlas Search

Set the public frontend build variable `VITE_ATLAS_SERVICES_API_URL` to `https://services-atlas.onrender.com/api/v1`. It contains no secret and can be embedded in browser code. Use a short timeout and surface errors instead of showing stale/mock services:

```ts
const apiBaseUrl = import.meta.env.VITE_ATLAS_SERVICES_API_URL;

export async function getAtlasServices() {
  const response = await fetch(`${apiBaseUrl}/services`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8_000),
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error?.message ?? `Atlas Services returned ${response.status}`);
  }
  return payload.data;
}
```

Render `service.name`, `service.description`, `service.category`, `service.url`, and `service.status` from the returned array. For an individual service call `/services/${encodeURIComponent(idOrSlug)}`. Check `/health` to distinguish a registry outage from an empty catalog. The API's CORS allowlist includes the Atlas Search and Atlas Services production origins.

The browser timeout above limits the consumer's wait. Registry-to-database requests also have an 8-second timeout. Browser CORS is not an API access-control mechanism; public catalog data is intentionally public. Keep registration credentials server-side and never put them in `VITE_*` variables.

## Configuration and secrets

Atlas Services uses existing Lovable Cloud environment configuration:

- `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (or `SUPABASE_ANON_KEY`) configure public registry reads.
- `SUPABASE_SERVICE_ROLE_KEY` is consumed only by the server-side Supabase admin client for protected registry writes.
- `ATLAS_SERVICES_API_KEY` authenticates the existing `POST /api/public/v1/services` registration endpoint. Configure a strong secret in the hosting environment; it is not required for public GET requests.
- `VITE_ATLAS_SERVICES_API_URL` is set in the Atlas Search frontend deployment to configure its public API base URL.
- `VITE_ATLAS_SERVICES_URL` is a public build-time setting used to generate canonical API URLs in OpenAPI and integration responses.

Do not commit secret values. The database schema and registry records are managed in Lovable Cloud.

## Development and deployment

Install dependencies with `bun install`, then run:

- `bun run dev` — local development server.
- `bun run test` — tests.
- `bun run lint` — lint checks.
- `bun run build` — production build.

## Deploying Atlas Services to Render

The repository includes a Render Blueprint (`render.yaml`) and a multi-stage `Dockerfile`. Connect the repository in Render and create a Blueprint instance; Render builds the Node-server Nitro output and runs it with Node 22. The Blueprint health check uses `/api/v1/integration` so a temporary database outage does not cause Render to restart a healthy web process.

Set the prompted `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `ATLAS_SERVICES_API_KEY` environment values in Render. The service-role key and registration key remain runtime secrets and are excluded from the Docker build context. The API is then available at `https://services-atlas.onrender.com/api/v1`. If you attach a custom domain or Render assigns another hostname, update the `VITE_ATLAS_SERVICES_URL` Docker build argument and runtime variable in `render.yaml` and the `VITE_ATLAS_SERVICES_API_URL` variable in Atlas Search, then redeploy both sites independently.

Render's web-service configuration here does not provide a shared request-rate limiter. Put a rate-limiting proxy in front of the service or add a shared rate-limit store before treating the public API as production-hardened. The API's database calls have an 8-second timeout; Atlas Search should also use a request timeout as shown above.

For local development, install dependencies with `bun install`, then run `bun run dev`, `bun run test`, `bun run lint`, or `bun run build`.
