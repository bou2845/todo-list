import React, { createContext, useContext, useEffect, useReducer } from "react";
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
  }, []); 
  

  
  // Action creators avec mise à jour optimiste
  const actions = {
    addTodo: async (text) => {
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });

      const previousTodos = state.todos;
      try {
        const newTodo = await apiAddTodo(text, previousTodos);
        dispatch({ type: TODO_ACTIONS.ADD, payload: newTodo });
        console.log("Todo ajouté:", newTodo);
      } catch (err) {
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },

    toggleTodo: (id) => {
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
        dispatch({
          type: TODO_ACTIONS.UPDATE,
          payload: { id, text },
        });
    
        await apiUpdateTodo(id, { todo: text });
    
      } catch (err) {
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: previousTodos });
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },
    

    deleteTodo: (id) => {
      dispatch({
        type : TODO_ACTIONS.DELETE,
        payload: id,
      });
    },

    setFilter: (filter) => {
      dispatch({
        type : TODO_ACTIONS.SET_FILTER,
        payload : filter,
      });
    },


    // TODO: Ajoutez les autres méthodes pour les actions définies dans le reducer
  };

  // Sélecteurs (computed values)
  const selectors = {
    getTodos: () => {
      switch (state.filter) {
        case "active":
          return state.todos.filter((todo) => !todo.completed);
        case "completed":
          return state.todos.filter((todo) => todo.completed);
        default:
          return state.todos;
      }
    },

    getStats: () => {
      const total = state.todos.length;
      const completed = state.todos.filter((todo) => todo.completed).length;
      const remaining = total - completed;
      return { total, completed, remaining };
    },
  };

  const value = {
    state: {
      ...state,
      loading: apiLoading,
      error: apiError,
    },
    actions,
    selectors,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};
