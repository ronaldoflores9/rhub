"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES, CATEGORY_META, PRIORITIES, PRIORITY_META, todayISO } from "@/lib/tasks";
import type { Category, Priority, Task, TaskInput } from "@/types/task";

type TaskFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  initialTask?: Task | null;
  onSubmit: (input: TaskInput) => void;
};

const labelClass = "text-xs font-medium text-muted-strong";

export function TaskForm({ open, onOpenChange, mode, initialTask, onSubmit }: TaskFormProps) {
  // The parent remounts this form (via `key`) on each open, so initial state
  // is derived directly from props — no reset effect needed.
  const [title, setTitle] = useState(initialTask?.title ?? "");
  const [description, setDescription] = useState(initialTask?.description ?? "");
  const [date, setDate] = useState(initialTask?.date ?? todayISO());
  const [priority, setPriority] = useState<Priority>(initialTask?.priority ?? "medium");
  const [category, setCategory] = useState<Category>(initialTask?.category ?? "personal");

  const trimmedTitle = title.trim();
  const canSubmit = trimmedTitle.length > 0 && date.length > 0;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit({ title: trimmedTitle, description, date, priority, category });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{mode === "edit" ? "Edit task" : "New task"}</DialogTitle>
          <DialogDescription>
            {mode === "edit"
              ? "Update the details of this task."
              : "Add a task to your mission queue."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <label htmlFor="task-title" className={labelClass}>
              Title
            </label>
            <Input
              id="task-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Finish weekly review"
              autoFocus
              required
            />
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="task-description" className={labelClass}>
              Description <span className="text-muted">(optional)</span>
            </label>
            <Textarea
              id="task-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Add any details..."
            />
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="task-date" className={labelClass}>
              Due date
            </label>
            <Input
              id="task-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <label className={labelClass}>Priority</label>
              <Select value={priority} onValueChange={(value) => setPriority(value as Priority)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRIORITIES.map((value) => (
                    <SelectItem key={value} value={value}>
                      {PRIORITY_META[value].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1.5">
              <label className={labelClass}>Category</label>
              <Select value={category} onValueChange={(value) => setCategory(value as Category)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((value) => (
                    <SelectItem key={value} value={value}>
                      {CATEGORY_META[value].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={!canSubmit}>
              {mode === "edit" ? "Save changes" : "Add task"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
