import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="app-container">
      <div className="todo-card">
        <div className="header">
          <span className="dot"></span>
          <h2>Todo App</h2>
        </div>

        <AddTodo />
        <TodoList />
      </div>
    </div>
  );
}
