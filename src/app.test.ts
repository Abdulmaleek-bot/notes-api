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

describe("GET /notes/:id", () => {
  it("returns the note when it exists", async () => {
    // Create a note to look up
    const [note] = await db
      .insert(notes)
      .values({ title: "Find me", body: "Test body" })
      .returning();

    const res = await app.request(`/notes/${note.id}`);

    expect(res.status).toBe(200);

    const found = await res.json();
    expect(found.title).toBe("Find me");

    // Clean up the note this test created
    await db.delete(notes).where(eq(notes.id, note.id));
  });

  it("returns 404 when the note does not exist", async () => {
    const res = await app.request("/notes/999999");

    expect(res.status).toBe(404);
  });
});

describe("GET /notes", () => {
  it("returns a list of notes", async () => {
    // Create a note so the list has something in it
    const [note] = await db
      .insert(notes)
      .values({ title: "Listed note", body: "Test body" })
      .returning();

    const res = await app.request("/notes");

    expect(res.status).toBe(200);

    const list = await res.json();
    expect(Array.isArray(list)).toBe(true);
    expect(list.some((n: { id: number }) => n.id === note.id)).toBe(true);

    // Clean up the note this test created
    await db.delete(notes).where(eq(notes.id, note.id));
  });
});

describe("DELETE /notes/:id", () => {
  it("deletes an existing note and returns 200", async () => {
    // Create a note to delete
    const [note] = await db
      .insert(notes)
      .values({ title: "Delete me", body: "Test body" })
      .returning();

    const res = await app.request(`/notes/${note.id}`, { method: "DELETE" });

    expect(res.status).toBe(200);

    // Confirm the note is gone
    const check = await app.request(`/notes/${note.id}`);
    expect(check.status).toBe(404);
  });

  it("returns 404 when the note does not exist", async () => {
    const res = await app.request("/notes/999999", { method: "DELETE" });

    expect(res.status).toBe(404);
  });
});

describe("PUT /notes/:id", () => {
  it("updates an existing note and returns 200", async () => {
    // Create a note to edit
    const [note] = await db
      .insert(notes)
      .values({ title: "Before", body: "Old body" })
      .returning();

    const res = await app.request(`/notes/${note.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "After", body: "New body" }),
    });

    expect(res.status).toBe(200);

    const updated = await res.json();
    expect(updated.title).toBe("After");

    // Clean up the note this test created
    await db.delete(notes).where(eq(notes.id, note.id));
  });

  it("returns 404 when the note does not exist", async () => {
    const res = await app.request("/notes/999999", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "After", body: "New body" }),
    });

    expect(res.status).toBe(404);
  });
});