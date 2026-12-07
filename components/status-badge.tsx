import { Badge } from "@/components/ui/badge";
import { STATUS_META, type Status } from "@/lib/data";

export function StatusBadge({ status }: { status: Status }) {
  const m = STATUS_META[status];
  return (
    <Badge variant={m.variant}>
      <span className={`size-1.5 rounded-full ${m.dot}`} />
      {m.label}
    </Badge>
  );
}
