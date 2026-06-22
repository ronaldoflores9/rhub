import { CheckCircle2, Circle, Flame, ListTodo, type LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { TaskStats as TaskStatsData } from "@/types/task";

type StatItem = {
  label: string;
  value: number;
  icon: LucideIcon;
  iconClass: string;
};

export function TaskStats({ stats }: { stats: TaskStatsData }) {
  const items: StatItem[] = [
    { label: "Total Tasks", value: stats.total, icon: ListTodo, iconClass: "text-accent" },
    { label: "Completed", value: stats.completed, icon: CheckCircle2, iconClass: "text-success" },
    { label: "Pending", value: stats.pending, icon: Circle, iconClass: "text-muted-strong" },
    { label: "High Priority", value: stats.highPriority, icon: Flame, iconClass: "text-danger" },
  ];

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  {item.label}
                </p>
                <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface-raised">
                  <Icon className={`size-4 ${item.iconClass}`} aria-hidden />
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                {item.value}
              </p>
            </Card>
          );
        })}
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium uppercase tracking-wider text-muted">Completion</span>
          <span className="font-mono text-muted-strong">{stats.completionRate}%</span>
        </div>
        <Progress value={stats.completionRate} className="mt-3 h-1.5" />
      </Card>
    </section>
  );
}
