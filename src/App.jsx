import './App.css'
import TodoForm from './components/TodoList/TodoForm.jsx'
import TodoItem from './components/TodoList/TodoItem'
import { useTodoContext } from './contexts/TodoContext'

function App() {
  const { state, selectors } = useTodoContext()
  const todos = selectors.getTodos()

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
    <>
      <header>
        <h1>Todoooo</h1>
      </header>

      <h3>JSON context :</h3>
      <span>
        {JSON.stringify(state)}
      </span>

      <div id="view-container">
        <div class="todo-container">
          <h2>My Todo List</h2>
          <div>
            
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}

            <TodoForm />

            <button className='btnRoundLARGE btnAdd' onClick={showAddForm}>+</button>


          </div>
        </div>
      </div>

      <p className="copyrigths">
        © 2025 Florestan Trillot | Jean Boudinski
      </p>
    </>
  )
}

export default App
