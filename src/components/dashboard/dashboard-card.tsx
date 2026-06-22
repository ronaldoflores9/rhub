import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import type { DashboardCard as DashboardCardData } from "@/types/dashboard";

export function DashboardCard({ card }: { card: DashboardCardData }) {
  const Icon = card.icon;

  return (
    <Card className="group flex flex-col transition-colors hover:border-border-strong">
      <Link href={card.href} className="flex flex-1 flex-col focus:outline-none">
        <div className="flex items-start gap-3 p-5">
          <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface-raised text-accent">
            <Icon className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="truncate text-sm font-semibold tracking-tight text-foreground">
                {card.title}
              </h3>
              <ArrowUpRight className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" aria-hidden />
            </div>
            <p className="truncate text-xs text-muted">{card.subtitle}</p>
          </div>
        </div>

        <ul className="mt-auto divide-y divide-border border-t border-border">
          {card.items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 px-5 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm text-foreground">{item.primary}</p>
                {item.secondary ? (
                  <p className="truncate text-xs text-muted">{item.secondary}</p>
                ) : null}
              </div>
              {item.meta ? (
                <span className="shrink-0 text-xs font-medium text-muted-strong">{item.meta}</span>
              ) : null}
            </li>
          ))}
        </ul>
      </Link>
    </Card>
  );
}
