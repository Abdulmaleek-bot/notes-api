import { describe, it, expect } from "vitest";
import { app } from "./app";

describe("POST /notes", () => {
  it("rejects an empty title with status 400", async () => {
    const res = await app.request("/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "" }),
    });

    expect(res.status).toBe(400);
  });
});