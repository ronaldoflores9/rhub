"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Rocket } from "lucide-react";

import { APP_NAME, APP_TAGLINE, NAV_ITEMS } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type AppSidebarProps = {
  /** Called after a nav link is clicked — used to close the mobile drawer. */
  onNavigate?: () => void;
};

export function AppSidebar({ onNavigate }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col gap-5 border-r border-border bg-sidebar/70 px-4 py-5 backdrop-blur-md">
      <Link
        href="/dashboard"
        onClick={onNavigate}
        className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-surface-hover"
      >
        <span className="flex size-9 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft text-accent">
          <Rocket className="size-5" aria-hidden />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold tracking-tight text-foreground">{APP_NAME}</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            {APP_TAGLINE}
          </span>
        </span>
      </Link>

      <Separator />

      <nav className="flex flex-1 flex-col gap-1" aria-label="Primary">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-accent-soft text-accent-foreground"
                  : "text-muted hover:bg-surface-hover hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "size-4.5 shrink-0 transition-colors",
                  isActive ? "text-accent" : "text-muted group-hover:text-foreground",
                )}
                aria-hidden
              />
              <span className="font-medium">{item.label}</span>
              {isActive ? (
                <span className="ml-auto size-1.5 rounded-full bg-accent" aria-hidden />
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="rounded-lg border border-border bg-surface-raised/60 px-3 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-success" aria-hidden />
          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
            Phase 1 · Online
          </p>
        </div>
        <p className="mt-1.5 text-xs text-muted-strong">App shell — mock data only</p>
      </div>
    </div>
  );
}
