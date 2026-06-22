import type { Metadata } from "next";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { MetricCard } from "@/components/dashboard/metric-card";
import { TodayTasks } from "@/components/dashboard/today-tasks";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { DASHBOARD_CARDS, DASHBOARD_METRICS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Mission Control"
        description="Your personal day, progress, and systems at a glance."
        actions={<Badge variant="accent">Tasks · live</Badge>}
      />

      <TodayTasks />

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {DASHBOARD_METRICS.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {DASHBOARD_CARDS.map((card) => (
          <DashboardCard key={card.id} card={card} />
        ))}
      </section>
    </div>
  );
}
