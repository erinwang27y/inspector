/** Development-only rendering without a cloud identity. API authorization stays unchanged. */
export function isLocalFrontendPreview(): boolean {
  return (
    import.meta.env.DEV &&
    import.meta.env.VITE_MCPJAM_FRONTEND_PREVIEW === "true" &&
    import.meta.env.VITE_MCPJAM_HOSTED_MODE !== "true"
  );
}
