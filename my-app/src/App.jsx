import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css"; // importa o CSS

export default function App() {
  const [filter, setFilter] = useState("all");

  return (
    <div className="app-container">
      <h1>Lista de tarefas</h1>
      <TodoForm />
      <div>
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("done")}>Concluídas</button>
        <button onClick={() => setFilter("pending")}>Pendentes</button>
      </div>
      <TodoList filter={filter} />
    </div>
  );
}
