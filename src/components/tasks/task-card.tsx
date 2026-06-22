"use client";

import { CalendarDays, MoreVertical, Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CATEGORY_META, PRIORITY_META, formatTaskDate, isOverdue } from "@/lib/tasks";
import { cn } from "@/lib/utils";
import type { Task } from "@/types/task";

type TaskCardProps = {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

export function TaskCard({ task, onToggle, onEdit, onDelete }: TaskCardProps) {
  const priority = PRIORITY_META[task.priority];
  const category = CATEGORY_META[task.category];
  const overdue = isOverdue(task);

  return (
    <Card className={cn("p-4 transition-colors", task.completed && "opacity-70")}>
      <div className="flex items-start gap-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="mt-0.5"
          aria-label={task.completed ? "Mark task as pending" : "Mark task as complete"}
        />

        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "text-sm font-medium text-foreground",
              task.completed && "text-muted line-through",
            )}
          >
            {task.title}
          </p>
          {task.description ? (
            <p className="mt-0.5 line-clamp-2 text-xs text-muted">{task.description}</p>
          ) : null}

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={priority.badgeClass}>
              {priority.label}
            </Badge>
            <Badge variant="outline" className="gap-1.5 border-border text-muted-strong">
              <span className={cn("size-1.5 rounded-full", category.dotClass)} aria-hidden />
              {category.label}
            </Badge>
            <span
              className={cn(
                "inline-flex items-center gap-1 text-xs",
                overdue ? "text-danger" : "text-muted",
              )}
            >
              <CalendarDays className="size-3.5" aria-hidden />
              {formatTaskDate(task.date)}
              {overdue ? " · Overdue" : ""}
            </span>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
              aria-label="Task actions"
            >
              <MoreVertical className="size-4" aria-hidden />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36">
            <DropdownMenuItem onSelect={() => onEdit(task)}>
              <Pencil />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={() => onDelete(task.id)}>
              <Trash2 />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Card>
  );
}
