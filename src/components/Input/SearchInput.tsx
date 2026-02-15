import { Search } from 'lucide-react';
import { Input } from '../ui/input';
import { useTodoContext } from '@/store/todo-context';

function SearchInput() {
  const { state, dispatch } = useTodoContext();
  return (
    <div className='my-4'>
      <div className='relative'>
        <Search className='size-4.5 absolute top-2.5 left-2.5 text-muted-foreground' />
        <Input
          placeholder='Search tasks...'
          className='py-4.5 pl-9'
          value={state.searchQuery}
          onChange={(e) =>
            dispatch({ type: 'SET_SEARCH', payload: e.target.value })
          }
        />
      </div>
    </div>
  );
}

export default SearchInput;
