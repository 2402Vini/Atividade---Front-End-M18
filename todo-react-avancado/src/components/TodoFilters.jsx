import { useTodos } from "../context/TodoContext";

export default function TodoFilters() {
  const { filter, setFilter } = useTodos();

  return (
    <div>
      <button onClick={() => setFilter("all")}>Todas</button>
      <button onClick={() => setFilter("completed")}>Concluídas</button>
      <button onClick={() => setFilter("pending")}>Pendentes</button>
    </div>
  );
}