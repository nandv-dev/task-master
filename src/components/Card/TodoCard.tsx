import SearchInput from '../Input/SearchInput';
import TabsButton from '../Tabs/TabsButton';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import NewTaskCard from './NewTaskCard';

function TodoCard() {
  return (
    <div className=' max-w-lg mx-auto mt-8'>
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className='text-xl'>My Task</h2>
            <SearchInput />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <NewTaskCard />
          <TabsButton />
        </CardContent>
      </Card>
    </div>
  );
}

export default TodoCard;
