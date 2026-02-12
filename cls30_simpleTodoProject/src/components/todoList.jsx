import { useState } from "react";
import Todo from "./todo";
import initialTodo from "../data/initialTodo";
export default function TodoList() {
  const [todos, setTodos] = useState(initialTodo);
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{<Todo todo={todo} />}</li>
      ))}
    </ul>
  );
}
