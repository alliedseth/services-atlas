import type { ComponentType } from "react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, RefreshCw } from "lucide-react";
import { ConnectionCheckTool } from "@/components/tools/connection-check";
import { JsonToolkitTool } from "@/components/tools/json-toolkit";
import { TextStudioTool } from "@/components/tools/text-studio";
import { UrlInspectorTool } from "@/components/tools/url-inspector";
import { PreviewPage } from "@/components/preview-page";
import { ServiceStatusBadge } from "@/components/service-status-badge";
import { Button } from "@/components/ui/button";
import { serviceCatalogQueryOptions } from "@/lib/service-queries";
import { pageHead } from "@/lib/metadata";

const tools: Record<string, ComponentType> = {
  "url-inspector": UrlInspectorTool,
  "text-studio": TextStudioTool,
  "json-toolkit": JsonToolkitTool,
  "connection-check": ConnectionCheckTool,
};

export const Route = createFileRoute("/tools/$slug")({
  head: () =>
    pageHead("Atlas tool", "Use an Atlas Service with its real browser-side implementation."),
  component: ToolPage,
});

function ToolPage() {
  const { slug } = Route.useParams();
  const Tool = tools[slug];
  const { data, error, isPending, refetch } = useQuery(serviceCatalogQueryOptions());
  const service = data?.services.find((item) => item.slug === slug);

  return (
    <PreviewPage
      eyebrow="Atlas tool"
      title={service?.name ?? (Tool ? "Loading tool…" : "Tool not found")}
      description={service?.tagline ?? "Tools are loaded from the active Atlas Services registry."}
      wide
    >
      {isPending ? (
        <p role="status" className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">
          Loading the live service registry…
        </p>
      ) : error ? (
        <section
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6"
        >
          <h2 className="font-semibold">Service registry unavailable</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {error instanceof Error ? error.message : "The registry could not be loaded."}
          </p>
          <Button className="mt-4" variant="outline" onClick={() => void refetch()}>
            <RefreshCw /> Retry
          </Button>
        </section>
      ) : !service || !Tool ? (
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="font-semibold">This tool is not available</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            It is either not registered as an active service or does not have an implementation on
            this site.
          </p>
          <Button asChild className="mt-4" variant="outline">
            <Link to="/services">
              <ArrowLeft /> Browse services
            </Link>
          </Button>
        </section>
      ) : (
        <div className="grid gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-muted-foreground">{service.category.name}</span>
              <ServiceStatusBadge status={service.status} />
            </div>
            <a
              href={service.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Canonical service URL <ArrowUpRight className="size-4" />
            </a>
          </div>
          <Tool />
        </div>
      )}
    </PreviewPage>
  );
}
