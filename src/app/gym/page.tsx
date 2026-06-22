import type { Metadata } from "next";
import { Dumbbell } from "lucide-react";

import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = {
  title: "Gym",
};

export default function GymPage() {
  return (
    <PlaceholderPage
      title="Gym"
      description="Track routines, workouts, body weight, and progress."
      icon={Dumbbell}
      phase="Phase 4"
      plannedFeatures={[
        "Routines and exercise library",
        "Workout logs with sets, reps, and weight",
        "Body weight and volume tracking",
        "Progress charts and progression suggestions",
      ]}
    />
  );
}
