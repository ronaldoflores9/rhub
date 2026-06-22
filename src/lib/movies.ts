import type {
  Movie,
  MovieFilters,
  MovieStats,
  MovieStatus,
} from "@/types/movie";

export const MOVIES_STORAGE_KEY = "rhub.movies.v1";

export const MOVIE_STATUSES: MovieStatus[] = [
  "watchlist",
  "watched",
  "favorite",
  "abandoned",
];

export const STATUS_META: Record<
  MovieStatus,
  { label: string; badgeClass: string }
> = {
  watchlist: {
    label: "Watchlist",
    badgeClass: "border-accent/30 bg-accent/10 text-accent",
  },
  watched: {
    label: "Watched",
    badgeClass: "border-success/30 bg-success/10 text-success",
  },
  favorite: {
    label: "Favorite",
    badgeClass: "border-warning/30 bg-warning/10 text-warning",
  },
  abandoned: {
    label: "Abandoned",
    badgeClass: "border-border bg-surface-raised text-muted-strong",
  },
};

export const GENRES = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Thriller",
  "Western",
] as const;

export function todayISO(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function matchesRatingFilter(rating: number, filter: MovieFilters["rating"]): boolean {
  if (filter === "all") return true;
  if (filter === "5") return rating === 5;
  if (filter === "4+") return rating >= 4;
  if (filter === "3+") return rating >= 3;
  return true;
}

export function filterMovies(movies: Movie[], filters: MovieFilters): Movie[] {
  const search = filters.search.trim().toLowerCase();

  return movies.filter((movie) => {
    if (filters.status !== "all" && movie.status !== filters.status) return false;
    if (!matchesRatingFilter(movie.userRating, filters.rating)) return false;
    if (filters.genre !== "all" && !movie.genres.includes(filters.genre)) return false;

    if (search) {
      const haystack = `${movie.title} ${movie.userReview ?? ""} ${movie.genres.join(" ")}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    return true;
  });
}

/** Newest first, then by title. */
export function sortMovies(movies: Movie[]): Movie[] {
  return [...movies].sort((a, b) => {
    if (a.updatedAt !== b.updatedAt) return a.updatedAt < b.updatedAt ? 1 : -1;
    return a.title.localeCompare(b.title);
  });
}

export function computeMovieStats(movies: Movie[]): MovieStats {
  const total = movies.length;
  const watched = movies.filter((m) => m.status === "watched").length;
  const watchlist = movies.filter((m) => m.status === "watchlist").length;
  const favorite = movies.filter((m) => m.status === "favorite").length;
  const rated = movies.filter((m) => m.userRating > 0);
  const averageRating = rated.length
    ? Math.round((rated.reduce((sum, m) => sum + m.userRating, 0) / rated.length) * 10) / 10
    : 0;

  return { total, watched, watchlist, favorite, averageRating };
}

function isMovie(value: unknown): value is Movie {
  if (typeof value !== "object" || value === null) return false;
  const m = value as Record<string, unknown>;
  return (
    typeof m.id === "string" &&
    typeof m.title === "string" &&
    typeof m.releaseYear === "number" &&
    Array.isArray(m.genres) &&
    typeof m.userRating === "number" &&
    typeof m.createdAt === "string" &&
    typeof m.updatedAt === "string" &&
    MOVIE_STATUSES.includes(m.status as MovieStatus) &&
    m.userRating >= 0 &&
    m.userRating <= 5
  );
}

export function isValidMovieArray(value: unknown): value is Movie[] {
  return Array.isArray(value) && value.every(isMovie);
}

export function createSeedMovies(): Movie[] {
  const now = new Date().toISOString();

  const base: Array<Omit<Movie, "id" | "createdAt" | "updatedAt">> = [
    {
      title: "Interstellar",
      releaseYear: 2014,
      genres: ["Sci-Fi", "Drama", "Adventure"],
      status: "watched",
      userRating: 5,
      userReview: "Epic scale and emotional core. Nolan at his best.",
      watchedDate: "2026-06-15",
    },
    {
      title: "Arrival",
      releaseYear: 2016,
      genres: ["Sci-Fi", "Drama", "Mystery"],
      status: "favorite",
      userRating: 5,
      userReview: "Thoughtful first-contact story with a perfect twist.",
      watchedDate: "2026-06-10",
    },
    {
      title: "Dune: Part Two",
      releaseYear: 2024,
      genres: ["Sci-Fi", "Adventure", "Drama"],
      status: "watchlist",
      userRating: 0,
    },
    {
      title: "Blade Runner 2049",
      releaseYear: 2017,
      genres: ["Sci-Fi", "Thriller", "Mystery"],
      status: "watched",
      userRating: 4,
      watchedDate: "2026-05-20",
    },
    {
      title: "The Martian",
      releaseYear: 2015,
      genres: ["Sci-Fi", "Adventure", "Drama"],
      status: "watchlist",
      userRating: 0,
    },
  ];

  return base.map((movie) => ({
    ...movie,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  }));
}
