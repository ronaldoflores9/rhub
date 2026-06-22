import { Star } from "lucide-react";

import { ChartCard } from "@/components/movies/charts/chart-card";
import { Badge } from "@/components/ui/badge";
import { STATUS_META } from "@/lib/movies";
import type { HighestRatedMovie } from "@/types/movie";

type HighestRatedListProps = {
  movies: HighestRatedMovie[];
};

export function HighestRatedList({ movies }: HighestRatedListProps) {
  const empty = movies.length === 0;

  return (
    <ChartCard
      title="Highest-rated movies"
      description="Top picks by your star ratings"
      empty={empty}
      emptyMessage="No rated movies yet. Rate titles to build your top list."
      className="h-full"
    >
      <ul className="divide-y divide-border">
        {movies.map((movie, index) => {
          const status = STATUS_META[movie.status];
          return (
            <li key={movie.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface font-mono text-xs text-muted">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{movie.title}</p>
                <p className="text-xs text-muted">{movie.releaseYear}</p>
              </div>
              <Badge variant="outline" className={status.badgeClass}>
                {status.label}
              </Badge>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-warning">
                <Star className="size-3.5 fill-warning" aria-hidden />
                {movie.userRating}
              </span>
            </li>
          );
        })}
      </ul>
    </ChartCard>
  );
}
