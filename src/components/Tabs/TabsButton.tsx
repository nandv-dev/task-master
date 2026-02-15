import { useTodoContext } from '@/store/todo-context';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import NoTasks from './NoTasks';
import { useState } from 'react';
import TaskItem from './TaskItem';

function TabsButton() {
  const { state } = useTodoContext();
  const { searchQuery } = state;
  const [currentTab, setCurrentTab] = useState('all');

  const filteredTask = state.todos.filter((task) => {
    const matchesSearch = task.text
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    let matchesTab = true;
    if (currentTab === 'active') matchesTab = !task.completed;
    if (currentTab === 'completed') matchesTab = task.completed;
    return matchesSearch && matchesTab;
  });

  const currentAllTask = state.todos.length;
  const currentCompletedTask = state.todos.filter(
    (task) => task.completed
  ).length;
  const currentActiveTask = currentAllTask - currentCompletedTask;

  return (
    <div className='mt-4'>
      <Tabs value={currentTab} onValueChange={setCurrentTab}>
        <TabsList asChild>
          <div className='w-full flex gap-2 px-1'>
            <TabsTrigger value='all' asChild>
              <Button variant={'outline'}>
                All
                <Badge variant={'outline'} className='rounded-md'>
                  {currentAllTask}
                </Badge>
              </Button>
            </TabsTrigger>
            <TabsTrigger value='active' asChild>
              <Button variant={'outline'}>
                Active
                <Badge variant={'outline'} className='rounded-md'>
                  {currentActiveTask}
                </Badge>
              </Button>
            </TabsTrigger>
            <TabsTrigger value='completed' asChild>
              <Button variant={'outline'}>
                Completed{' '}
                <Badge variant={'outline'} className='rounded-md'>
                  {currentCompletedTask}
                </Badge>
              </Button>
            </TabsTrigger>
          </div>
        </TabsList>
        {/* Tabs: all | active | completed */}
        <TabsContent value={currentTab}>
          {filteredTask.length > 0 ? (
            filteredTask.map((task) => <TaskItem key={task.id} {...task} />)
          ) : (
            <NoTasks />
          )}
        </TabsContent>
      </Tabs>
      {currentAllTask > 0 && (
        <footer>
          <Separator className='inline-block' />
          <div className='mt-4 flex justify-between'>
            <p className='text-muted-foreground text-sm'>{`${currentActiveTask} task(s) remaining`}</p>
            {currentCompletedTask > 0 && (
              <p className='text-muted-foreground font-semibold text-sm'>{`Clear completed (${currentCompletedTask})`}</p>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}

export default TabsButton;
