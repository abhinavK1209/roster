import { formatUpdated, metadata } from "@/lib/data";

export function LastUpdatedBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
      <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
      Updated {formatUpdated(metadata.lastUpdated)}
    </div>
  );
}
