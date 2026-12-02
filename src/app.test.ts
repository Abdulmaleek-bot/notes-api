import { describe, it, expect } from "vitest";
import { eq } from "drizzle-orm";
import { app } from "./app";
import { db } from "./db";
import { notes } from "./db/schema";

describe("POST /notes", () => {
  it("creates a note with a valid title and returns 201", async () => {
    const res = await app.request("/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Test note", body: "Test body" }),
    });

    expect(res.status).toBe(201);

    const created = await res.json();
    expect(created.title).toBe("Test note");

    // Clean up the note this test created
    await db.delete(notes).where(eq(notes.id, created.id));
  });

  it("rejects an empty title with status 400", async () => {
    const res = await app.request("/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "" }),
    });

    expect(res.status).toBe(400);
  });
});