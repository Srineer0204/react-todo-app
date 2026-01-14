import { useState } from "react";
import EditTodo from "./EditTodo";

export default function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
  onSave
}) {
  return (
    <li
    key={todo.id}
    >
      {todo.isEditing ? (
        <EditTodo todo={todo} onSave={onSave} />
      ) : (
        <>
          <span
            onClick={() => onToggle(todo.id)}
            style={{
              cursor: "pointer",
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed ? "gray" : "black"
            }}>
            {todo.name}
          </span>
          <button className="btn" onClick={() => onEdit(todo.id)}>
            Edit
          </button>
          <button className="btn" onClick={() => onDelete(todo.id)}>
            Delete
          </button>
        </>
      )}
    </li>
  );
}
