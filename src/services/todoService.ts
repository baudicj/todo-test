import { prisma } from "./db";
import { sendEmail, emitTodoEvent } from "./notificationService";

// Creates a todo inside a list. Title is mandatory; an assignee is notified.
export async function addTodo(listId: string, title: string, assigneeId?: string) {
  if (!title.trim()) {
    throw new Error("A todo must have a title.");
  }
  const todo = await prisma.todo.create({
    data: { listId, title, assigneeId, status: "OPEN" },
  });
  emitTodoEvent("todo.created", todo.id);
  if (assigneeId) {
    const assignee = await prisma.user.findUnique({ where: { id: assigneeId } });
    if (assignee) {
      await sendEmail(assignee.email, "New task assigned", `You were assigned: ${title}`);
    }
  }
  return todo;
}

// Marks a todo done and stamps the completion time.
export async function finishTodo(id: string) {
  const todo = await prisma.todo.update({
    where: { id },
    data: { status: "DONE", completedAt: new Date() },
  });
  emitTodoEvent("todo.completed", todo.id);
  return todo;
}

export async function removeTodo(id: string) {
  await prisma.todo.delete({ where: { id } });
  emitTodoEvent("todo.deleted", id);
  return true;
}

export async function addTodoList(ownerId: string, title: string) {
  return prisma.todoList.create({ data: { ownerId, title } });
}

export async function listTodos(listId: string) {
  return prisma.todo.findMany({ where: { listId } });
}

export async function getTodo(id: string) {
  return prisma.todo.findUnique({ where: { id } });
}
