import { useState} from "react";
import { useTodoContext } from "../../contexts/TodoContext";

function TodoItem({ todo }) {
  const { actions } = useTodoContext();
  const [editText, setEditText] = useState(todo.text);


  const handleEdit = () => {
    actions.startEdit(todo.id);
    setEditText(todo.text);
  };
  
  const handleChange = (e) => {
    setEditText(e.target.value);
  };

  const handleSave = () => {
    actions.saveTodo(todo.id, editText);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      actions.cancelEdit(todo.id);
      setEditText(todo.text);
    }
  }


  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => actions.toggleTodo(todo.id)}
      />

      {todo.isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={handleChange}
          onBlur={handleSave}     
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span onDoubleClick={handleEdit}>{todo.text}</span>
      )}

      <div className="action-buttons">
        {!todo.isEditing && (
          <button className="edit" onClick={handleEdit}>Edit</button>
        )}
        <button className="delete" onClick={() => actions.deleteTodo(todo.id)}>X</button>
      </div>
    </div>
  )
}

export default TodoItem