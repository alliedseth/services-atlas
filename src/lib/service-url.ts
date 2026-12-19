const previousServicesOrigin = "https://services-atlas.lovable.app";

export function getCanonicalServiceUrl(value: string, servicesOrigin: string) {
  const serviceUrl = new URL(value);
  if (serviceUrl.origin !== previousServicesOrigin) return serviceUrl.toString();

  const target = new URL(servicesOrigin);
  if (target.protocol !== "https:") {
    throw new Error("The Atlas Services public origin must use HTTPS.");
  }
  serviceUrl.protocol = target.protocol;
  serviceUrl.host = target.host;
  return serviceUrl.toString();
}
