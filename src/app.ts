import { randomUUID } from "node:crypto";
import express, { type ErrorRequestHandler } from "express";
import { z } from "zod";
import type { Task } from "./task";

const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(120),
});

const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1).max(120).optional(),
    completed: z.boolean().optional(),
  })
  .refine((updates) => Object.keys(updates).length > 0);

export function createApp() {
  const app = express();
  const tasks = new Map<string, Task>();

  app.use(express.json());

  app.get("/api/tasks", (_request, response) => {
    response.json([...tasks.values()]);
  });

  app.get("/api/tasks/:id", (request, response) => {
    const task = tasks.get(request.params.id);
    if (!task) {
      response.status(404).json({ error: "Task not found" });
      return;
    }

    response.json(task);
  });

  app.post("/api/tasks", (request, response) => {
    const result = createTaskSchema.safeParse(request.body);
    if (!result.success) {
      response.status(400).json({ error: "A title between 1 and 120 characters is required" });
      return;
    }

    const task: Task = {
      id: randomUUID(),
      title: result.data.title,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    tasks.set(task.id, task);
    response.status(201).json(task);
  });

  app.patch("/api/tasks/:id", (request, response) => {
    const task = tasks.get(request.params.id);
    if (!task) {
      response.status(404).json({ error: "Task not found" });
      return;
    }

    const result = updateTaskSchema.safeParse(request.body);
    if (!result.success) {
      response.status(400).json({ error: "Provide a title or completed value" });
      return;
    }

    const updatedTask = { ...task, ...result.data };
    tasks.set(updatedTask.id, updatedTask);
    response.json(updatedTask);
  });

  app.delete("/api/tasks/:id", (request, response) => {
    if (!tasks.delete(request.params.id)) {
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
