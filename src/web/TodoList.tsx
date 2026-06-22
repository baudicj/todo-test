import React from "react";

interface Todo {
  id: string;
  title: string;
  status: string;
}

export function TodoListView({ todos }: { todos: Todo[] }) {
  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          {t.title} — {t.status}
        </li>
      ))}
    </ul>
  );
}
