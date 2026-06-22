"use client";

import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type MovieRatingProps = {
  value: number;
  onChange?: (rating: number) => void;
  size?: "sm" | "md";
  className?: string;
};

export function MovieRating({ value, onChange, size = "md", className }: MovieRatingProps) {
  const interactive = typeof onChange === "function";
  const starSize = size === "sm" ? "size-3.5" : "size-4";

  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      role={interactive ? "radiogroup" : undefined}
      aria-label={interactive ? "Rate movie" : `Rating: ${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= value;
        const StarButton = interactive ? "button" : "span";

        return (
          <StarButton
            key={star}
            type={interactive ? "button" : undefined}
            className={cn(
              "transition-colors",
              interactive && "rounded-sm hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              filled ? "text-warning" : "text-muted/40",
            )}
            onClick={interactive ? () => onChange(star === value ? 0 : star) : undefined}
            aria-label={interactive ? `${star} star${star === 1 ? "" : "s"}` : undefined}
            aria-checked={interactive ? filled : undefined}
            role={interactive ? "radio" : undefined}
          >
            <Star
              className={cn(starSize, filled && "fill-warning")}
              aria-hidden
            />
          </StarButton>
        );
      })}
    </div>
  );
}
