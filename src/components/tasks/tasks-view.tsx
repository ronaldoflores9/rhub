"use client";

import { useState } from "react";
import { ListTodo, Plus } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskFilters } from "@/components/tasks/task-filters";
import { TaskForm } from "@/components/tasks/task-form";
import { TaskStats } from "@/components/tasks/task-stats";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTasks } from "@/hooks/use-tasks";
import type { Task, TaskInput } from "@/types/task";

export function TasksView() {
  const {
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
  } = useTasks();

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  // Bumped on each open to remount TaskForm with fresh initial state.
  const [formKey, setFormKey] = useState(0);

  function openCreate() {
    setEditingTask(null);
    setFormKey((key) => key + 1);
    setFormOpen(true);
  }

  function openEdit(task: Task) {
    setEditingTask(task);
    setFormKey((key) => key + 1);
    setFormOpen(true);
  }

  function handleSubmit(input: TaskInput) {
    if (editingTask) {
      updateTask(editingTask.id, input);
    } else {
      addTask(input);
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Tasks"
        description="Manage daily tasks and personal priorities."
        actions={
          <Button onClick={openCreate}>
            <Plus />
            New task
          </Button>
        }
      />

      {!hydrated ? (
        <Card className="p-10 text-center text-sm text-muted">Loading tasks…</Card>
      ) : (
        <>
          <TaskStats stats={stats} />
          <div className="space-y-4">
            <TaskFilters filters={filters} onChange={setFilters} onReset={resetFilters} />

            {visibleTasks.length > 0 ? (
              <div className="space-y-3">
                {visibleTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={toggleComplete}
                    onEdit={openEdit}
                    onDelete={deleteTask}
                  />
                ))}
              </div>
            ) : (
              <Card className="flex flex-col items-center gap-4 px-6 py-14 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-border bg-surface-raised text-accent">
                  <ListTodo className="size-6" aria-hidden />
                </div>
                {tasks.length === 0 ? (
                  <>
                    <div className="space-y-1">
                      <p className="text-base font-medium text-foreground">No tasks yet</p>
                      <p className="text-sm text-muted">
                        Create your first task to start tracking priorities.
                      </p>
                    </div>
                    <Button onClick={openCreate}>
                      <Plus />
                      New task
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="space-y-1">
                      <p className="text-base font-medium text-foreground">No matching tasks</p>
                      <p className="text-sm text-muted">
                        Try adjusting or clearing your filters.
                      </p>
                    </div>
                    <Button variant="outline" onClick={resetFilters}>
                      Clear filters
                    </Button>
                  </>
                )}
              </Card>
            )}
          </div>
        </>
      )}

      <TaskForm
        key={formKey}
        open={formOpen}
        onOpenChange={setFormOpen}
        mode={editingTask ? "edit" : "create"}
        initialTask={editingTask}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
