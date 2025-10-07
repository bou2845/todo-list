import { useTodoContext } from "../../contexts/TodoContext";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";

function TodoList() {
  const { state, selectors, actions } = useTodoContext();
  const todos = selectors.getTodos();

  const { total, completed, remaining } = selectors.getStats();

  const showAddForm = () => {
    const form = document.getElementsByClassName('addForm')[0];
    const btnAddToDo = document.getElementsByClassName('btnAddToDo')[0];
    if (form.style.display === 'none' || !form.style.display) {
      form.style.display = 'flex';
      btnAddToDo.style.display = 'none';
    } else {
      form.style.display = 'none';
      btnAddToDo.style.display = 'block';
    }
  }

  return (
    <div className="todo-container">
      <h2>My todo list</h2>

      <div className="stat-container">
        <p>
          <strong>{completed} / {total}</strong> tasks completed 
          {total > 0 && (
            <> <strong> • {remaining}</strong> remaining </>)}
        </p>
        <div className="todo-progress-bar">
          <div 
            className="todo-progress-fill" 
            style={{ width: total === 0 ? "0%" : `${(completed / total) * 100}%` }}
          ></div>
        </div>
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

      {total === 0 ? (
      <div className="empty-state">
        <p>No tasks !</p>
      </div>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))
      )} 

      <TodoForm />

      <button className="btnRoundLARGE btnAdd" onClick={showAddForm}>+</button>
    </div>
  );
}

export default TodoList;