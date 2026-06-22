"use client";

import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";

import { NAV_ITEMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

type AppHeaderProps = {
  onMenuClick: () => void;
};

function useCurrentSection() {
  const pathname = usePathname();
  const match = NAV_ITEMS.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
  return match ?? NAV_ITEMS[0];
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const section = useCurrentSection();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <Button
        variant="outline"
        size="icon"
        onClick={onMenuClick}
        className="text-muted lg:hidden"
        aria-label="Open navigation menu"
      >
        <Menu />
      </Button>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{section.label}</p>
        <p className="hidden truncate text-xs text-muted sm:block">{section.description}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* System status — aerospace flavor, static (no DB/API yet) */}
        <div className="hidden items-center gap-2 lg:flex">
          <span className="size-1.5 rounded-full bg-success" aria-hidden />
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Systems nominal
          </span>
        </div>

        <Separator orientation="vertical" className="hidden h-6 lg:block" />

        <Button variant="outline" size="sm" className="hidden text-muted md:inline-flex">
          <Search />
          <span>Search</span>
          <kbd className="ml-1 rounded border border-border bg-surface px-1 font-mono text-[10px] text-muted">
            ⌘K
          </kbd>
        </Button>

        <span
          className="flex size-9 items-center justify-center rounded-full border border-border bg-surface-raised text-xs font-semibold text-muted-strong"
          aria-hidden
        >
          R
        </span>
      </div>
    </header>
  );
}
