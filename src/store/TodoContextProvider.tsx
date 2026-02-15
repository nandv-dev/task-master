import { useReducer, type ReactNode } from 'react';
import { initialValue, TodoContext, todoReducer } from './todo-context';

function TodoContextProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialValue);
  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}

export default TodoContextProvider;
