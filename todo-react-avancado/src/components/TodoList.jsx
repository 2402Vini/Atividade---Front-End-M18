import { useMemo } from "react";
import { useTodos } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, filter } = useTodos();

  const filteredTodos = useMemo(() => {
    console.log("Filtrando...");
    
    if (filter === "completed") {
      return todos.filter(t => t.completed);
    }
    if (filter === "pending") {
      return todos.filter(t => !t.completed);
    }
    return todos;
  }, [todos, filter]);

  return (
    <ul>
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}