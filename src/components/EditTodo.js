import { useState } from "react";

export default function EditTodo({ todo, onSave }) {
  const [editText, setEditText] = useState(todo.name);

  return (
    <>
      <input
        value={editText}
        onChange={e => setEditText(e.target.value)}
      />
      <button
        onClick={() => onSave(todo.id, editText)}
        disabled={!editText.trim()}
      >
        Save
      </button>
    </>
  );
}
