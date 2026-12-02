import { Hono } from "hono";
import { notesRoutes } from "./routes/notes";

export const app = new Hono();

app.get("/", (c) => c.json({ status: "ok" }));
app.route("/notes", notesRoutes);