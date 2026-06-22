import { Film, Heart, ListVideo, Star, Video } from "lucide-react";

import { Card } from "@/components/ui/card";
import type { MovieStats as MovieStatsData } from "@/types/movie";

type StatItem = {
  label: string;
  value: string;
  icon: typeof Film;
  iconClass: string;
};

export function MovieStats({ stats, hydrated }: { stats: MovieStatsData; hydrated: boolean }) {
  const value = (n: number | string) => (hydrated ? String(n) : "—");

  const items: StatItem[] = [
    { label: "Total Movies", value: value(stats.total), icon: Film, iconClass: "text-accent" },
    { label: "Watched", value: value(stats.watched), icon: Video, iconClass: "text-success" },
    { label: "Watchlist", value: value(stats.watchlist), icon: ListVideo, iconClass: "text-muted-strong" },
    { label: "Favorites", value: value(stats.favorite), icon: Heart, iconClass: "text-warning" },
    {
      label: "Avg Rating",
      value: hydrated && stats.averageRating > 0 ? value(stats.averageRating) : hydrated ? "—" : "—",
      icon: Star,
      iconClass: "text-warning",
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-5">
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
    </section>
  );
}
