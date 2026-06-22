import {
  LayoutDashboard,
  ListTodo,
  Dumbbell,
  Film,
  Boxes,
  Rocket,
  Settings,
} from "lucide-react";

import type { NavItem } from "@/types/navigation";

export const APP_NAME = "RHub";
export const APP_TAGLINE = "Personal Mission Control";

/**
 * Primary navigation. Order here drives the sidebar.
 * Future routes (automations, reports, analytics) are added in later phases.
 */
export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Daily overview and mission status",
  },
  {
    label: "Tasks",
    href: "/tasks",
    icon: ListTodo,
    description: "Daily tasks and priorities",
  },
  {
    label: "Gym",
    href: "/gym",
    icon: Dumbbell,
    description: "Routines, logs and progress",
  },
  {
    label: "Movies",
    href: "/movies",
    icon: Film,
    description: "Watchlist, ratings and stats",
  },
  {
    label: "Collections",
    href: "/collections",
    icon: Boxes,
    description: "Inventory and estimated value",
  },
  {
    label: "Space",
    href: "/space",
    icon: Rocket,
    description: "Aerospace tools and mission logs",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Preferences and configuration",
  },
];
