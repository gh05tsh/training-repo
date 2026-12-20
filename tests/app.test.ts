import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/app";

describe("Tasks API", () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp();
  });

  it("creates and lists a task", async () => {
    const created = await request(app)
      .post("/api/tasks")
      .send({ title: "  Prepare workshop  " })
      .expect(201);

    expect(created.body).toMatchObject({
      title: "Prepare workshop",
      completed: false,
    });
    expect(created.body.id).toEqual(expect.any(String));
    expect(created.body.createdAt).toEqual(expect.any(String));

    const listed = await request(app).get("/api/tasks").expect(200);
    expect(listed.body).toContainEqual(created.body);
  });

  it("rejects a blank title", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: "  " })
      .expect(400);

    expect(response.body.error).toBeTruthy();
  });

  it("updates and deletes a task", async () => {
    const created = await request(app)
      .post("/api/tasks")
      .send({ title: "Review pull request" })
      .expect(201);

    const updated = await request(app)
      .patch(`/api/tasks/${created.body.id}`)
      .send({ completed: true })
      .expect(200);

    expect(updated.body.completed).toBe(true);

    await request(app).delete(`/api/tasks/${created.body.id}`).expect(204);
    await request(app).get(`/api/tasks/${created.body.id}`).expect(404);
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
