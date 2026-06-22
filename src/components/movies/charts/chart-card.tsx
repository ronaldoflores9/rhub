import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ChartCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  empty?: boolean;
  emptyMessage?: string;
  className?: string;
};

export function ChartCard({
  title,
  description,
  children,
  empty = false,
  emptyMessage = "Not enough data yet.",
  className,
}: ChartCardProps) {
  return (
    <Card className={cn("flex flex-col p-5", className)}>
      <div className="mb-4 space-y-1">
        <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
        {description ? <p className="text-xs text-muted">{description}</p> : null}
      </div>
      {empty ? (
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border bg-surface/40 px-4 py-10 text-center text-sm text-muted">
          {emptyMessage}
        </div>
      ) : (
        children
      )}
    </Card>
  );
}
