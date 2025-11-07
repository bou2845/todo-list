import { useTodoContext } from "../../contexts/TodoContext";
import { Trans } from "@lingui/macro";
import ArchivedTodoItem from "./ArchivedTodoItem"; // Importer le nouveau composant item

// Ce composant est une copie simplifiée de TodoList.jsx
function ArchivedTaskList() {
  const { state, selectors } = useTodoContext();
  
  // Utiliser les nouveaux sélecteurs pour les archives
  const todos = selectors.getArchivedTodos();
  const { total, completed, remaining } = selectors.getArchivedStats();

  return (
    <div className="todo-container">
      <h2><Trans>Tâches Archivées</Trans></h2>

      <div className="stat-container">
        <p>
          <strong>{completed} / {total}</strong> <Trans>tâches terminées</Trans>
          {total > 0 && (
            <> <strong> • {remaining}</strong> <Trans>restantes</Trans> </>)}
        </p>
        {state.error !== null ? (
          <span className="form-status error"><strong><Trans>Erreur</Trans></strong></span>
        ) : state.loading ? (
          <span className="form-status"><strong><Trans>Chargement...</Trans></strong></span>
        ) : (
          <div className="todo-progress-bar">
            <div
              className="todo-progress-fill"
              style={{ width: total === 0 ? "0%" : `${(completed / total) * 100}%` }}
            ></div>
          </div>
        )}
      </div>
      
      {/* Pas de filtre "Actives/Terminées" ni de formulaire d'ajout ici pour rester simple */}

      {total === 0 ? (
        <div className="empty-state">
          <span><Trans>Aucune tâche archivée !</Trans></span>
        </div>
      ) : (
        todos.map((todo) => (
          // Utiliser le nouveau composant pour les items archivés
          <ArchivedTodoItem key={todo.id} todo={todo} />
        ))
      )}
    </div>
  );
}

export default ArchivedTaskList;