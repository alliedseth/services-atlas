import { queryOptions } from "@tanstack/react-query";
import { getServiceCatalog } from "./service-registry.functions";

export const serviceCatalogQueryOptions = () => queryOptions({
  queryKey: ["atlas-service-catalog"],
  queryFn: () => getServiceCatalog(),
  staleTime: 30_000,
});
