# Atlas Services

Atlas Services is the independent tools and service-discovery companion to Atlas Search.

- Atlas Search: https://web-atlas.lovable.app/
- Atlas Services: https://services-atlas.lovable.app/
- REST API: https://services-atlas.lovable.app/api/public/v1/

## Working services

The registry contains only implemented services: URL Inspector, Text Studio, JSON Toolkit, Connection Check, and the Service Discovery API. Browser utilities process their input locally. Connection Check measures a real request to the Atlas health endpoint.

## API

Public GET endpoints use a consistent `{ data, meta }` envelope. Errors use `{ error: { code, message }, meta }`.

- `GET /api/public/v1/services` with optional `category`, `status`, and `q` filters
- `GET /api/public/v1/services/:slug`
- `POST /api/public/v1/services` for keyed service registration
- `GET /api/public/v1/categories`
- `GET /api/public/v1/status`
- `GET /api/public/v1/availability/:slug`
- `GET /api/public/v1/health`
- `GET /api/public/v1/openapi.json`

Read access is public and CORS-enabled for Atlas Search. Registration requires `Authorization: Bearer $ATLAS_SERVICES_API_KEY`; the same secret must be configured in the Atlas Search deployment for consumer-side registrations.

## Development

- `bun run dev` — local app
- `bun run test` — contract, utility, and routing tests
- `oj typecheck -b --noEmit` — only when platform typecheck results are unavailable

Service registry data lives in Lovable Cloud. Public readers can access active services and categories only; keyed server-side registration uses privileged access after authentication.
