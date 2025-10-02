import { useTodoContext } from "../../contexts/TodoContext";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";

function TodoList() {
  const { selectors } = useTodoContext();
  const todos = selectors.getTodos();

  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const remaining = total - completed;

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

      <div className="todo-stat">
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

      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}

      <TodoForm />

      <button className="btnRoundLARGE btnAdd" onClick={showAddForm}>+</button>
    </div>
  );
}

export default TodoList;