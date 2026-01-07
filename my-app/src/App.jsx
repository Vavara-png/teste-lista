import { useState } from "react";
import TodoForm from "@components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [filter, setFilter] = useState("all");

  return (
    <>
      <h1>Lista de Tarefas React</h1>
      <TodoForm />
      <div>
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("done")}>Concluídas</button>
        <button onClick={() => setFilter("pending")}>Pendentes</button>
      </div>
      <TodoList filter={filter} />
    </>
  );
};
