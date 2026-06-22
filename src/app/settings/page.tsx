import type { Metadata } from "next";
import { Settings } from "lucide-react";

import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <PlaceholderPage
      title="Settings"
      description="Preferences and configuration for your command center."
      icon={Settings}
      phase="Coming soon"
      plannedFeatures={[
        "Appearance — dark mode is the default for now",
        "Profile and account (after authentication)",
        "Data export and backups",
        "Module visibility and dashboard layout",
      ]}
    />
  );
}
