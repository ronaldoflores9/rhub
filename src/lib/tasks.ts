import { addDays, format, parseISO } from "date-fns";

import type {
  Category,
  Priority,
  Task,
  TaskFilters,
  TaskStats,
} from "@/types/task";

export const TASKS_STORAGE_KEY = "rhub.tasks.v1";

export const PRIORITIES: Priority[] = ["low", "medium", "high"];
export const CATEGORIES: Category[] = [
  "personal",
  "work",
  "study",
  "gym",
  "project",
];

export const PRIORITY_META: Record<
  Priority,
  { label: string; badgeClass: string; dotClass: string; weight: number }
> = {
  high: {
    label: "High",
    badgeClass: "border-danger/30 bg-danger/10 text-danger",
    dotClass: "bg-danger",
    weight: 0,
  },
  medium: {
    label: "Medium",
    badgeClass: "border-warning/30 bg-warning/10 text-warning",
    dotClass: "bg-warning",
    weight: 1,
  },
  low: {
    label: "Low",
    badgeClass: "border-border bg-surface-raised text-muted-strong",
    dotClass: "bg-muted",
    weight: 2,
  },
};

export const CATEGORY_META: Record<Category, { label: string; dotClass: string }> = {
  personal: { label: "Personal", dotClass: "bg-accent" },
  work: { label: "Work", dotClass: "bg-success" },
  study: { label: "Study", dotClass: "bg-warning" },
  gym: { label: "Gym", dotClass: "bg-danger" },
  project: { label: "Project", dotClass: "bg-[#a78bfa]" },
};

/* ----------------------------- date helpers ----------------------------- */

export function toISODate(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function todayISO(): string {
  return toISODate(new Date());
}

export function isOverdue(task: Task): boolean {
  return !task.completed && task.date < todayISO();
}

export function isDueToday(task: Task): boolean {
  return task.date === todayISO();
}

/** Human-friendly due-date label: Today / Tomorrow / "Jun 24". */
export function formatTaskDate(dateIso: string): string {
  const today = todayISO();
  if (dateIso === today) return "Today";
  if (dateIso === toISODate(addDays(new Date(), 1))) return "Tomorrow";

  const parsed = parseISO(dateIso);
  const sameYear = parsed.getFullYear() === new Date().getFullYear();
  return format(parsed, sameYear ? "MMM d" : "MMM d, yyyy");
}

/* ------------------------------- queries -------------------------------- */

export function filterTasks(tasks: Task[], filters: TaskFilters): Task[] {
  const search = filters.search.trim().toLowerCase();

  return tasks.filter((task) => {
    if (filters.status === "completed" && !task.completed) return false;
    if (filters.status === "pending" && task.completed) return false;
    if (filters.priority !== "all" && task.priority !== filters.priority) return false;
    if (filters.category !== "all" && task.category !== filters.category) return false;

    if (search) {
      const haystack = `${task.title} ${task.description ?? ""}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    return true;
  });
}

/** Pending first, then by due date ascending, then by priority (high → low). */
export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return PRIORITY_META[a.priority].weight - PRIORITY_META[b.priority].weight;
  });
}

export function computeStats(tasks: Task[]): TaskStats {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter((task) => task.priority === "high").length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  return { total, completed, pending, highPriority, completionRate };
}

/** Tasks whose due date is today. */
export function getTodayTasks(tasks: Task[]): Task[] {
  const today = todayISO();
  return tasks.filter((task) => task.date === today);
}

/**
 * Deterministic (non-AI) one-line summary of today's tasks for the dashboard.
 * Order matters: empty → all done → pending high priority → general pending.
 */
export function buildTodayMission(tasks: Task[]): string {
  if (tasks.length === 0) {
    return "No tasks planned for today. Add a task to start your mission.";
  }

  const pending = tasks.filter((task) => !task.completed);
  if (pending.length === 0) {
    return "Mission accomplished. All tasks for today are complete.";
  }

  if (pending.some((task) => task.priority === "high")) {
    return "Focus on high-priority tasks first.";
  }

  return "You have pending tasks for today. Keep progressing.";
}

/* ----------------------------- persistence ------------------------------ */

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === "string" &&
    typeof t.title === "string" &&
    typeof t.date === "string" &&
    typeof t.completed === "boolean" &&
    typeof t.createdAt === "string" &&
    typeof t.updatedAt === "string" &&
    PRIORITIES.includes(t.priority as Priority) &&
    CATEGORIES.includes(t.category as Category)
  );
}

export function isValidTaskArray(value: unknown): value is Task[] {
  return Array.isArray(value) && value.every(isTask);
}

/** Deletable example tasks seeded on first run so the module isn't empty. */
export function createSeedTasks(): Task[] {
  const now = new Date();
  const nowIso = now.toISOString();

  const base: Array<Omit<Task, "id" | "createdAt" | "updatedAt">> = [
    {
      title: "Finish RHub Phase 2 — Tasks module",
      description: "Wire up CRUD, filters, and localStorage persistence.",
      date: toISODate(now),
      priority: "high",
      category: "project",
      completed: false,
    },
    {
      title: "Leg day workout",
      description: "Squats, lunges, calf raises.",
      date: toISODate(now),
      priority: "medium",
      category: "gym",
      completed: false,
    },
    {
      title: "Read avionics chapter 4",
      date: toISODate(addDays(now, 2)),
      priority: "low",
      category: "study",
      completed: false,
    },
    {
      title: "Plan weekly groceries",
      date: toISODate(addDays(now, 1)),
      priority: "medium",
      category: "personal",
      completed: false,
    },
    {
      title: "Submit expense report",
      date: toISODate(addDays(now, -1)),
      priority: "high",
      category: "work",
      completed: true,
    },
  ];

  return base.map((task) => ({
    ...task,
    id: crypto.randomUUID(),
    createdAt: nowIso,
    updatedAt: nowIso,
  }));
}
