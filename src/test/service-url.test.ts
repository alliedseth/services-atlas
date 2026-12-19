import { describe, expect, it } from "vitest";
import { getCanonicalServiceUrl } from "@/lib/service-url";

describe("canonical service URLs", () => {
  it("moves registry URLs from the retired host to Render without changing their paths", () => {
    expect(
      getCanonicalServiceUrl(
        "https://services-atlas.lovable.app/tools/url-inspector?mode=clean",
        "https://services-atlas.onrender.com",
      ),
    ).toBe("https://services-atlas.onrender.com/tools/url-inspector?mode=clean");
  });

  it("preserves URLs hosted by other services", () => {
    expect(
      getCanonicalServiceUrl("https://example.com/tool", "https://services-atlas.onrender.com"),
    ).toBe("https://example.com/tool");
  });

  it("rejects an insecure public origin when rewriting a registry URL", () => {
    expect(() =>
      getCanonicalServiceUrl(
        "https://services-atlas.lovable.app/tools/url-inspector",
        "http://localhost:3000",
      ),
    ).toThrow("must use HTTPS");
  });
});
