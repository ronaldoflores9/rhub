"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

import {
  TASKS_STORAGE_KEY,
  computeStats,
  createSeedTasks,
  filterTasks,
  isValidTaskArray,
  sortTasks,
} from "@/lib/tasks";
import type { Task, TaskFilters, TaskInput } from "@/types/task";

const DEFAULT_FILTERS: TaskFilters = {
  status: "all",
  priority: "all",
  category: "all",
  search: "",
};

/*
  localStorage-backed external store for tasks.

  Using useSyncExternalStore keeps the hook lint-clean (no setState-in-effect)
  and makes SSR hydration safe: the server snapshot is an empty list and the
  client swaps in persisted data after hydration without a mismatch warning.
*/
const EMPTY_TASKS: Task[] = [];
let snapshot: Task[] | null = null;
const listeners = new Set<() => void>();

function readFromStorage(): Task[] {
  try {
    const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (isValidTaskArray(parsed)) return parsed;

    const seed = createSeedTasks();
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(seed));
    return seed;
  } catch {
    return createSeedTasks();
  }
}

function handleStorageEvent(event: StorageEvent) {
  if (event.key && event.key !== TASKS_STORAGE_KEY) return;
  snapshot = readFromStorage();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0 && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageEvent);
  }
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

function getSnapshot(): Task[] {
  if (snapshot === null) snapshot = readFromStorage();
  return snapshot;
}

function getServerSnapshot(): Task[] {
  return EMPTY_TASKS;
}

function commit(next: Task[]) {
  snapshot = next;
  try {
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Best-effort persistence; ignore quota / serialization errors.
  }
  listeners.forEach((listener) => listener());
}

function mutate(updater: (prev: Task[]) => Task[]) {
  commit(updater(getSnapshot()));
}

/**
 * Single source of truth for the Tasks module: persisted state, CRUD, and
 * derived data (filtered list + stats). Client only — no DB / API.
 */
export function useTasks() {
  const tasks = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);

  const addTask = useCallback((input: TaskInput) => {
    const now = new Date().toISOString();
    const task: Task = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      description: input.description?.trim() || undefined,
      date: input.date,
      priority: input.priority,
      category: input.category,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    mutate((prev) => [task, ...prev]);
  }, []);

  const updateTask = useCallback((id: string, input: TaskInput) => {
    mutate((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              title: input.title.trim(),
              description: input.description?.trim() || undefined,
              date: input.date,
              priority: input.priority,
              category: input.category,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  }, []);

  const toggleComplete = useCallback((id: string) => {
    mutate((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
          : task,
      ),
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    mutate((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const visibleTasks = useMemo(
    () => sortTasks(filterTasks(tasks, filters)),
    [tasks, filters],
  );
  const stats = useMemo(() => computeStats(tasks), [tasks]);

  return {
    tasks,
    visibleTasks,
    stats,
    filters,
    setFilters,
    resetFilters,
    addTask,
    updateTask,
    toggleComplete,
    deleteTask,
    hydrated,
  };
}
