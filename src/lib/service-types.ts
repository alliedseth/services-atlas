export const serviceStatuses = ["operational", "degraded", "maintenance", "offline"] as const;

export type ServiceStatus = (typeof serviceStatuses)[number];
export type ServiceMetadataValue = string | number | boolean | null;
export type ServiceMetadata = Record<string, ServiceMetadataValue>;

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  sortOrder: number;
}

export interface ServiceDefinition {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  version: string;
  status: ServiceStatus;
  capabilities: string[];
  metadata: ServiceMetadata;
  sortOrder: number;
  category: ServiceCategory;
}

export interface RegistrySnapshot {
  services: ServiceDefinition[];
  categories: ServiceCategory[];
  generatedAt: string;
}

export interface ServiceSummary {
  overall: "operational" | "degraded" | "offline";
  total: number;
  operational: number;
  degraded: number;
  maintenance: number;
  offline: number;
}

export function summarizeServices(services: ServiceDefinition[]): ServiceSummary {
  const counts = {
    operational: services.filter((service) => service.status === "operational").length,
    degraded: services.filter((service) => service.status === "degraded").length,
    maintenance: services.filter((service) => service.status === "maintenance").length,
    offline: services.filter((service) => service.status === "offline").length,
  };
  const total = services.length;
  const overall = total > 0 && counts.offline === total
    ? "offline"
    : counts.degraded > 0 || counts.maintenance > 0 || counts.offline > 0
      ? "degraded"
      : "operational";

  return { overall, total, ...counts };
}
