"use client";

import { useState } from "react";
import { Film, Plus } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { MovieAnalyticsSection } from "@/components/movies/movie-analytics";
import { MovieCard } from "@/components/movies/movie-card";
import { MovieFilters } from "@/components/movies/movie-filters";
import { MovieForm } from "@/components/movies/movie-form";
import { MovieStats } from "@/components/movies/movie-stats";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useMovies } from "@/hooks/use-movies";
import type { Movie, MovieInput } from "@/types/movie";

export function MoviesView() {
  const {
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
  } = useMovies();

  const [formOpen, setFormOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [formKey, setFormKey] = useState(0);

  function openCreate() {
    setEditingMovie(null);
    setFormKey((key) => key + 1);
    setFormOpen(true);
  }

  function openEdit(movie: Movie) {
    setEditingMovie(movie);
    setFormKey((key) => key + 1);
    setFormOpen(true);
  }

  function handleSubmit(input: MovieInput) {
    if (editingMovie) {
      updateMovie(editingMovie.id, input);
    } else {
      addMovie(input);
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Movies"
        description="Track watched movies, watchlist, ratings, and personal reviews."
        actions={
          <Button onClick={openCreate}>
            <Plus />
            Add movie
          </Button>
        }
      />

      {!hydrated ? (
        <Card className="p-10 text-center text-sm text-muted">Loading movies…</Card>
      ) : (
        <>
          <MovieStats stats={stats} hydrated={hydrated} />
          <MovieAnalyticsSection movies={movies} stats={stats} hydrated={hydrated} />
          <div className="space-y-4">
            <MovieFilters filters={filters} onChange={setFilters} onReset={resetFilters} />

            {visibleMovies.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {visibleMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onEdit={openEdit}
                    onDelete={deleteMovie}
                    onStatusChange={setStatus}
                    onRatingChange={setRating}
                  />
                ))}
              </div>
            ) : (
              <Card className="flex flex-col items-center gap-4 px-6 py-14 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-border bg-surface-raised text-accent">
                  <Film className="size-6" aria-hidden />
                </div>
                {movies.length === 0 ? (
                  <>
                    <div className="space-y-1">
                      <p className="text-base font-medium text-foreground">No movies yet</p>
                      <p className="text-sm text-muted">
                        Add your first movie to start building your personal log.
                      </p>
                    </div>
                    <Button onClick={openCreate}>
                      <Plus />
                      Add movie
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="space-y-1">
                      <p className="text-base font-medium text-foreground">No matching movies</p>
                      <p className="text-sm text-muted">
                        Try adjusting or clearing your filters.
                      </p>
                    </div>
                    <Button variant="outline" onClick={resetFilters}>
                      Clear filters
                    </Button>
                  </>
                )}
              </Card>
            )}
          </div>
        </>
      )}

      <MovieForm
        key={formKey}
        open={formOpen}
        onOpenChange={setFormOpen}
        mode={editingMovie ? "edit" : "create"}
        initialMovie={editingMovie}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
