import { format, parseISO, startOfMonth } from "date-fns";

import { computeMovieStats } from "@/lib/movies";
import type {
  GenreCount,
  HighestRatedMovie,
  MonthCount,
  Movie,
  MovieAnalytics,
  MovieStats,
  RatingBucket,
} from "@/types/movie";

const WATCHED_STATUSES = new Set<Movie["status"]>(["watched", "favorite"]);
const TOP_GENRE_LIMIT = 6;
const HIGHEST_RATED_LIMIT = 5;

function monthKeyFromDate(isoDate: string): string {
  return isoDate.slice(0, 7);
}

function monthLabel(monthKey: string): string {
  return format(parseISO(`${monthKey}-01`), "MMM yyyy");
}

/** Movies with status watched/favorite that have a watchedDate. */
export function getWatchedMoviesWithDate(movies: Movie[]): Movie[] {
  return movies.filter(
    (movie) => WATCHED_STATUSES.has(movie.status) && Boolean(movie.watchedDate),
  );
}

export function computeWatchedByMonth(movies: Movie[]): MonthCount[] {
  const counts = new Map<string, number>();

  for (const movie of getWatchedMoviesWithDate(movies)) {
    const key = monthKeyFromDate(movie.watchedDate!);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, count]) => ({
      monthKey,
      label: monthLabel(monthKey),
      count,
    }));
}

export function computeRatingDistribution(movies: Movie[]): RatingBucket[] {
  const counts = new Map<number, number>();
  for (let rating = 0; rating <= 5; rating += 1) counts.set(rating, 0);

  for (const movie of movies) {
    const rating = Math.min(5, Math.max(0, Math.round(movie.userRating)));
    counts.set(rating, (counts.get(rating) ?? 0) + 1);
  }

  return [...counts.entries()].map(([rating, count]) => ({
    rating,
    label: rating === 0 ? "Unrated" : `${rating}★`,
    count,
  }));
}

export function computeTopGenres(movies: Movie[], limit = TOP_GENRE_LIMIT): GenreCount[] {
  const counts = new Map<string, number>();

  for (const movie of movies) {
    for (const genre of movie.genres) {
      counts.set(genre, (counts.get(genre) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([genre, count]) => ({ genre, count }));
}

export function computeHighestRated(
  movies: Movie[],
  limit = HIGHEST_RATED_LIMIT,
): HighestRatedMovie[] {
  return movies
    .filter((movie) => movie.userRating > 0)
    .sort((a, b) => {
      if (b.userRating !== a.userRating) return b.userRating - a.userRating;
      return b.updatedAt.localeCompare(a.updatedAt);
    })
    .slice(0, limit)
    .map((movie) => ({
      id: movie.id,
      title: movie.title,
      releaseYear: movie.releaseYear,
      userRating: movie.userRating,
      status: movie.status,
    }));
}

function countWatchedThisMonth(movies: Movie[]): number {
  const currentKey = format(startOfMonth(new Date()), "yyyy-MM");
  return getWatchedMoviesWithDate(movies).filter(
    (movie) => monthKeyFromDate(movie.watchedDate!) === currentKey,
  ).length;
}

export function buildMovieInsights(movies: Movie[], stats: MovieStats): string[] {
  const insights: string[] = [];

  if (stats.averageRating > 0) {
    insights.push(`Your average rating is ${stats.averageRating} stars.`);
  }

  const topGenres = computeTopGenres(movies, 1);
  if (topGenres.length > 0 && topGenres[0].count > 0) {
    insights.push(`Your favorite genre appears to be ${topGenres[0].genre}.`);
  }

  const thisMonth = countWatchedThisMonth(movies);
  if (thisMonth > 0) {
    insights.push(
      `You watched ${thisMonth} movie${thisMonth === 1 ? "" : "s"} this month.`,
    );
  }

  if (stats.watchlist > 0) {
    insights.push(
      `${stats.watchlist} movie${stats.watchlist === 1 ? "" : "s"} on your watchlist.`,
    );
  }

  if (insights.length === 0) {
    insights.push("Add and rate movies to unlock personal insights.");
  }

  return insights;
}

export function computeMovieAnalytics(movies: Movie[]): MovieAnalytics {
  const stats = computeMovieStats(movies);

  return {
    watchedByMonth: computeWatchedByMonth(movies),
    ratingDistribution: computeRatingDistribution(movies),
    topGenres: computeTopGenres(movies),
    highestRated: computeHighestRated(movies),
    insights: buildMovieInsights(movies, stats),
  };
}
