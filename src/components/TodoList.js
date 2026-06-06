import React, { useState } from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

export default function TodoList() {
const [todos, setTodos] = useState([
  { id: 1, text: "Set up React environment with Vite" },
  { id: 2, text: "Design UI layout using Vanilla CSS" },
  { id: 3, text: "Create reusable TodoItem components" },
  { id: 4, text: "Implement CRUD operations (Add/Delete/Edit)" },
  { id: 5, text: "Fetch live data using Fetch API/Axios" },
  { id: 6, text: "Optimize component state management" },
  { id: 7, text: "Ensure Responsive Design for Mobile" },
  { id: 8, text: "Deploy project to Vercel/Netlify" }
]);

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="todo-list">
      <h2>My Todo List</h2>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onDelete={deleteTodo} />
      ))}
    </div>
  );
}