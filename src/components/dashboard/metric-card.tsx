import { TrendingDown, TrendingUp } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DashboardMetric } from "@/types/dashboard";

const trendStyles = {
  up: "text-success",
  down: "text-danger",
  neutral: "text-muted",
} as const;

export function MetricCard({ metric }: { metric: DashboardMetric }) {
  const Icon = metric.icon;
  const trend = metric.trend ?? "neutral";
  const TrendIcon = trend === "down" ? TrendingDown : TrendingUp;

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{metric.label}</p>
        <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface-raised text-accent">
          <Icon className="size-4" aria-hidden />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{metric.value}</p>
      {metric.delta ? (
        <p className={cn("mt-1 flex items-center gap-1 text-xs", trendStyles[trend])}>
          {trend !== "neutral" ? <TrendIcon className="size-3.5" aria-hidden /> : null}
          {metric.delta}
        </p>
      ) : null}
    </Card>
  );
}
