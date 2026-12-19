CREATE TABLE public.service_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.service_categories(id) ON DELETE RESTRICT,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  tagline text NOT NULL,
  description text NOT NULL,
  url text NOT NULL,
  version text NOT NULL DEFAULT '1.0.0',
  status text NOT NULL DEFAULT 'operational',
  is_active boolean NOT NULL DEFAULT true,
  capabilities text[] NOT NULL DEFAULT '{}',
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT services_status_check CHECK (status IN ('operational', 'degraded', 'maintenance', 'offline')),
  CONSTRAINT services_https_url_check CHECK (url ~ '^https://')
);

CREATE INDEX services_category_id_idx ON public.services(category_id);
CREATE INDEX services_active_status_idx ON public.services(is_active, status);
CREATE INDEX services_catalog_order_idx ON public.services(category_id, sort_order, slug);

GRANT SELECT ON public.service_categories TO anon, authenticated;
GRANT SELECT ON public.services TO anon, authenticated;
GRANT ALL ON public.service_categories TO service_role;
GRANT ALL ON public.services TO service_role;

ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read service categories" ON public.service_categories
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Anyone can read active services" ON public.services
  FOR SELECT TO anon, authenticated USING (is_active = true);

INSERT INTO public.service_categories (id, slug, name, description, sort_order) VALUES
  ('10000000-0000-4000-8000-000000000001', 'browser-utilities', 'Browser utilities', 'Practical tools that process your input directly in the browser.', 10),
  ('10000000-0000-4000-8000-000000000002', 'developer-tools', 'Developer tools', 'Structured data utilities and machine-readable Atlas integrations.', 20),
  ('10000000-0000-4000-8000-000000000003', 'diagnostics', 'Diagnostics', 'Real-time checks of browser capability and Atlas API reachability.', 30);

INSERT INTO public.services (id, category_id, slug, name, tagline, description, url, version, status, capabilities, metadata, sort_order) VALUES
  ('20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', 'url-inspector', 'URL Inspector', 'Understand, clean, and inspect any web address.', 'Parse a web address into its component parts, inspect query parameters, and create a cleaned copy without sending the URL to a server.', 'https://services-atlas.lovable.app/tools/url-inspector', '1.0.0', 'operational', ARRAY['URL parsing', 'Query parameter inspection', 'Tracking parameter removal', 'Local processing'], '{"processing":"browser","storage":"none","network_access":false}', 10),
  ('20000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001', 'text-studio', 'Text Studio', 'Measure and transform text without uploading it.', 'Count characters, words, sentences, and paragraphs, estimate reading time, and convert between common letter cases locally.', 'https://services-atlas.lovable.app/tools/text-studio', '1.0.0', 'operational', ARRAY['Text metrics', 'Reading time estimate', 'Case conversion', 'Local processing'], '{"processing":"browser","storage":"none","network_access":false}', 20),
  ('20000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000002', 'json-toolkit', 'JSON Toolkit', 'Validate, format, and minify structured data.', 'Check JSON syntax with actionable errors, then format or minify valid documents directly in your browser.', 'https://services-atlas.lovable.app/tools/json-toolkit', '1.0.0', 'operational', ARRAY['JSON validation', 'Pretty printing', 'Minification', 'Local processing'], '{"processing":"browser","storage":"none","network_access":false}', 10),
  ('20000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000003', 'connection-check', 'Connection Check', 'Inspect this browser and reach the Atlas API.', 'Measure a real round trip to the Atlas Services health endpoint and inspect the network and device capabilities exposed by this browser.', 'https://services-atlas.lovable.app/tools/connection-check', '1.0.0', 'operational', ARRAY['API round-trip measurement', 'Online status', 'Browser network hints', 'Device capability report'], '{"processing":"browser_and_atlas_api","storage":"none","network_access":true}', 10),
  ('20000000-0000-4000-8000-000000000005', '10000000-0000-4000-8000-000000000002', 'service-discovery-api', 'Service Discovery API', 'Discover the Atlas ecosystem as structured JSON.', 'Read service definitions, categories, canonical URLs, metadata, and current availability through the versioned Atlas Services REST API.', 'https://services-atlas.lovable.app/api-docs', '1.0.0', 'operational', ARRAY['Service discovery', 'Category discovery', 'Availability reporting', 'OpenAPI description'], '{"protocol":"REST","api_version":"v1","authentication":"public_read_keyed_writes"}', 20);