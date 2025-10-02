import './App.css'
import TodoList from './components/TodoList/TodoList.jsx'
import { useTodoContext } from './contexts/TodoContext'

function App() {
  const { state, selectors } = useTodoContext()

  return (
    <>
      <header>
        <h1>Todoooo</h1>
      </header>

      <div id="view-container">
        <TodoList/>
      </div>

      <p className="copyrigths">
        © 2025 Florestan Trillot | Jean Boudinski
      </p>
    </>
  )
}

export default App
