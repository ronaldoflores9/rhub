import type { Metadata } from "next";
import { Rocket } from "lucide-react";

import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = {
  title: "Space",
};

export default function SpacePage() {
  return (
    <PlaceholderPage
      title="Space"
      description="Aerospace-inspired tools, logs, and space data."
      icon={Rocket}
      phase="Phase 6"
      plannedFeatures={[
        "Space daily brief and NASA APOD",
        "Upcoming rocket launches",
        "Rocketry calculators (TWR, apogee, descent)",
        "Mission logs and engineering notes",
      ]}
    />
  );
}
