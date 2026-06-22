"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Circle, Flame, ListTodo } from "lucide-react";

import { MetricCard } from "@/components/dashboard/metric-card";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useTasks } from "@/hooks/use-tasks";
import { buildTodayMission, computeStats, getTodayTasks } from "@/lib/tasks";
import type { TaskStats } from "@/types/task";
import type { DashboardMetric } from "@/types/dashboard";

function buildMetrics(prefix: string, stats: TaskStats, hydrated: boolean): DashboardMetric[] {
  const value = (n: number) => (hydrated ? String(n) : "—");
  return [
    { id: `${prefix}-total`, label: "Total", value: value(stats.total), icon: ListTodo, trend: "neutral" },
    { id: `${prefix}-completed`, label: "Completed", value: value(stats.completed), icon: CheckCircle2, trend: "neutral" },
    { id: `${prefix}-pending`, label: "Pending", value: value(stats.pending), icon: Circle, trend: "neutral" },
    { id: `${prefix}-high`, label: "High Priority", value: value(stats.highPriority), icon: Flame, trend: "neutral" },
  ];
}

function MetricsGroup({
  title,
  caption,
  metrics,
}: {
  title: string;
  caption?: string;
  metrics: DashboardMetric[];
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-baseline gap-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-strong">{title}</h2>
        {caption ? <span className="text-xs text-muted">{caption}</span> : null}
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
    </div>
  );
}

/**
 * Live task widget for the dashboard. Reads real tasks from the shared
 * useTasks store (localStorage-backed) and shows a "Today" snapshot plus an
 * "All tasks" overview. Client-only; renders stable placeholders until
 * hydrated to avoid SSR mismatches.
 */
export function TodayTasks() {
  const { tasks, hydrated } = useTasks();

  const todayTasks = getTodayTasks(tasks);
  const todayStats = computeStats(todayTasks);
  const allStats = computeStats(tasks);
  const mission = hydrated
    ? buildTodayMission(todayTasks)
    : "Syncing today's mission…";

  return (
    <section className="space-y-6">
      <Card className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Today&apos;s Mission
            </p>
            <p className="text-lg font-semibold tracking-tight text-foreground">{mission}</p>
          </div>
          <Link
            href="/tasks"
            className="group inline-flex shrink-0 items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            View tasks
            <ArrowUpRight className="size-3.5 transition-colors group-hover:text-accent" aria-hidden />
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="font-medium uppercase tracking-wider text-muted">Today&apos;s completion</span>
          <span className="font-mono text-muted-strong">
            {hydrated ? `${todayStats.completionRate}%` : "—"}
          </span>
        </div>
        <Progress value={hydrated ? todayStats.completionRate : 0} className="mt-3 h-1.5" />
      </Card>

      <MetricsGroup
        title="Today"
        caption="Tasks due today"
        metrics={buildMetrics("today", todayStats, hydrated)}
      />

      <MetricsGroup
        title="All tasks"
        caption="Across every date"
        metrics={buildMetrics("all", allStats, hydrated)}
      />
    </section>
  );
}
