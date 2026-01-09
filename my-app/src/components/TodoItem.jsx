import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useContext(TodoContext);

  return (
    <li className="todo-item">
      <span 
        style={{ textDecoration: todo.done ? "line-through" : "none" }}
      >
        {todo.task}
      </span>
      <div className="todo-actions">
        <button onClick={() => toggleTodo(todo.id)}>✔</button>
        <button onClick={() => removeTodo(todo.id)}>❌</button>
      </div>
    </li>
  );
}
