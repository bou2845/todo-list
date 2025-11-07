import './App.css'
import TodoList from './components/TodoList/TodoList.jsx'
// Importer le nouveau composant
import ArchivedTaskList from './components/TodoList/ArchivedTaskList.jsx'; 
import { Routes, Route, Navigate } from 'react-router-dom';
import { PATHS } from './paths';
import PageNotFound from './components/ErrorPages/PageNotFound.jsx';
import Header from './components/Header/Header.jsx';

function App() {

  return (
    <>
      <Header />

      <div id="view-container">
        <Routes>
          {/* Route pour les tâches non archivées */}
          <Route path="/tasks/open" element={<TodoList />} />

          {/* Route pour les tâches archivées */}
          <Route path="/tasks/archives" element={<ArchivedTaskList />} />

          {/* Redirection de /tasks vers /tasks/open */}
          <Route path={PATHS.TODOS.href} element={<Navigate to="/tasks/open" replace />} />

          {/* Redirection de la racine vers /tasks/open */}
          <Route path="/" element={<Navigate to="/tasks/open" replace />} />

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