import express, { type ErrorRequestHandler } from "express";
import { z } from "zod";
import { InMemoryTaskRepository } from "./task-repository";
import { TaskService } from "./task-service";
import { taskPriorities, taskStatuses } from "./task";

const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(2000).default(""),
  priority: z.enum(taskPriorities).default("medium"),
  dueDate: z.iso.date().optional(),
  tags: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
});

const updateTaskSchema = createTaskSchema
  .omit({ description: true, priority: true, tags: true, dueDate: true })
  .extend({
    description: z.string().trim().max(2000).optional(),
    priority: z.enum(taskPriorities).optional(),
    status: z.enum(taskStatuses).optional(),
    dueDate: z.iso.date().nullable().optional(),
    tags: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
  })
  .partial()
  .refine((updates) => Object.keys(updates).length > 0);

const taskListQuerySchema = z.object({
  status: z.enum(taskStatuses).optional(),
  priority: z.enum(taskPriorities).optional(),
  q: z.string().trim().max(120).optional(),
  tag: z.string().trim().min(1).max(40).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  sortBy: z.enum(["createdAt", "dueDate", "priority", "title"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

function validationError(response: express.Response, issues: z.ZodIssue[]) {
  response.status(400).json({
    error: "Invalid request",
    details: issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    })),
  });
}

export function createApp(taskService = new TaskService(new InMemoryTaskRepository())) {
  const app = express();
  app.use(express.json());

  app.get("/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.get("/api/tasks/summary", (_request, response) => {
    response.json(taskService.getSummary());
  });

  app.get("/api/tasks", (request, response) => {
    const result = taskListQuerySchema.safeParse(request.query);
    if (!result.success) {
      validationError(response, result.error.issues);
      return;
    }

    response.json(taskService.list(result.data));
  });

  app.get("/api/tasks/:id", (request, response) => {
    const task = taskService.get(request.params.id);
    if (!task) {
      response.status(404).json({ error: "Task not found" });
      return;
    }

    response.json(task);
  });

  app.post("/api/tasks", (request, response) => {
    const result = createTaskSchema.safeParse(request.body);
    if (!result.success) {
      validationError(response, result.error.issues);
      return;
    }

    response.status(201).json(taskService.create(result.data));
  });

  app.patch("/api/tasks/:id", (request, response) => {
    const result = updateTaskSchema.safeParse(request.body);
    if (!result.success) {
      validationError(response, result.error.issues);
      return;
    }

    const task = taskService.update(request.params.id, result.data);
    if (!task) {
      response.status(404).json({ error: "Task not found" });
      return;
    }

    response.json(task);
  });

  app.delete("/api/tasks/:id", (request, response) => {
    if (!taskService.delete(request.params.id)) {
      response.status(404).json({ error: "Task not found" });
      return;
    }

    response.status(204).end();
  });

  const handleInvalidJson: ErrorRequestHandler = (error, _request, response, next) => {
    if (error instanceof SyntaxError && "body" in error) {
      response.status(400).json({ error: "Request body must be valid JSON" });
      return;
    }

    next(error);
  };
  app.use(handleInvalidJson);

  return app;
}
