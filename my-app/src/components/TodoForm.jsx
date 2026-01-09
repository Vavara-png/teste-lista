import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoForm() {
  const [task, setTask] = useState("");
  const { addTodo } = useContext(TodoContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim()) {
      addTodo(task);
      setTask("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input 
        value={task} 
        onChange={(e) => setTask(e.target.value)} 
        placeholder="Nova tarefa..." 
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
