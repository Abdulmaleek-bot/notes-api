import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { notesRoutes } from "./routes/notes";

const app = new Hono();

app.get("/", (c) => c.json({ status: "ok" }));
app.route("/notes", notesRoutes);

serve({ fetch: app.fetch, port: 3000 }, (info) => {
  console.log(`Running on http://localhost:${info.port}`);
});