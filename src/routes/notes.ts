import { Hono } from "hono";
import { vValidator } from "@hono/valibot-validator";
import * as v from "valibot";
import { desc, eq } from "drizzle-orm";
import { db } from "../db";
import { notes } from "../db/schema";

const createNoteSchema = v.object({
  title: v.pipe(v.string(), v.trim(), v.minLength(1, "Title is required")),
  body: v.optional(v.string(), ""),  done: v.optional(v.boolean(), false),
});

export const notesRoutes = new Hono()
  .get("/", async (c) => {
    const rows = await db.select().from(notes).orderBy(desc(notes.id));
    return c.json(rows);
  })

  .get("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const [note] = await db.select().from(notes).where(eq(notes.id, id));

    if (!note) {
      return c.json({ error: "Note not found" }, 404);
    }

    return c.json(note);
  })

  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const [deleted] = await db
      .delete(notes)
      .where(eq(notes.id, id))
      .returning();

    if (!deleted) {
      return c.json({ error: "Note not found" }, 404);
    }

    return c.json({ message: "Note deleted", note: deleted });
  })

  .post("/", vValidator("json", createNoteSchema), async (c) => {
    const input = c.req.valid("json");
    const [created] = await db.insert(notes).values(input).returning();
    return c.json(created, 201);
  })

  .put("/:id", vValidator("json", createNoteSchema), async (c) => {
    const id = Number(c.req.param("id"));
    const input = c.req.valid("json");

    const [updated] = await db
      .update(notes)
      .set(input)
      .where(eq(notes.id, id))
      .returning();

    if (!updated) {
      return c.json({ error: "Note not found" }, 404);
    }

    return c.json(updated);
  });