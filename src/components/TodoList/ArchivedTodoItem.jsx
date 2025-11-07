import React from "react";
import { useTodoContext } from "../../contexts/TodoContext";

// Ce composant est une version simplifiée de TodoItem.jsx
function ArchivedTodoItem({ todo }) {
  const { actions } = useTodoContext();

  return (
    <div className="todo-row">
      {/* Tâche non éditable */}
      <div className={`todo-item ${todo.completed ? "completed" : ""} archived`}>
        <input
          type="checkbox"
          checked={todo.completed}
          disabled={true} // Désactivé dans les archives
        />
        <span>{todo.text}</span>
      </div>

      {/* Conteneur pour les boutons d'action */}
      <div className="todo-item-actions">
        {/* Bouton Désarchiver */}
        <button className="icon-button restore" onClick={() => actions.archiveTodo(todo.id)}>
          <i className="fas fa-box-open"></i> {/* Icône "Désarchiver" */}
        </button>

        {/* Bouton Supprimer (définitif) */}
        <button className="icon-button trash" onClick={() => actions.deleteTodo(todo.id)}>
          <i className="fas fa-trash-alt"></i>
        </button>
      </div>
    </div>
  );
}

export default ArchivedTodoItem;