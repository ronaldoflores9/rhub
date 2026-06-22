import type { LucideIcon } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type PlaceholderPageProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Bullet list of what this module will do once built. */
  plannedFeatures: string[];
  /** Which roadmap phase delivers this module. */
  phase: string;
};

/**
 * Shared scaffold for routes whose modules are not built yet (Phase 1).
 * Keeps page.tsx files thin and the empty states consistent.
 */
export function PlaceholderPage({
  title,
  description,
  icon: Icon,
  plannedFeatures,
  phase,
}: PlaceholderPageProps) {
  return (
    <div className="space-y-8">
      <PageHeader
        title={title}
        description={description}
        actions={<Badge variant="accent">{phase}</Badge>}
      />

      <Card className="overflow-hidden">
        <div className="flex flex-col items-center gap-5 px-6 py-14 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl border border-border bg-surface-raised text-accent">
            <Icon className="size-7" aria-hidden />
          </div>
          <div className="max-w-md space-y-1.5">
            <p className="text-base font-medium text-foreground">Module coming online soon</p>
            <p className="text-sm text-muted">
              This section is part of the RHub roadmap. The shell and navigation are ready —
              functionality lands in {phase}.
            </p>
          </div>

          <div className="mt-2 w-full max-w-md text-left">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
              Planned features
            </p>
            <ul className="space-y-2">
              {plannedFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-surface-raised/60 px-3 py-2 text-sm text-muted-strong"
                >
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
