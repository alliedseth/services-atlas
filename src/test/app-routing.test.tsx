import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

const paths = [
  "/",
  "/search?q=national+parks&type=all",
  "/research?q=national+parks",
  "/sign-in",
  "/sign-up",
  "/verify-email?email=explorer%40example.com",
  "/reset-password",
  "/account",
  "/history",
  "/library?tab=saved",
  "/settings",
  "/privacy",
  "/about",
  "/help",
  "/services",
  "/api-docs",
  "/status",
  "/tools/url-inspector",
  "/tools/text-studio",
  "/tools/json-toolkit",
  "/tools/connection-check",
  "/terms",
  "/feedback?url=",
  "/offline",
  "/unavailable",
  "/error",
  "/api/v1/health",
  "/api/v1/status",
  "/api/v1/services",
  "/api/v1/services/url-inspector",
  "/api/v1/integration",
  "/api/v1/documentation",
];

describe("Atlas app routing", () => {
  for (const path of paths) {
    it(`matches a page for ${path}`, () => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      const matches = router.matchRoutes(path.split("?")[0] ?? path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    });
  }
});
