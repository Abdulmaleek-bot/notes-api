import { Hono } from "hono";
import { vValidator } from "@hono/valibot-validator";
import * as v from "valibot";
import { desc } from "drizzle-orm";
import { db } from "../db";
import { notes } from "../db/schema";

const createNoteSchema = v.object({
  title: v.pipe(v.string(), v.trim(), v.minLength(1, "Title is required")),
  body: v.optional(v.string(), ""),
});

export const notesRoutes = new Hono()
  .get("/", async (c) => {
    const rows = await db.select().from(notes).orderBy(desc(notes.id));
    return c.json(rows);
  })
  .post("/", vValidator("json", createNoteSchema), async (c) => {
    const input = c.req.valid("json");
    const [created] = await db.insert(notes).values(input).returning();
    return c.json(created, 201);
  });