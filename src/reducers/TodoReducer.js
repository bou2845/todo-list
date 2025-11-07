import { act } from "react";

export const TODO_ACTIONS = {
  ADD: "ADD",
  UPDATE: "UPDATE",
  DELETE: "DELETE", // Suppression définitive
  ARCHIVE: "ARCHIVE", // Mettre en archive (basculer isArchived)
  TOGGLE: "TOGGLE",
  START_EDIT: "START_EDIT",
  CANCEL_EDIT: "CANCEL_EDIT",
  SET_TODOS: "SET_TODOS",
  SET_FILTER: "SET_FILTER",
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR"
};

export const initialState = {
  todos: [],
  filter: "all", // all, active, completed
  loading: false,
  error: null,
};

export const todoReducer = (state, action) => {
  switch (action.type) {
    case TODO_ACTIONS.SET_TODOS:
      return {
        ...state,
        // S'assurer que les todos chargés ont une propriété isArchived
        todos: action.payload.map(todo => ({ ...todo, isArchived: false })),
      };

    case TODO_ACTIONS.ADD:
      return {
        ...state,
        // Ajouter un nouveau todo avec isArchived: false par défaut
        todos: [...state.todos, { ...action.payload, isArchived: false }],
      };

    case TODO_ACTIONS.TOGGLE:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };
      
    case TODO_ACTIONS.START_EDIT:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, isEditing: true }
            : { ...todo, isEditing: false }
        ),
      };

    case TODO_ACTIONS.CANCEL_EDIT:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, isEditing: false }
            : todo
        ),
      };

    case TODO_ACTIONS.UPDATE:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, text: action.payload.text, isEditing: false }
            : todo
        ),
      };

    case TODO_ACTIONS.DELETE: // Suppression définitive
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    
    case TODO_ACTIONS.ARCHIVE: // Bascule l'état d'archivage
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, isArchived: !todo.isArchived } // Bascule la propriété
            : todo
        ),
      };

    case TODO_ACTIONS.SET_FILTER:
      return {
        ...state,
        archiveFilter: action.payload,
      };

    case TODO_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    
    case TODO_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
      }
    
    default:
      return state;
  }
};