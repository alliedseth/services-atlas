import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { PreviewPage } from "@/components/preview-page";
import { ServiceStatusBadge } from "@/components/service-status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { serviceCatalogQueryOptions } from "@/lib/service-queries";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Atlas Services",
      "Browse the live Atlas Services registry, including service descriptions, categories, URLs, and status.",
    ),
  component: ServicesPage,
});

function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { data, error, isPending, refetch } = useQuery(serviceCatalogQueryOptions());

  const services = data?.services.filter(
    (service) => selectedCategory === "all" || service.category.slug === selectedCategory,
  );

  return (
    <PreviewPage
      eyebrow="Service directory"
      title="Tools across the Atlas ecosystem."
      description="Browse services registered with Atlas. Names, descriptions, categories, destinations, and status are loaded from the live service registry."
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
            {error instanceof Error ? error.message : "The service list could not be loaded."}
          </p>
          <Button className="mt-4" variant="outline" onClick={() => void refetch()}>
            <RefreshCw /> Retry
          </Button>
        </section>
      ) : data ? (
        <>
          <div className="mb-6 flex flex-wrap gap-2" aria-label="Filter services by category">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
            >
              All categories
            </Button>
            {data.categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.slug ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.slug)}
              >
                {category.name}
              </Button>
            ))}
          </div>
          {services?.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <Card key={service.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <p className="mt-2 text-sm font-medium text-muted-foreground">
                          {service.category.name}
                        </p>
                      </div>
                      <ServiceStatusBadge status={service.status} />
                    </div>
                    <CardDescription className="pt-3">{service.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm leading-6 text-muted-foreground">{service.description}</p>
                    {service.capabilities.length > 0 && (
                      <p className="mt-4 text-xs text-muted-foreground">
                        Capabilities: {service.capabilities.join(", ")}
                      </p>
                    )}
                  </CardContent>
                  <CardFooter className="flex-wrap justify-between gap-3">
                    <span className="text-xs text-muted-foreground">Version {service.version}</span>
                    <Button asChild size="sm" variant="outline">
                      <a href={service.url} target="_blank" rel="noreferrer">
                        Open service <ArrowUpRight />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">
              {data.services.length === 0
                ? "No active services are currently registered."
                : "No services are registered in this category."}
            </p>
          )}
        </>
      ) : null}
    </PreviewPage>
  );
}
