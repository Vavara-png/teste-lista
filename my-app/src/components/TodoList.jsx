import { useContext, useMemo } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList({ filter }) {
  const { todos } = useContext(TodoContext);

  const filteredTodos = useMemo(() => {
    if (filter === "done") return todos.filter(t => t.done);
    if (filter === "pending") return todos.filter(t => !t.done);
    return todos;
  }, [todos, filter]);

  return (
    <ul className="todo-list">
      {filteredTodos.map(todo => <TodoItem key={todo.id} todo={todo} />)}
    </ul>
  );
}
