import { formatUpdated, metadata } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export function LastUpdatedBadge() {
  return (
    <Badge variant="outline" className="gap-2">
      <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
      Updated {formatUpdated(metadata.lastUpdated)}
    </Badge>
  );
}
