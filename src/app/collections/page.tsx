import type { Metadata } from "next";
import { Boxes } from "lucide-react";

import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = {
  title: "Collections",
};

export default function CollectionsPage() {
  return (
    <PlaceholderPage
      title="Collections"
      description="Track personal collections and estimated value over time."
      icon={Boxes}
      phase="Phase 5"
      plannedFeatures={[
        "Add items with purchase price and condition",
        "Manual current value with price snapshots",
        "Invested vs. current value analytics",
        "Value-by-category charts",
      ]}
    />
  );
}
