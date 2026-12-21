import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/app";

describe("Tasks API", () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp();
  });

  async function createTask(input: Record<string, unknown> = { title: "Prepare workshop" }) {
    const response = await request(app).post("/api/tasks").send(input).expect(201);
    return response.body;
  }

  it("reports health and creates tasks with useful defaults", async () => {
    await request(app).get("/health").expect(200, { status: "ok" });

    const task = await createTask({ title: "  Prepare workshop  " });
    expect(task).toMatchObject({
      title: "Prepare workshop",
      description: "",
      status: "todo",
      priority: "medium",
      dueDate: null,
      tags: [],
    });
    expect(task.id).toEqual(expect.any(String));
    expect(task.createdAt).toEqual(expect.any(String));
    expect(task.updatedAt).toBe(task.createdAt);
  });

  it("validates task fields and returns field-level details", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: " ", priority: "urgent", dueDate: "2026-02-31" })
      .expect(400);

    expect(response.body.error).toBe("Invalid request");
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "title" }),
        expect.objectContaining({ field: "priority" }),
        expect.objectContaining({ field: "dueDate" }),
      ]),
    );
  });

  it("filters, sorts, and paginates tasks", async () => {
    const first = await createTask({
      title: "Write docs",
      priority: "high",
      tags: ["training"],
    });
    const second = await createTask({
      title: "Review tests",
      priority: "high",
      tags: ["training"],
    });
    await createTask({ title: "Buy coffee", priority: "low", tags: ["training"] });
    await request(app)
      .patch(`/api/tasks/${second.id}`)
      .send({ status: "in_progress" })
      .expect(200);

    const filtered = await request(app)
      .get("/api/tasks?priority=high&tag=TRAINING&status=in_progress&page=1&pageSize=1")
      .expect(200);

    expect(filtered.body).toMatchObject({
      total: 1,
      page: 1,
      pageSize: 1,
      totalPages: 1,
    });
    expect(filtered.body.items).toHaveLength(1);
    expect(filtered.body.items[0].id).toBe(second.id);
    expect(filtered.body.items[0].id).not.toBe(first.id);

    const page = await request(app)
      .get("/api/tasks?tag=training&page=2&pageSize=1&sortBy=title&sortOrder=asc")
      .expect(200);
    expect(page.body.total).toBe(3);
    expect(page.body.totalPages).toBe(3);
    expect(page.body.items[0].title).toBe("Review tests");
  });

  it("searches descriptions and sorts by priority", async () => {
    const low = await createTask({
      title: "Small task",
      description: "Prepare training notes",
      priority: "low",
    });
    const high = await createTask({
      title: "Important task",
      description: "Prepare the training room",
      priority: "high",
    });

    const response = await request(app)
      .get("/api/tasks?q=TRAINING&sortBy=priority&sortOrder=desc")
      .expect(200);

    expect(response.body.total).toBe(2);
    expect(response.body.items[0].id).toBe(high.id);
    expect(response.body.items[1].id).toBe(low.id);
  });

  it("updates tasks, allows clearing a due date, and rejects empty updates", async () => {
    const task = await createTask({ title: "Prepare release", dueDate: "2026-12-30" });

    const updated = await request(app)
      .patch(`/api/tasks/${task.id}`)
      .send({ status: "done", dueDate: null })
      .expect(200);

    expect(updated.body.status).toBe("done");
    expect(updated.body.dueDate).toBeNull();
    expect(new Date(updated.body.updatedAt).getTime()).toBeGreaterThanOrEqual(
      new Date(task.updatedAt).getTime(),
    );

    await request(app).patch(`/api/tasks/${task.id}`).send({}).expect(400);
  });

  it("returns status and overdue summaries", async () => {
    await createTask({ title: "Late", dueDate: "2000-01-01", priority: "high" });
    const completed = await createTask({
      title: "Done",
      dueDate: "2000-01-01",
      priority: "low",
    });
    await request(app)
      .patch(`/api/tasks/${completed.id}`)
      .send({ status: "done" })
      .expect(200);

    const response = await request(app).get("/api/tasks/summary").expect(200);
    expect(response.body).toEqual({
      total: 2,
      byStatus: { todo: 1, in_progress: 0, done: 1 },
      byPriority: { low: 1, medium: 0, high: 1 },
      overdue: 1,
    });
  });

  it("returns 404 for missing tasks and deletes existing tasks", async () => {
    await request(app).get("/api/tasks/missing").expect(404);
    await request(app).patch("/api/tasks/missing").send({ title: "Update" }).expect(404);
    await request(app).delete("/api/tasks/missing").expect(404);

    const task = await createTask();
    await request(app).delete(`/api/tasks/${task.id}`).expect(204);
    await request(app).get(`/api/tasks/${task.id}`).expect(404);
  });

  it("validates list query values", async () => {
    const response = await request(app).get("/api/tasks?page=0&pageSize=101").expect(400);
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "page" }),
        expect.objectContaining({ field: "pageSize" }),
      ]),
    );
  });

  it("returns a clear error for malformed JSON", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .set("Content-Type", "application/json")
      .send('{"title":')
      .expect(400);

    expect(response.body.error).toBe("Request body must be valid JSON");
  });
});
