"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

import {
  MOVIES_STORAGE_KEY,
  computeMovieStats,
  createSeedMovies,
  filterMovies,
  isValidMovieArray,
  sortMovies,
  todayISO,
} from "@/lib/movies";
import type { Movie, MovieFilters, MovieInput, MovieStatus } from "@/types/movie";

const DEFAULT_FILTERS: MovieFilters = {
  status: "all",
  rating: "all",
  genre: "all",
  search: "",
};

const EMPTY_MOVIES: Movie[] = [];
let snapshot: Movie[] | null = null;
const listeners = new Set<() => void>();

function readFromStorage(): Movie[] {
  try {
    const raw = window.localStorage.getItem(MOVIES_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (isValidMovieArray(parsed)) return parsed;

    const seed = createSeedMovies();
    window.localStorage.setItem(MOVIES_STORAGE_KEY, JSON.stringify(seed));
    return seed;
  } catch {
    return createSeedMovies();
  }
}

function handleStorageEvent(event: StorageEvent) {
  if (event.key && event.key !== MOVIES_STORAGE_KEY) return;
  snapshot = readFromStorage();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0 && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageEvent);
  }
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

function getSnapshot(): Movie[] {
  if (snapshot === null) snapshot = readFromStorage();
  return snapshot;
}

function getServerSnapshot(): Movie[] {
  return EMPTY_MOVIES;
}

function commit(next: Movie[]) {
  snapshot = next;
  try {
    window.localStorage.setItem(MOVIES_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Best-effort persistence.
  }
  listeners.forEach((listener) => listener());
}

function mutate(updater: (prev: Movie[]) => Movie[]) {
  commit(updater(getSnapshot()));
}

export function useMovies() {
  const movies = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [filters, setFilters] = useState<MovieFilters>(DEFAULT_FILTERS);

  const addMovie = useCallback((input: MovieInput) => {
    const now = new Date().toISOString();
    const movie: Movie = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      posterUrl: input.posterUrl?.trim() || undefined,
      releaseYear: input.releaseYear,
      genres: input.genres,
      status: input.status,
      userRating: input.userRating,
      userReview: input.userReview?.trim() || undefined,
      watchedDate:
        input.status === "watched" || input.status === "favorite"
          ? input.watchedDate || todayISO()
          : input.watchedDate,
      createdAt: now,
      updatedAt: now,
    };
    mutate((prev) => [movie, ...prev]);
  }, []);

  const updateMovie = useCallback((id: string, input: MovieInput) => {
    mutate((prev) =>
      prev.map((movie) =>
        movie.id === id
          ? {
              ...movie,
              title: input.title.trim(),
              posterUrl: input.posterUrl?.trim() || undefined,
              releaseYear: input.releaseYear,
              genres: input.genres,
              status: input.status,
              userRating: input.userRating,
              userReview: input.userReview?.trim() || undefined,
              watchedDate:
                input.status === "watched" || input.status === "favorite"
                  ? input.watchedDate || movie.watchedDate || todayISO()
                  : input.watchedDate,
              updatedAt: new Date().toISOString(),
            }
          : movie,
      ),
    );
  }, []);

  const deleteMovie = useCallback((id: string) => {
    mutate((prev) => prev.filter((movie) => movie.id !== id));
  }, []);

  const setStatus = useCallback((id: string, status: MovieStatus) => {
    mutate((prev) =>
      prev.map((movie) =>
        movie.id === id
          ? {
              ...movie,
              status,
              watchedDate:
                status === "watched" || status === "favorite"
                  ? movie.watchedDate || todayISO()
                  : movie.watchedDate,
              updatedAt: new Date().toISOString(),
            }
          : movie,
      ),
    );
  }, []);

  const setRating = useCallback((id: string, userRating: number) => {
    mutate((prev) =>
      prev.map((movie) =>
        movie.id === id
          ? { ...movie, userRating, updatedAt: new Date().toISOString() }
          : movie,
      ),
    );
  }, []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const visibleMovies = useMemo(
    () => sortMovies(filterMovies(movies, filters)),
    [movies, filters],
  );
  const stats = useMemo(() => computeMovieStats(movies), [movies]);

  return {
    movies,
    visibleMovies,
    stats,
    filters,
    setFilters,
    resetFilters,
    addMovie,
    updateMovie,
    deleteMovie,
    setStatus,
    setRating,
    hydrated,
  };
}
