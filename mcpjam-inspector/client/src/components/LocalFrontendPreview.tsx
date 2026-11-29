import { isLocalFrontendPreview } from "@/lib/local-frontend-preview";

export function LocalFrontendPreview() {
  if (!isLocalFrontendPreview()) return null;
  return (
    <div
      role="status"
      className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-4 py-2 text-sm text-card-foreground"
    >
      <span>
        Local frontend preview. Pages stay open; backend-dependent actions may
        fail.
      </span>
    </div>
  );
}
