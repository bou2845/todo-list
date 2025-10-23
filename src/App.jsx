import './App.css'
import TodoList from './components/TodoList/TodoList.jsx'
import { Routes, Route, Navigate } from 'react-router-dom';
import { PATHS } from './paths';
import PageNotFound from './components/ErrorPages/PageNotFound.jsx';


function App() {

  return (
    <>
      <header>
        <h1>Todoooo</h1>
      </header>

      <div id="view-container">
        <Routes>
          <Route path={PATHS.TODOS.href} element={<TodoList />} />

          <Route path="/" element={<Navigate to={PATHS.TODOS.href} replace />} />

          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </div>

      <p className="copyrigths">
        © 2025 Florestan Trillot | Jean Boudinski
      </p>
    </>
  )
}

export default App
