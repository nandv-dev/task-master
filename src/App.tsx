import TodoCard from './components/Card/TodoCard';
import { ModeToggle } from './components/mode-toggle';
import { ThemeProvider } from './components/theme-provider';
import TodoContextProvider from './store/TodoContextProvider';

function App() {
  return (
    <ThemeProvider defaultTheme='dark' storageKey='todo-ui-thime'>
      <TodoContextProvider>
        <div className='min-h-screen pt-16 px-8'>
          <header className='flex items-center justify-center gap-3'>
            <h1 className='text-3xl font-bold text-center'>Todo List</h1>
            <ModeToggle />
          </header>
          <TodoCard />
        </div>
      </TodoContextProvider>
    </ThemeProvider>
  );
}

export default App;
