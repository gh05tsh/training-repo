import { randomUUID } from "node:crypto";
import type { CreateTaskInput, Task, UpdateTaskInput } from "./task";

export interface TaskRepository {
  list(): Task[];
  get(id: string): Task | undefined;
  create(input: CreateTaskInput): Task;
  update(id: string, updates: UpdateTaskInput): Task | undefined;
  delete(id: string): boolean;
}

export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks = new Map<string, Task>();

  list(): Task[] {
    return [...this.tasks.values()].map((task) => ({ ...task, tags: [...task.tags] }));
  }

  get(id: string): Task | undefined {
    const task = this.tasks.get(id);
    return task ? { ...task, tags: [...task.tags] } : undefined;
  }

  create(input: CreateTaskInput): Task {
    const now = new Date().toISOString();
    const task: Task = {
      id: randomUUID(),
      title: input.title,
      description: input.description,
      status: "todo",
      priority: input.priority,
      dueDate: input.dueDate ?? null,
      tags: [...input.tags],
      createdAt: now,
      updatedAt: now,
    };

    this.tasks.set(task.id, task);
    return { ...task, tags: [...task.tags] };
  }

  update(id: string, updates: UpdateTaskInput): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) {
      return undefined;
    }

    const updatedTask: Task = {
      ...task,
      ...updates,
      tags: updates.tags ? [...updates.tags] : task.tags,
      updatedAt: new Date().toISOString(),
    };
    this.tasks.set(id, updatedTask);
    return this.get(id);
  }

  delete(id: string): boolean {
    return this.tasks.delete(id);
  }
}
