import { describe, expect, it } from "vitest";
import { apiError, apiOptions, apiRegistryError, apiSuccess } from "@/lib/api-response.server";

const atlasSearchOrigin = "https://web-atlas.lovable.app";
const atlasServicesOrigin = "https://services-atlas.onrender.com";

describe("public API response contract", () => {
  it("returns a versioned success envelope and permits the configured consumer origin", async () => {
    const response = apiSuccess(
      new Request("https://services-atlas.onrender.com/api/v1/services", {
        headers: { Origin: atlasSearchOrigin },
      }),
      [{ slug: "url-inspector" }],
    );
    const body = await response.json();

    expect(body.data).toEqual([{ slug: "url-inspector" }]);
    expect(body.meta).toMatchObject({ apiVersion: "v1" });
    expect(body.meta.requestId).toBeTruthy();
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe(atlasSearchOrigin);
  });

  it("permits browser requests from the Atlas Services origin", () => {
    const response = apiSuccess(
      new Request("https://services-atlas.onrender.com/api/v1/services", {
        headers: { Origin: atlasServicesOrigin },
      }),
      [],
    );

    expect(response.headers.get("Access-Control-Allow-Origin")).toBe(atlasServicesOrigin);
  });

  it("does not grant CORS access to an untrusted origin", () => {
    const response = apiError(
      new Request("https://services-atlas.onrender.com/api/v1/services", {
        headers: { Origin: "https://untrusted.example" },
      }),
      400,
      "INVALID_QUERY",
      "The service filters are invalid.",
    );

    expect(response.status).toBe(400);
    expect(response.headers.get("Access-Control-Allow-Origin")).toBeNull();
  });

  it("answers preflight requests without exposing a response body", () => {
    const response = apiOptions(
      new Request("https://services-atlas.onrender.com/api/v1/services", {
        headers: { Origin: atlasSearchOrigin },
      }),
    );

    expect(response.status).toBe(204);
    expect(response.headers.get("Access-Control-Allow-Methods")).toBe("GET, OPTIONS");
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe(atlasSearchOrigin);
  });

  it("distinguishes registry timeouts from other upstream failures", async () => {
    const request = new Request("https://services-atlas.onrender.com/api/v1/services");
    const timeout = new Error("timed out");
    timeout.name = "TimeoutError";

    const timeoutResponse = await apiRegistryError(request, timeout).json();
    const unavailableResponse = apiRegistryError(request, new Error("database down"));

    expect(timeoutResponse.error.code).toBe("REGISTRY_TIMEOUT");
    expect(timeoutResponse.meta).toMatchObject({ apiVersion: "v1" });
    expect(unavailableResponse.status).toBe(503);
  });
});
