"use client";

import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GENRES, MOVIE_STATUSES, STATUS_META } from "@/lib/movies";
import type { MovieFilters as MovieFiltersValue, RatingFilter, StatusFilter } from "@/types/movie";

type MovieFiltersProps = {
  filters: MovieFiltersValue;
  onChange: (filters: MovieFiltersValue) => void;
  onReset: () => void;
};

const RATING_OPTIONS: { value: RatingFilter; label: string }[] = [
  { value: "all", label: "All ratings" },
  { value: "5", label: "5 stars" },
  { value: "4+", label: "4+ stars" },
  { value: "3+", label: "3+ stars" },
];

export function MovieFilters({ filters, onChange, onReset }: MovieFiltersProps) {
  const hasActiveFilters =
    filters.status !== "all" ||
    filters.rating !== "all" ||
    filters.genre !== "all" ||
    filters.search.trim() !== "";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="relative flex-1 sm:min-w-56">
        <Search
          className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted"
          aria-hidden
        />
        <Input
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
          placeholder="Search movies..."
          className="pl-8"
          aria-label="Search movies"
        />
      </div>

      <Select
        value={filters.status}
        onValueChange={(value) => onChange({ ...filters, status: value as StatusFilter })}
      >
        <SelectTrigger className="w-full sm:w-36" aria-label="Filter by status">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All status</SelectItem>
          {MOVIE_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {STATUS_META[status].label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.rating}
        onValueChange={(value) => onChange({ ...filters, rating: value as RatingFilter })}
      >
        <SelectTrigger className="w-full sm:w-36" aria-label="Filter by rating">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {RATING_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.genre}
        onValueChange={(value) => onChange({ ...filters, genre: value })}
      >
        <SelectTrigger className="w-full sm:w-40" aria-label="Filter by genre">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All genres</SelectItem>
          {GENRES.map((genre) => (
            <SelectItem key={genre} value={genre}>
              {genre}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters ? (
        <Button variant="ghost" size="sm" onClick={onReset} className="text-muted">
          <X />
          Clear
        </Button>
      ) : null}
    </div>
  );
}
