import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '../ui/form';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { CalendarIcon, ChevronDown, Flag, Plus } from 'lucide-react';
import { useTodoContext } from '@/store/todo-context';
import { Select, SelectItem } from '../ui/select';
import {
  SelectContent,
  SelectTrigger,
  SelectValue,
} from '@radix-ui/react-select';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { id } from 'date-fns/locale';
import { useState } from 'react';

const TagEnum = z.enum(['low', 'medium', 'high']);

const taskFormSchema = z.object({
  text: z.string().min(3, 'Too Short!'),
  tagging: TagEnum,
  date: z.number({
    error: (iss) =>
      iss.input === undefined ? 'Select a date!' : 'Invalid input!',
  }),
});

type TaskForm = z.infer<typeof taskFormSchema>;

function NewTaskInput() {
  const { dispatch } = useTodoContext();
  const [open, setOpen] = useState(false);
  const form = useForm<TaskForm>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      text: '',
      tagging: 'medium',
      date: undefined,
    },
  });

  const { control, handleSubmit, reset } = form;

  const onSubmit = handleSubmit((values) => {
    dispatch({
      type: 'ADD_TODO',
      payload: values,
    });
    reset();
  });
  return (
    <>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <FormField
            control={control}
            name='text'
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder='What needs to be done?' {...field} />
                </FormControl>
                <FormMessage className='mt-1' />
              </FormItem>
            )}
          />
          <div className='flex gap-4 mt-2'>
            <FormField
              control={control}
              name='tagging'
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger asChild className='w-34'>
                        <Button
                          type='button'
                          variant={'outline'}
                          className='relative'
                          onPointerDown={() => {
                            if (document.activeElement instanceof HTMLElement) {
                              document.activeElement.blur();
                            }
                          }}
                          onKeyDown={() => {
                            if (document.activeElement instanceof HTMLElement) {
                              document.activeElement.blur();
                            }
                          }}
                        >
                          <Flag className='size-4 absolute top-2 left-2 text-muted-foreground' />
                          <SelectValue placeholder='Medium' />
                          <ChevronDown className='absolute top-2.5 right-2 size-4 text-muted-foreground' />
                        </Button>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent
                      className='w-34 bg-background text-foreground border shadow-md mt-10 rounded-md p-1'
                      onCloseAutoFocus={(e) => e.preventDefault()}
                    >
                      <SelectItem value='low'>Low</SelectItem>
                      <SelectItem value='medium'>Medium</SelectItem>
                      <SelectItem value='high'>High</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name='date'
              render={({ field }) => (
                <FormItem>
                  <Popover open={open} onOpenChange={setOpen}>
                    <FormControl>
                      <PopoverTrigger asChild>
                        <Button
                          type='button'
                          variant={'outline'}
                          className='w-65 justify-between'
                          onPointerDown={() => {
                            if (document.activeElement instanceof HTMLElement) {
                              document.activeElement.blur();
                            }
                          }}
                        >
                          {field.value
                            ? format(field.value, 'PPP', { locale: id })
                            : 'Select date'}
                          <CalendarIcon />
                        </Button>
                      </PopoverTrigger>
                    </FormControl>
                    <FormMessage />
                    <PopoverContent className='w-65 mt-1'>
                      <Calendar
                        mode='single'
                        selected={
                          field.value ? new Date(field.value) : undefined
                        }
                        captionLayout='dropdown'
                        onSelect={(date) => {
                          field.onChange(date ? date.getTime() : undefined);
                          setOpen(false);
                        }}
                        locale={id}
                      />
                    </PopoverContent>
                  </Popover>
                </FormItem>
              )}
            />
          </div>
          <Button className='mt-4'>
            <Plus />
            <span>Add Task</span>
          </Button>
        </form>
      </Form>
    </>
  );
}

export default NewTaskInput;
