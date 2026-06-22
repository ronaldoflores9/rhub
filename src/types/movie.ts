export type MovieStatus = "watchlist" | "watched" | "favorite" | "abandoned";

/** A saved movie. Dates are ISO strings for safe serialization. */
export type Movie = {
  id: string;
  title: string;
  posterUrl?: string;
  releaseYear: number;
  genres: string[];
  status: MovieStatus;
  userRating: number; // 0–5, 0 = unrated
  userReview?: string;
  watchedDate?: string; // yyyy-MM-dd
  createdAt: string;
  updatedAt: string;
};

/** User-editable fields when creating or editing a movie. */
export type MovieInput = {
  title: string;
  posterUrl?: string;
  releaseYear: number;
  genres: string[];
  status: MovieStatus;
  userRating: number;
  userReview?: string;
  watchedDate?: string;
};

export type StatusFilter = "all" | MovieStatus;
export type RatingFilter = "all" | "5" | "4+" | "3+";
export type GenreFilter = "all" | string;

export type MovieFilters = {
  status: StatusFilter;
  rating: RatingFilter;
  genre: GenreFilter;
  search: string;
};

export type MovieStats = {
  total: number;
  watched: number;
  watchlist: number;
  favorite: number;
  averageRating: number; // 0 when no rated movies
};

export type MonthCount = {
  monthKey: string; // yyyy-MM
  label: string; // e.g. Jun 2026
  count: number;
};

export type RatingBucket = {
  rating: number; // 0–5
  label: string;
  count: number;
};

export type GenreCount = {
  genre: string;
  count: number;
};

export type HighestRatedMovie = {
  id: string;
  title: string;
  releaseYear: number;
  userRating: number;
  status: MovieStatus;
};

export type MovieAnalytics = {
  watchedByMonth: MonthCount[];
  ratingDistribution: RatingBucket[];
  topGenres: GenreCount[];
  highestRated: HighestRatedMovie[];
  insights: string[];
};
