import { Badge } from "@/components/ui/badge";
import type { ServiceStatus } from "@/lib/service-types";

const statusClassNames: Record<ServiceStatus, string> = {
  operational: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  degraded: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  maintenance: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400",
  offline: "border-destructive/30 bg-destructive/10 text-destructive",
};

export function ServiceStatusBadge({ status }: { status: ServiceStatus }) {
  return (
    <Badge variant="outline" className={`capitalize ${statusClassNames[status]}`}>
      {status}
    </Badge>
  );
}
