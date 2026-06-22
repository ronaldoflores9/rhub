"use client";

import { useState } from "react";
import { Film, MoreVertical, Pencil, Trash2 } from "lucide-react";

import { MovieRating } from "@/components/movies/movie-rating";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MOVIE_STATUSES, STATUS_META } from "@/lib/movies";
import { cn } from "@/lib/utils";
import type { Movie, MovieStatus } from "@/types/movie";

type MovieCardProps = {
  movie: Movie;
  onEdit: (movie: Movie) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: MovieStatus) => void;
  onRatingChange: (id: string, rating: number) => void;
};

export function MovieCard({
  movie,
  onEdit,
  onDelete,
  onStatusChange,
  onRatingChange,
}: MovieCardProps) {
  const [posterError, setPosterError] = useState(false);
  const status = STATUS_META[movie.status];
  const showPoster = movie.posterUrl && !posterError;

  return (
    <Card className="group flex flex-col overflow-hidden transition-colors hover:border-border-strong">
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-surface-raised">
        {showPoster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={movie.posterUrl}
            alt=""
            className="size-full object-cover"
            loading="lazy"
            onError={() => setPosterError(true)}
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-surface-raised to-surface p-4 text-center">
            <Film className="size-10 text-muted" aria-hidden />
            <p className="line-clamp-3 text-xs font-medium text-muted-strong">{movie.title}</p>
          </div>
        )}
        <div className="absolute left-2 top-2">
          <Badge variant="outline" className={cn("backdrop-blur-sm", status.badgeClass)}>
            {status.label}
          </Badge>
        </div>
        <div className="absolute right-2 top-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex size-7 items-center justify-center rounded-md border border-border/60 bg-background/80 text-muted backdrop-blur-sm transition-colors hover:text-foreground"
                aria-label="Movie actions"
              >
                <MoreVertical className="size-4" aria-hidden />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem onSelect={() => onEdit(movie)}>
                <Pencil />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Set status</DropdownMenuLabel>
              {MOVIE_STATUSES.map((value) => (
                <DropdownMenuItem
                  key={value}
                  onSelect={() => onStatusChange(movie.id, value)}
                  disabled={movie.status === value}
                >
                  {STATUS_META[value].label}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => onDelete(movie.id)}>
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-foreground">{movie.title}</h3>
          <p className="text-xs text-muted">{movie.releaseYear}</p>
        </div>

        {movie.genres.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {movie.genres.slice(0, 3).map((genre) => (
              <Badge key={genre} variant="outline" className="text-[10px] text-muted-strong">
                {genre}
              </Badge>
            ))}
            {movie.genres.length > 3 ? (
              <Badge variant="outline" className="text-[10px] text-muted">
                +{movie.genres.length - 3}
              </Badge>
            ) : null}
          </div>
        ) : null}

        <MovieRating
          value={movie.userRating}
          onChange={(rating) => onRatingChange(movie.id, rating)}
          size="sm"
        />

        {movie.userReview ? (
          <p className="line-clamp-2 text-xs text-muted">{movie.userReview}</p>
        ) : null}

        {movie.watchedDate && (movie.status === "watched" || movie.status === "favorite") ? (
          <p className="mt-auto text-[10px] font-mono uppercase tracking-wider text-muted">
            Watched {movie.watchedDate}
          </p>
        ) : null}
      </div>
    </Card>
  );
}
