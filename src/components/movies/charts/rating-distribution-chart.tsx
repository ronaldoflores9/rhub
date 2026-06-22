"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartCard } from "@/components/movies/charts/chart-card";
import type { RatingBucket } from "@/types/movie";

const BAR_COLORS = [
  "var(--muted)",
  "var(--chart-5)",
  "var(--chart-3)",
  "var(--chart-3)",
  "var(--chart-2)",
  "var(--chart-1)",
];

type RatingDistributionChartProps = {
  data: RatingBucket[];
};

export function RatingDistributionChart({ data }: RatingDistributionChartProps) {
  const totalMovies = data.reduce((sum, bucket) => sum + bucket.count, 0);

  return (
    <ChartCard
      title="Rating distribution"
      description="How your library is rated from 0 to 5 stars"
      empty={totalMovies === 0}
      emptyMessage="No ratings yet. Rate movies to see how your taste is distributed."
    >
      <div className="h-64 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: "var(--muted)", fontSize: 11 }}
              axisLine={{ stroke: "var(--border)" }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "var(--muted)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "var(--accent-soft)" }}
              contentStyle={{
                background: "var(--surface-raised)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                color: "var(--foreground)",
                fontSize: "12px",
              }}
              formatter={(value) => [`${value}`, "Movies"]}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={48}>
              {data.map((entry) => (
                <Cell key={entry.rating} fill={BAR_COLORS[entry.rating] ?? "var(--chart-1)"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
