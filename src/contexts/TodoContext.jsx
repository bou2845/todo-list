import React, { createContext, useContext, useEffect, useReducer, useMemo } from "react";
import {
  TODO_ACTIONS,
  todoReducer,
  initialState as todoInitialState,
} from "../reducers/TodoReducer";
import { useTodoApi } from "../hooks/useTodoApi";


const TodoContext = createContext();

export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodoContext must be used within TodoProvider");
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, todoInitialState);

  const {
    todos: apiTodos,
    loading: apiLoading,
    error: apiError,
    apiFetchTodos,
    apiAddTodo,
    apiUpdateTodo,
    apiDeleteTodo,
  } = useTodoApi();


  useEffect(() => {
    const loadTodos = async () => {
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
  
      try {
        const todosFromApi = await apiFetchTodos();
        console.log("Todos récupérés depuis API :", todosFromApi);
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: todosFromApi });
      } catch (err) {
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
        console.error("Erreur API :", err);
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    };
  
    loadTodos();
  }, []); // apiFetchTodos n'est pas stable, ne pas l'inclure ici pour éviter boucle infinie
  

  
  // Action creators avec mise à jour optimiste
  const actions = useMemo(() => ({
    addTodo: async (text) => {
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });

      const previousTodos = state.todos;
      try {
        const newTodoApi = await apiAddTodo(text, previousTodos);
        const newTodo = { ...newTodoApi, text: text }; 
        dispatch({ type: TODO_ACTIONS.ADD, payload: newTodo });
        console.log("Todo ajouté:", newTodo);
      } catch (err) {
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos }); // Revert
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },

    toggleTodo: (id) => {
      // Idéalement, appeler aussi apiUpdateTodo ici
      dispatch({
        type : TODO_ACTIONS.TOGGLE,
        payload: id,
      });
    },
    
    startEdit: (id) => {
      dispatch({
        type : TODO_ACTIONS.START_EDIT,
        payload: id,
      });
    },

    cancelEdit: (id) => {
      dispatch({
        type : TODO_ACTIONS.CANCEL_EDIT,
        payload: id,
      });
    },

    saveTodo: async (id, text) => {
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
    
      const previousTodos = state.todos;
    
      try {
        // Mise à jour optimiste locale
        dispatch({
          type: TODO_ACTIONS.UPDATE,
          payload: { id, text },
        });
    
        // Appel API
        await apiUpdateTodo(id, { todo: text });
    
      } catch (err) {
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: previousTodos }); // Revert
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },
    

    deleteTodo: async (id) => { // Suppression définitive
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      const previousTodos = state.todos;
      
      // Optimiste
      dispatch({ type: TODO_ACTIONS.DELETE, payload: id });
      
      try {
        await apiDeleteTodo(id); // Appel API
      } catch (err) {
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: previousTodos }); // Revert
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },

    archiveTodo: (id) => { // Action pour archiver/désarchiver
      // Pas d'appel API pour l'instant, juste une action locale
      dispatch({
        type: TODO_ACTIONS.ARCHIVE,
        payload: id,
      });
    },

    setFilter: (filter) => { // Filtre de statut
      dispatch({
        type : TODO_ACTIONS.SET_FILTER,
        payload : filter,
      });
    },

  }), [dispatch, state.todos, apiTodos, apiAddTodo, apiUpdateTodo, apiDeleteTodo]);

  // Sélecteurs (computed values)
  const selectors = useMemo(() => {
    // Tâches non archivées (pour TodoList)
    const nonArchivedTodos = state.todos.filter(todo => !todo.isArchived);
    
    // Tâches archivées (pour ArchivedTaskList)
    const archivedTodos = state.todos.filter(todo => todo.isArchived);

    return {
      getTodos: () => {
        // Ce sélecteur ne retourne que les tâches NON ARCHIVÉES
        switch (state.filter) {
          case "active":
            return nonArchivedTodos.filter((todo) => !todo.completed);
          case "completed":
            return nonArchivedTodos.filter((todo) => todo.completed);
          default:
            return nonArchivedTodos;
        }
      },

      getStats: () => {
        // Ce sélecteur ne compte que les tâches NON ARCHIVÉES
        const total = nonArchivedTodos.length;
        const completed = nonArchivedTodos.filter((todo) => todo.completed).length;
        const remaining = total - completed;
        return { total, completed, remaining };
      },

      getArchivedTodos: () => {
        // Sélecteur pour les tâches ARCHIVÉES
        return archivedTodos;
      },

      getArchivedStats: () => {
        // Stats pour les tâches ARCHIVÉES
        const total = archivedTodos.length;
        const completed = archivedTodos.filter((todo) => todo.completed).length;
        const remaining = total - completed;
        return { total, completed, remaining };
      }
    };
  }, [state.todos, state.filter]);

  // On mémorise la valeur finale du contexte
  const value = useMemo(() => ({
    state: {
      ...state,
      loading: apiLoading, // Utilise le loading/error du hook API
      error: apiError,
    },
    actions,
    selectors,
  }), [state, apiLoading, apiError, actions, selectors]);


  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};