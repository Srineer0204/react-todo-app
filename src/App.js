import React from "react";
import "./App.css";
import { useState,useEffect } from "react";
import "./style.css";
import TodoList from "./components/TodoList";
import EditTodo from "./components/EditTodo";

export default function Todos(){

  const [todos,setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [name, setName] = useState('');
  const [filter,setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  },[todos]);

  function handleAdd(){
    if (name.trim() === '') return;
    setTodos([
        ...todos,
        {
          id: Date.now(),
          name:name,
          completed: false,
          isEditing: false
        }
      ]);
      setName('');
  }

  function handleEdit(id){
    setTodos(
      todos.map(todo => todo.id === id ? {...todo, isEditing: true} : todo)
    );
  }

  function handleSave(id, newName){
    if(newName.trim() === "") return;
    setTodos(
      todos.map(todo => todo.id === id ? {...todo, name: newName, isEditing: false} : todo)
    );
  }
  function handleToggle(id){
    setTodos(
      todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo)
    );
  }

  function handleDelete(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  const filteredTodos = todos.filter(todo => {
    if(filter === "completed") return todo.completed;
    if(filter === "pending") return !todo.completed;
    return true;
  });

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  return (
    <div className="box">
    <h1>Basic Todo's List</h1>
    <div className="input-row">
      <input 
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <button
      onClick={handleAdd} disabled = {!name.trim()}>Add</button>
    </div>
    <div className="fiilter-row">
      <button
      className={`filter-btn ${filter === "all" ? "active" : ""}`}
      onClick={() => setFilter("all")}>All</button>
      <button 
       className={`filter-btn ${filter === "completed" ? "active" : ""}`}
       onClick={() => setFilter("completed")}>Completed</button>
      <button 
      className={`filter-btn ${filter === "pending" ? "active" : ""}`}
      onClick={() => setFilter("pending")}>Pending</button>
    </div>
    <div className="count">
      <p><i>Total: {totalTodos}</i></p>
      <p><i>Completed: {completedTodos}</i></p>
      <p><i>Pending: {pendingTodos}</i></p>
    </div>
    {
    <TodoList
    todos={filteredTodos}
    onToggle={handleToggle}
    onEdit={handleEdit}
    onDelete={handleDelete}
    onSave={handleSave} />
    }
    </div>
  );
}

// function EditTodo({todo,onSave}){
//   const [editText, setEditText] = useState(todo.name);

//   return (
//     <>
//     <input 
//     value={editText}
//     onChange={(e) => setEditText(e.target.value)} />
//     <button onClick={() => onSave(todo.id, editText)} 
//             disabled={!editText.trim()}>Save</button>
//     </>
//   );
// }