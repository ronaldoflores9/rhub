"use client";

import { useMemo } from "react";
import { Sparkles } from "lucide-react";

import { HighestRatedList } from "@/components/movies/highest-rated-list";
import { MoviesByMonthChart } from "@/components/movies/charts/movies-by-month-chart";
import { RatingDistributionChart } from "@/components/movies/charts/rating-distribution-chart";
import { TopGenresChart } from "@/components/movies/charts/top-genres-chart";
import { Card } from "@/components/ui/card";
import { computeMovieAnalytics } from "@/lib/movie-analytics";
import type { Movie, MovieStats } from "@/types/movie";

type MovieAnalyticsProps = {
  movies: Movie[];
  stats: MovieStats;
  hydrated: boolean;
};

export function MovieAnalyticsSection({ movies, stats, hydrated }: MovieAnalyticsProps) {
  const analytics = useMemo(
    () => (hydrated ? computeMovieAnalytics(movies) : null),
    [movies, hydrated],
  );

  if (!hydrated || !analytics) {
    return (
      <Card className="p-10 text-center text-sm text-muted">Loading analytics…</Card>
    );
  }

  if (movies.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-2 px-6 py-10 text-center">
        <Sparkles className="size-8 text-accent" aria-hidden />
        <p className="text-base font-medium text-foreground">No movie analytics yet</p>
        <p className="max-w-md text-sm text-muted">
          Add movies, set watched dates, and rate titles to unlock charts and insights.
        </p>
      </Card>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-strong">
            Analytics
          </h2>
          <p className="text-xs text-muted">
            Insights from your {stats.total} saved movie{stats.total === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <Card className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">Insights</p>
        <ul className="mt-3 space-y-2">
          {analytics.insights.map((insight) => (
            <li key={insight} className="flex items-start gap-2 text-sm text-foreground">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden />
              {insight}
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <MoviesByMonthChart data={analytics.watchedByMonth} />
        <RatingDistributionChart data={analytics.ratingDistribution} />
        <TopGenresChart data={analytics.topGenres} />
        <HighestRatedList movies={analytics.highestRated} />
      </div>
    </section>
  );
}
