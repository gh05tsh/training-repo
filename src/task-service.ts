import type {
  CreateTaskInput,
  Task,
  TaskListOptions,
  TaskPriority,
  TaskStatus,
  UpdateTaskInput,
} from "./task";
import type { TaskRepository } from "./task-repository";

const priorityRank: Record<TaskPriority, number> = { low: 1, medium: 2, high: 3 };

export class TaskService {
  constructor(private readonly repository: TaskRepository) {}

  list(options: TaskListOptions) {
    const search = options.q?.toLocaleLowerCase();
    const tag = options.tag?.toLocaleLowerCase();
    const matchingTasks = this.repository
      .list()
      .filter((task) => !options.status || task.status === options.status)
      .filter((task) => !options.priority || task.priority === options.priority)
      .filter(
        (task) =>
          !search ||
          task.title.toLocaleLowerCase().includes(search) ||
          task.description.toLocaleLowerCase().includes(search),
      )
      .filter((task) => !tag || task.tags.some((item) => item.toLocaleLowerCase() === tag))
      .sort((left, right) => this.compare(left, right, options));

    const offset = (options.page - 1) * options.pageSize;
    return {
      items: matchingTasks.slice(offset, offset + options.pageSize),
      total: matchingTasks.length,
      page: options.page,
      pageSize: options.pageSize,
      totalPages: Math.ceil(matchingTasks.length / options.pageSize),
    };
  }

  get(id: string) {
    return this.repository.get(id);
  }

  create(input: CreateTaskInput) {
    return this.repository.create(input);
  }

  update(id: string, updates: UpdateTaskInput) {
    return this.repository.update(id, updates);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }

  getSummary() {
    const tasks = this.repository.list();
    const byStatus: Record<TaskStatus, number> = { todo: 0, in_progress: 0, done: 0 };
    const byPriority: Record<TaskPriority, number> = { low: 0, medium: 0, high: 0 };
    const today = new Date().toISOString().slice(0, 10);
    let overdue = 0;

    for (const task of tasks) {
      byStatus[task.status] += 1;
      byPriority[task.priority] += 1;
      if (task.status !== "done" && task.dueDate !== null && task.dueDate < today) {
        overdue += 1;
      }
    }

    return { total: tasks.length, byStatus, byPriority, overdue };
  }

  private compare(left: Task, right: Task, options: TaskListOptions) {
    let comparison: number;
    switch (options.sortBy) {
      case "priority":
        comparison = priorityRank[left.priority] - priorityRank[right.priority];
        break;
      case "dueDate":
        comparison = (left.dueDate ?? "").localeCompare(right.dueDate ?? "");
        break;
      case "title":
        comparison = left.title.localeCompare(right.title);
        break;
      default:
        comparison = left.createdAt.localeCompare(right.createdAt);
    }

    return options.sortOrder === "asc" ? comparison : -comparison;
  }
}
