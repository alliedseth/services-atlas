import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchRegistry } from "./service-registry.server";

export const getServiceCatalog = createServerFn({ method: "GET" }).handler(async () => fetchRegistry());

export const getServiceBySlug = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ slug: z.string().regex(/^[a-z0-9-]+$/) }).parse(input))
  .handler(async ({ data }) => {
    const registry = await fetchRegistry();
    return registry.services.find((service) => service.slug === data.slug) ?? null;
  });
