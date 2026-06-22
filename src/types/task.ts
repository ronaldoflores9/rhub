export type Priority = "low" | "medium" | "high";

export type Category = "personal" | "work" | "study" | "gym" | "project";

/** A single task. Dates are stored as ISO strings for safe serialization. */
export type Task = {
  id: string;
  title: string;
  description?: string;
  date: string; // due date, yyyy-MM-dd
  priority: Priority;
  category: Category;
  completed: boolean;
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
};

/** Payload used to create or edit a task (the user-editable fields). */
export type TaskInput = {
  title: string;
  description?: string;
  date: string;
  priority: Priority;
  category: Category;
};

export type StatusFilter = "all" | "completed" | "pending";
export type PriorityFilter = "all" | Priority;
export type CategoryFilter = "all" | Category;

export type TaskFilters = {
  status: StatusFilter;
  priority: PriorityFilter;
  category: CategoryFilter;
  search: string;
};

export type TaskStats = {
  total: number;
  completed: number;
  pending: number;
  highPriority: number;
  completionRate: number; // 0–100
};
