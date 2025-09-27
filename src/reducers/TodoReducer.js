export const TODO_ACTIONS = {
  ADD: "ADD",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
  TOGGLE: "TOGGLE",
  START_EDIT: "START_EDIT",
  CANCEL_EDIT: "CANCEL_EDIT",
  SET_TODOS: "SET_TODOS",
  SET_FILTER: "SET_FILTER",

};

export const initialState = {
  todos: [
    { id: 1, text: "Apprendre React", isEditing: false, completed: true },
    { id: 2, text: "Faire la vaisselle", isEditing: false, completed: false },
    { id: 3, text: "Jouer à FIFA", isEditing: false, completed: false },
    { id: 4, text: "Appeler ma maman", isEditing: false, completed: false },
  ],
  filter: "all", // all, active, completed
};

export const todoReducer = (state, action) => {
  switch (action.type) {
    case TODO_ACTIONS.SET_TODOS:
      return {
        ...state,
        todos: action.payload,
      };

    case TODO_ACTIONS.ADD:
      return {
        ...state,
        todos: [...state.todos, action.payload],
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
      

    // TODO: Implémentez les autres actions
  }
};
