import { afterEach, expect, it, vi } from "vitest";
import { isLocalFrontendPreview } from "../local-frontend-preview";

afterEach(() => vi.unstubAllEnvs());

it("requires explicit local preview configuration", () => {
  vi.stubEnv("DEV", true);
  vi.stubEnv("VITE_MCPJAM_HOSTED_MODE", "false");
  vi.stubEnv("VITE_MCPJAM_FRONTEND_PREVIEW", "false");
  expect(isLocalFrontendPreview()).toBe(false);
  vi.stubEnv("VITE_MCPJAM_FRONTEND_PREVIEW", "true");
  expect(isLocalFrontendPreview()).toBe(true);
});

it("never bypasses hosted or production authentication gates", () => {
  vi.stubEnv("VITE_MCPJAM_FRONTEND_PREVIEW", "true");
  vi.stubEnv("DEV", true);
  vi.stubEnv("VITE_MCPJAM_HOSTED_MODE", "true");
  expect(isLocalFrontendPreview()).toBe(false);
  vi.stubEnv("VITE_MCPJAM_HOSTED_MODE", "false");
  vi.stubEnv("DEV", false);
  expect(isLocalFrontendPreview()).toBe(false);
});
