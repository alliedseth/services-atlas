import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { RefreshCw, ShieldCheck } from "lucide-react";
import { PreviewPage } from "@/components/preview-page";
import { ServiceStatusBadge } from "@/components/service-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { serviceCatalogQueryOptions } from "@/lib/service-queries";
import { pageHead } from "@/lib/metadata";
import { summarizeServices } from "@/lib/service-types";

export const Route = createFileRoute("/status")({
  head: () =>
    pageHead(
      "Service status",
      "View registry-reported operational status for active Atlas Services.",
    ),
  component: StatusPage,
});

function StatusPage() {
  const { data, error, isPending, refetch } = useQuery(serviceCatalogQueryOptions());

  return (
    <PreviewPage
      eyebrow="Operational status"
      title="Service status, from the registry."
      description="Statuses below are the current values registered for each active service. They are not synthetic uptime metrics or live probes of every service URL."
      wide
    >
      {isPending ? (
        <p role="status" className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">
          Loading current registry status…
        </p>
      ) : error ? (
        <section
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6"
        >
          <h2 className="font-semibold">Status information unavailable</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {error instanceof Error ? error.message : "The service registry could not be reached."}
          </p>
          <Button className="mt-4" variant="outline" onClick={() => void refetch()}>
            <RefreshCw /> Retry
          </Button>
        </section>
      ) : data?.services.length ? (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            {Object.entries(summarizeServices(data.services)).map(([label, value]) => (
              <Card key={label}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm capitalize text-muted-foreground">
                    {label}
                  </CardTitle>
                </CardHeader>
                <CardContent className="font-display text-2xl font-bold">{value}</CardContent>
              </Card>
            ))}
          </div>
          <p className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-4" /> Registry snapshot: {data.generatedAt}
          </p>
          <div className="grid gap-3">
            {data.services.map((service) => (
              <Card key={service.id}>
                <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div className="min-w-0">
                    <h2 className="font-semibold">{service.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {service.category.name} · {service.slug}
                    </p>
                  </div>
                  <ServiceStatusBadge status={service.status} />
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <p className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">
          No active services are currently registered.
        </p>
      )}
    </PreviewPage>
  );
}
