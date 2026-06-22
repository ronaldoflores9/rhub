import type { LucideIcon } from "lucide-react";

export type Trend = "up" | "down" | "neutral";

/** A primary stat shown at the top of the dashboard. */
export type DashboardMetric = {
  id: string;
  label: string;
  value: string;
  delta?: string;
  trend?: Trend;
  icon: LucideIcon;
};

/** A single line item rendered inside a dashboard card body. */
export type DashboardCardItem = {
  id: string;
  primary: string;
  secondary?: string;
  meta?: string;
};

/** A module overview card on the dashboard grid. */
export type DashboardCard = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  icon: LucideIcon;
  accent?: string;
  items: DashboardCardItem[];
};
