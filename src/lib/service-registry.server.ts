import { createClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/integrations/supabase/types";
import type {
  RegistrySnapshot,
  ServiceCategory,
  ServiceDefinition,
  ServiceMetadata,
  ServiceStatus,
} from "./service-types";
import { serviceStatuses } from "./service-types";
import { getCanonicalServiceUrl } from "./service-url";
import { ATLAS_SERVICES_URL } from "./ecosystem";

type ServiceRow = Database["public"]["Tables"]["services"]["Row"];
type CategoryRow = Database["public"]["Tables"]["service_categories"]["Row"];

function createPublicRegistryClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["SUPABASE_ANON_KEY"];
  const url = process.env["SUPABASE_URL"];
  if (!key || !url) throw new Error("The service registry is not configured.");

  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        const timeoutSignal = AbortSignal.timeout(8_000);
        const signal = init?.signal ? AbortSignal.any([init.signal, timeoutSignal]) : timeoutSignal;
        return fetch(input, { ...init, headers, signal });
      },
    },
  });
}

function toCategory(row: CategoryRow): ServiceCategory {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    sortOrder: row.sort_order,
  };
}

function toMetadata(value: Json): ServiceMetadata {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const metadata: ServiceMetadata = {};
  for (const [key, item] of Object.entries(value)) {
    if (
      item === null ||
      typeof item === "string" ||
      typeof item === "number" ||
      typeof item === "boolean"
    ) {
      metadata[key] = item;
    }
  }
  return metadata;
}

function toStatus(value: string): ServiceStatus {
  return serviceStatuses.includes(value as ServiceStatus) ? (value as ServiceStatus) : "offline";
}

export function toServiceDefinition(row: ServiceRow, categoryRow: CategoryRow): ServiceDefinition {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline,
    description: row.description,
    url: getCanonicalServiceUrl(row.url, ATLAS_SERVICES_URL),
    version: row.version,
    status: toStatus(row.status),
    capabilities: row.capabilities,
    metadata: toMetadata(row.metadata),
    sortOrder: row.sort_order,
    category: toCategory(categoryRow),
  };
}

export async function fetchRegistry(): Promise<RegistrySnapshot> {
  const supabase = createPublicRegistryClient();
  const [servicesResult, categoriesResult] = await Promise.all([
    supabase.from("services").select("*").eq("is_active", true).order("sort_order").order("slug"),
    supabase.from("service_categories").select("*").order("sort_order").order("slug"),
  ]);

  if (servicesResult.error || categoriesResult.error) {
    throw new Error("The Atlas service registry is temporarily unavailable.");
  }

  const categories = categoriesResult.data.map(toCategory);
  const categoryRows = new Map(categoriesResult.data.map((category) => [category.id, category]));
  const services = servicesResult.data.map((service) => {
    const category = categoryRows.get(service.category_id);
    if (!category) throw new Error("A service has an invalid category.");
    return toServiceDefinition(service, category);
  });

  return { services, categories, generatedAt: new Date().toISOString() };
}
