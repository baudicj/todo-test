import { describe, it, expect, vi } from "vitest";
import { addTodo, finishTodo } from "./todoService";

describe("todoService", () => {
  it("rejects a todo without a title", async () => {
    await expect(addTodo("list-1", "  ")).rejects.toThrow("must have a title");
  });

  it("marks a todo as done with a completion timestamp", async () => {
    const todo = await finishTodo("todo-1");
    expect(todo.status).toBe("DONE");
    expect(todo.completedAt).toBeDefined();
  });
});
