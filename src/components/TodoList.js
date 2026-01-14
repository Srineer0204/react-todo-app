import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  onToggle,
  onEdit,
  onDelete,
  onSave
}) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          onSave={onSave}
        />
      ))}
    </ul>
  );
}