import { useTodoContext } from "../../contexts/TodoContext";
import { Trans } from "@lingui/macro";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";

function TodoList() {
  const { state, selectors, actions } = useTodoContext();
  const todos = selectors.getTodos();

  const { total, completed, remaining } = selectors.getStats();


  return (
    <div className="todo-container">
      <h2><Trans>Ma liste de tâche</Trans></h2>

      <div className="stat-container">
        <p>
          <strong>{completed} / {total}</strong> <Trans>tâches terminées</Trans>
          {total > 0 && (
            <> <strong> • {remaining}</strong> <Trans>restantes</Trans> </>)}
        </p>
        {state.error !== null ? (
          <span className="form-status error"><strong><Trans>Erreur de chargement des tâches</Trans></strong></span>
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
      
      <div className="filter-container">
        <button
          className={`filter-button ${state.filter === "all" ? "active" : ""}`}
          onClick={() => actions.setFilter("all")} >
          <Trans>Toutes</Trans> <span className="filter-count">({total})</span>
        </button>

        <button
          className={`filter-button ${state.filter === "active" ? "active" : ""}`}
          onClick={() => actions.setFilter("active")} >
          <Trans>Actives</Trans> <span className="filter-count">({remaining})</span>
        </button>

        <button
          className={`filter-button ${state.filter === "completed" ? "active" : ""}`}
          onClick={() => actions.setFilter("completed")} >
          <Trans>Terminées</Trans> <span className="filter-count">({completed})</span>
        </button>
      </div>
      <TodoForm />
      {(
        (total === 0 && state.filter === "all") ||
        (remaining === 0 && state.filter === "active") ||
        (completed === 0 && state.filter === "completed")
      ) ? (
        <div className="empty-state">
          {state.filter === "all" && <span><Trans>Aucune tâche !</Trans></span>}
          {state.filter === "active" && <span><Trans>Aucune tâche active</Trans></span>}
          {state.filter === "completed" && <span><Trans>Aucune tâche terminée</Trans></span>}
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))
      )}


    </div>
  );
}

export default TodoList;