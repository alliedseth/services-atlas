<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Architecture

- Atlas Services is the independent API provider; Atlas Search is an external consumer, so shared public endpoints live under `src/routes/api/public/v1/` and use one consistent JSON envelope.
- Lovable Cloud tables are the service registry source of truth: public reads expose active services and categories, while registry writes require the Atlas Services API key and server-side authorization.
- Registry mapping and public server reads belong in `src/lib/service-registry.server.ts`; typed DTOs and status calculations stay in client-safe `src/lib/service-types.ts`.
- Every registered tool must have a real implementation and canonical HTTPS URL; never seed placeholder services, simulated diagnostics, or invented uptime metrics.
- Browser-tool parsing and transformation rules live in `src/lib/tool-utils.ts` with focused tests; route files remain thin and own URL state and metadata.

