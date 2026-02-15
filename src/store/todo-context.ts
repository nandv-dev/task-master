import type { TodoActions, TodoContextValue, Todos } from '@/types/todo';
import { createContext, useContext } from 'react';

export const initialValue: Todos = {
  todos: [],
  searchQuery: '',
};

export const todoReducer = (state: Todos, action: TodoActions): Todos => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            ...action.payload,
            id: crypto.randomUUID(),
            completed: false,
            editing: false,
          },
        ],
      };
    case 'TOGGLE_COMPLETED':
      return {
        ...state,
        todos: state.todos.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        ),
      };
    case 'TOGGLE_EDITING':
      return {
        ...state,
        todos: state.todos.map((task) =>
          task.id === action.payload
            ? { ...task, editing: !task.editing }
            : task
        ),
      };
    case 'UPDATE_TODO':
      return {
        ...state,
        todos: state.todos.map((task) =>
          task.id === action.payload.id
            ? { ...task, editing: false, text: action.payload.text }
            : task
        ),
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter((task) => task.id !== action.payload),
      };
    case 'SET_SEARCH':
      return {
        ...state,
        searchQuery: action.payload,
      };
    default:
      return state;
  }
};

export const TodoContext = createContext<TodoContextValue | null>(null);

export const useTodoContext = () => {
  const todoCtx = useContext(TodoContext);
  if (!todoCtx) throw new Error('Error Provider');
  return todoCtx;
};
