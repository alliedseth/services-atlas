export const ATLAS_SEARCH_URL = "https://web-atlas.lovable.app";
export const ATLAS_SERVICES_URL =
  import.meta.env["VITE_ATLAS_SERVICES_URL"]?.replace(/\/+$/, "") ??
  "https://services-atlas.lovable.app";
export const ATLAS_API_BASE_URL = `${ATLAS_SERVICES_URL}/api/public/v1`;
export const ATLAS_V1_API_BASE_URL = `${ATLAS_SERVICES_URL}/api/v1`;
