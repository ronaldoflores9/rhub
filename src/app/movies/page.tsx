import type { Metadata } from "next";

import { MoviesView } from "@/components/movies/movies-view";

export const metadata: Metadata = {
  title: "Movies",
};

export default function MoviesPage() {
  return <MoviesView />;
}
