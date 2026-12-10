import { Hono } from "hono";
import { readFileSync } from "node:fs";
import { notesRoutes } from "./routes/notes";

export const app = new Hono();

app.get("/", (c) => c.html(readFileSync("public/index.html", "utf8")));
app.get("/health", (c) => c.json({ status: "ok" }));
app.route("/notes", notesRoutes);