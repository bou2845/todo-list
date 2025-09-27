import './App.css'
import TodoItem from './components/TodoList/TodoItem'
import { useTodoContext } from './contexts/TodoContext'

function App() {
  const { state, selectors } = useTodoContext()
  const todos = selectors.getTodos()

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
