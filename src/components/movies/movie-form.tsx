"use client";

import { useState } from "react";

import { MovieRating } from "@/components/movies/movie-rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { GENRES, MOVIE_STATUSES, STATUS_META, todayISO } from "@/lib/movies";
import { cn } from "@/lib/utils";
import type { Movie, MovieInput, MovieStatus } from "@/types/movie";

type MovieFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  initialMovie?: Movie | null;
  onSubmit: (input: MovieInput) => void;
};

const labelClass = "text-xs font-medium text-muted-strong";

export function MovieForm({ open, onOpenChange, mode, initialMovie, onSubmit }: MovieFormProps) {
  const [title, setTitle] = useState(initialMovie?.title ?? "");
  const [posterUrl, setPosterUrl] = useState(initialMovie?.posterUrl ?? "");
  const [releaseYear, setReleaseYear] = useState(String(initialMovie?.releaseYear ?? new Date().getFullYear()));
  const [genres, setGenres] = useState<string[]>(initialMovie?.genres ?? []);
  const [status, setStatus] = useState<MovieStatus>(initialMovie?.status ?? "watchlist");
  const [userRating, setUserRating] = useState(initialMovie?.userRating ?? 0);
  const [userReview, setUserReview] = useState(initialMovie?.userReview ?? "");
  const [watchedDate, setWatchedDate] = useState(initialMovie?.watchedDate ?? todayISO());

  const trimmedTitle = title.trim();
  const year = Number.parseInt(releaseYear, 10);
  const canSubmit = trimmedTitle.length > 0 && Number.isFinite(year) && year >= 1888 && year <= 2100;

  function toggleGenre(genre: string) {
    setGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit({
      title: trimmedTitle,
      posterUrl: posterUrl || undefined,
      releaseYear: year,
      genres,
      status,
      userRating,
      userReview: userReview || undefined,
      watchedDate:
        status === "watched" || status === "favorite" ? watchedDate : undefined,
    });
    onOpenChange(false);
  }

  const showWatchedDate = status === "watched" || status === "favorite";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{mode === "edit" ? "Edit movie" : "Add movie"}</DialogTitle>
          <DialogDescription>
            {mode === "edit"
              ? "Update this entry in your personal movie log."
              : "Manually add a movie to your collection."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <label htmlFor="movie-title" className={labelClass}>
              Title
            </label>
            <Input
              id="movie-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Interstellar"
              autoFocus
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <label htmlFor="movie-year" className={labelClass}>
                Release year
              </label>
              <Input
                id="movie-year"
                type="number"
                min={1888}
                max={2100}
                value={releaseYear}
                onChange={(event) => setReleaseYear(event.target.value)}
                required
              />
            </div>
            <div className="grid gap-1.5">
              <label className={labelClass}>Status</label>
              <Select value={status} onValueChange={(value) => setStatus(value as MovieStatus)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MOVIE_STATUSES.map((value) => (
                    <SelectItem key={value} value={value}>
                      {STATUS_META[value].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="movie-poster" className={labelClass}>
              Poster URL <span className="text-muted">(optional)</span>
            </label>
            <Input
              id="movie-poster"
              type="url"
              value={posterUrl}
              onChange={(event) => setPosterUrl(event.target.value)}
              placeholder="https://..."
            />
          </div>

          <div className="grid gap-1.5">
            <span className={labelClass}>Genres</span>
            <div className="flex flex-wrap gap-2">
              {GENRES.map((genre) => {
                const selected = genres.includes(genre);
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => toggleGenre(genre)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                      selected
                        ? "border-accent/40 bg-accent/15 text-accent"
                        : "border-border bg-surface-raised text-muted hover:text-foreground",
                    )}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-1.5">
            <span className={labelClass}>Your rating</span>
            <MovieRating value={userRating} onChange={setUserRating} />
            {userRating === 0 ? (
              <p className="text-xs text-muted">Click stars to rate (0 = unrated)</p>
            ) : null}
          </div>

          {showWatchedDate ? (
            <div className="grid gap-1.5">
              <label htmlFor="movie-watched-date" className={labelClass}>
                Watched date
              </label>
              <Input
                id="movie-watched-date"
                type="date"
                value={watchedDate}
                onChange={(event) => setWatchedDate(event.target.value)}
              />
            </div>
          ) : null}

          <div className="grid gap-1.5">
            <label htmlFor="movie-review" className={labelClass}>
              Review / notes <span className="text-muted">(optional)</span>
            </label>
            <Textarea
              id="movie-review"
              value={userReview}
              onChange={(event) => setUserReview(event.target.value)}
              placeholder="Your thoughts..."
            />
          </div>

          {genres.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {genres.map((genre) => (
                <Badge key={genre} variant="outline" className="text-muted-strong">
                  {genre}
                </Badge>
              ))}
            </div>
          ) : null}

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={!canSubmit}>
              {mode === "edit" ? "Save changes" : "Add movie"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
