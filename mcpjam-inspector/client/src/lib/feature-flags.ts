import posthog from "posthog-js";
import {
  useFeatureFlagEnabled as usePostHogFeatureFlagEnabled,
  useFeatureFlagVariantKey as usePostHogFeatureFlagVariantKey,
} from "posthog-js/react";
import type { ClientFeatureFlagKey } from "@/shared/client-feature-flags";
import { isLocalFrontendPreview } from "./local-frontend-preview";

const PREVIEW_NAVIGATION_FLAGS = new Set<ClientFeatureFlagKey>([
  "mcpjam-learning", "registry-enabled", "mcpjam-compatibility",
  "mcpjam-directory-readiness", "project-environments-enabled",
  "unified-sessions-enabled", "mcp-events-enabled",
]);

/**
 * The client reads PostHog flags only through these. posthog-js holds just the
 * values `GET /api/web/flags` returned, and the server evaluates only the keys
 * in shared/client-feature-flags.ts (MJ-015), so any other key reads as off.
 * Typing the key makes that a type error instead. ESLint bans posthog's own
 * flag reads everywhere else in client/src.
 */

export function useFeatureFlagEnabled(
  key: ClientFeatureFlagKey,
): boolean | undefined {
  const enabled = usePostHogFeatureFlagEnabled(key);
  return isLocalFrontendPreview() && PREVIEW_NAVIGATION_FLAGS.has(key) ? true : enabled;
}

export function useFeatureFlagVariantKey(
  key: ClientFeatureFlagKey,
): string | boolean | undefined {
  return usePostHogFeatureFlagVariantKey(key);
}

/** Outside React. The same client the provider gives the hooks above. */
export function isFeatureEnabled(
  key: ClientFeatureFlagKey,
  options?: { send_event?: boolean },
): boolean | undefined {
  return posthog.isFeatureEnabled(key, options);
}
