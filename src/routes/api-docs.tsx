import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Braces, Code2 } from "lucide-react";
import { PreviewPage } from "@/components/preview-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ATLAS_V1_API_BASE_URL } from "@/lib/ecosystem";
import { pageHead } from "@/lib/metadata";

const endpoints = [
  { method: "GET", path: "/health", description: "Check API and registry health." },
  {
    method: "GET",
    path: "/status",
    description: "Read the current status of registered services.",
  },
  {
    method: "GET",
    path: "/services",
    description: "List active services with optional category, status, and text filters.",
  },
  { method: "GET", path: "/services/:id", description: "Get an active service by UUID or slug." },
  {
    method: "GET",
    path: "/integration",
    description: "Read integration metadata and allowed browser origins.",
  },
  { method: "GET", path: "/documentation", description: "Retrieve the OpenAPI 3.1 JSON document." },
];

export const Route = createFileRoute("/api-docs")({
  head: () =>
    pageHead(
      "API documentation",
      "Atlas Services REST API endpoints, response format, browser access, and connection examples.",
    ),
  component: ApiDocsPage,
});

function ApiDocsPage() {
  return (
    <PreviewPage
      eyebrow="Developer documentation"
      title="A small, versioned API for Atlas discovery."
      description="Atlas Search and other trusted browser clients can discover services through read-only JSON endpoints."
    >
      <section className="rounded-2xl border bg-card p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          API base URL
        </p>
        <code className="mt-2 block break-all font-mono text-sm">{ATLAS_V1_API_BASE_URL}</code>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Public GET endpoints need no API key. Browser access is allowed only from the Atlas
          Search, Atlas Services, and configured Render origins. Do not put administrative
          credentials in browser code.
        </p>
        <Button asChild className="mt-5" variant="outline">
          <a href={`${ATLAS_V1_API_BASE_URL}/documentation`} target="_blank" rel="noreferrer">
            <Braces /> OpenAPI JSON <ArrowUpRight />
          </a>
        </Button>
      </section>

      <section className="mt-8 grid gap-4" aria-label="API endpoints">
        {endpoints.map((endpoint) => (
          <Card key={endpoint.path}>
            <CardHeader>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {endpoint.method}
                </span>
                <CardTitle className="font-mono text-sm">{endpoint.path}</CardTitle>
              </div>
              <CardDescription>{endpoint.description}</CardDescription>
            </CardHeader>
            {endpoint.path === "/services" && (
              <CardContent className="flex items-start gap-2 text-xs text-muted-foreground">
                <Code2 className="mt-0.5 size-4 shrink-0" />
                Filters: <code>category</code>, <code>status</code>, and <code>q</code>.
              </CardContent>
            )}
          </Card>
        ))}
      </section>

      <section className="mt-8 rounded-2xl bg-secondary/60 p-6">
        <h2 className="font-display text-lg font-bold">Browser example</h2>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-background p-4 text-xs leading-6">
          <code>{`const response = await fetch("${ATLAS_V1_API_BASE_URL}/services", {
  headers: { Accept: "application/json" },
  signal: AbortSignal.timeout(8_000),
});
const result = await response.json();
if (!response.ok) throw new Error(result.error?.message);
const services = result.data;`}</code>
        </pre>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Responses use a <code>{"{ data, meta }"}</code> envelope; errors use{" "}
          <code>{"{ error, meta }"}</code>. Registry failures return a structured error instead of
          placeholder services.
        </p>
      </section>
    </PreviewPage>
  );
}
