import "./App.css";
import AddTodo from "./components/addTodo";

import TodoList from "./components/todoList";
function App() {
  return (
    <div>
      <h1>Simple todo project</h1>
      <AddTodo />
      <TodoList />
    </div>
  );
}

export default App;
