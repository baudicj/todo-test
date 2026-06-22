import { addTodo, finishTodo, removeTodo, addTodoList, listTodos, getTodo } from "../services/todoService";

export const TodoQuery = {
  todos: (_: unknown, args: { listId: string }) => listTodos(args.listId),
  todo: (_: unknown, args: { id: string }) => getTodo(args.id),
};

export const TodoMutation = {
  createTodoList: (_: unknown, args: { ownerId: string; title: string }) => addTodoList(args.ownerId, args.title),
  createTodo: (_: unknown, args: { listId: string; title: string; assigneeId?: string }) =>
    addTodo(args.listId, args.title, args.assigneeId),
  completeTodo: (_: unknown, args: { id: string }) => finishTodo(args.id),
  deleteTodo: (_: unknown, args: { id: string }) => removeTodo(args.id),
};
