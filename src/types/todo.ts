import type { Dispatch } from 'react';

export type TaskId = string;
type Tagging = 'low' | 'medium' | 'high';
export type Task = {
  id: TaskId;
  text: string;
  tagging: Tagging;
  date: number;
  completed: boolean;
  editing: boolean;
};

export type Todos = {
  todos: Task[];
  searchQuery: string;
};

export type TodoActions =
  | {
      type: 'ADD_TODO';
      payload: Omit<Task, 'id' | 'completed' | 'editing'>;
    }
  | { type: 'UPDATE_TODO'; payload: { id: TaskId; text: string } }
  | { type: 'TOGGLE_EDITING'; payload: TaskId }
  | { type: 'TOGGLE_COMPLETED'; payload: TaskId }
  | { type: 'DELETE_TODO'; payload: TaskId }
  | { type: 'SET_SEARCH'; payload: string };

export type TodoContextValue = {
  state: Todos;
  dispatch: Dispatch<TodoActions>;
};
