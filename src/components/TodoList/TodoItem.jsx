import { useTodoContext } from "../../contexts/TodoContext";

function TodoItem({ todo }) {
  const { actions } = useTodoContext();

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input type="checkbox"
        checked={todo.completed}
        onChange={() => actions.toggleTodo(todo.id)}
      />
      <span>{todo.text}</span>
    </div>
  )
}

export default TodoItem