import { useTodoContext } from "../../contexts/TodoContext";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";

function TodoList() {
  const { state, selectors, actions } = useTodoContext();
  const todos = selectors.getTodos();

  const { total, completed, remaining } = selectors.getStats();


  return (
    <div className="todo-container">
      <h2>My todo list</h2>

      <div className="stat-container">
        <p>
          <strong>{completed} / {total}</strong> tasks completed 
          {total > 0 && (
            <> <strong> • {remaining}</strong> remaining </>)}
        </p>
        {state.error !== null ? (
          <span className="form-status error"><strong>Error loading todos</strong></span>
        ) : state.loading ? (
          <span className="form-status"><strong>Loading...</strong></span>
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
          All <span className="filter-count">({total})</span>
        </button>

        <button
          className={`filter-button ${state.filter === "active" ? "active" : ""}`}
          onClick={() => actions.setFilter("active")} >
          Active <span className="filter-count">({remaining})</span>
        </button>

        <button
          className={`filter-button ${state.filter === "completed" ? "active" : ""}`}
          onClick={() => actions.setFilter("completed")} >
          Completed <span className="filter-count">({completed})</span>
        </button>
      </div>
      <TodoForm />
      {(
        (total === 0 && state.filter === "all") ||
        (remaining === 0 && state.filter === "active") ||
        (completed === 0 && state.filter === "completed")
      ) ? (
        <div className="empty-state">
          {state.filter === "all" && <span>No tasks !</span>}
          {state.filter === "active" && <span>All tasks are completed</span>}
          {state.filter === "completed" && <span>No completed tasks</span>}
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