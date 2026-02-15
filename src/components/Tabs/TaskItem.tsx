import { Card, CardContent } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Button } from '../ui/button';
import { Calendar, Check, Pencil, Trash2, X } from 'lucide-react';
import { Badge } from '../ui/badge';
import type { TaskId } from '@/types/todo';
import { useTodoContext } from '@/store/todo-context';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { format, isBefore, startOfDay } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';

type TaskItemProps = {
  id: TaskId;
  text: string;
  tagging: string;
  date: number;
  completed: boolean;
  editing: boolean;
};

const inputSchema = z.object({
  text: z.string().min(3, 'Too short!'),
});

type InputForm = z.infer<typeof inputSchema>;

function TaskItem({
  id,
  text,
  tagging,
  date,
  completed,
  editing,
}: TaskItemProps) {
  const { dispatch } = useTodoContext();

  const form = useForm<InputForm>({
    resolver: zodResolver(inputSchema),
    defaultValues: {
      text: text,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = form;

  const formattedDate = format(new Date(date), 'dd MMMM yyyy', {
    locale: idLocale,
  });
  const isOverDue = (timestamp: number) => {
    const deadline = startOfDay(new Date(timestamp));
    const today = startOfDay(new Date());
    return isBefore(deadline, today);
  };

  const onSave = handleSubmit((values) => {
    dispatch({
      type: 'UPDATE_TODO',
      payload: {
        id,
        text: values.text,
      },
    });
    reset(values);
  });

  const onCancel = () => {
    dispatch({ type: 'TOGGLE_EDITING', payload: id });
  };

  return (
    <Card className='group'>
      <CardContent>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-5'>
            {/* TASK COMPLETED TOGGLE */}
            <Checkbox
              checked={completed}
              onCheckedChange={() =>
                dispatch({ type: 'TOGGLE_COMPLETED', payload: id })
              }
            />
            {/* TASK INFO */}
            {editing ? (
              <form onSubmit={onSave}>
                <Input {...register('text')} />
                <p className='text-sm mt-1 text-tag-high'>
                  {errors.text?.message}
                </p>
              </form>
            ) : (
              <div className='flex flex-col gap-2'>
                <span
                  className={cn(
                    'text-xl',
                    completed && 'line-through text-muted-foreground'
                  )}
                >
                  {text}
                </span>
                <div className='flex gap-1'>
                  <Badge
                    variant={'outline'}
                    className={cn(
                      'rounded-md',
                      tagging === 'low' &&
                        'bg-tag-low/25 border-tag-low text-tag-low-foreground',
                      tagging === 'medium' &&
                        'bg-tag-medium/25 border-tag-medium text-tag-medium-foreground',
                      tagging === 'high' &&
                        'bg-tag-high/25 border-tag-high text-tag-high-foreground'
                    )}
                  >
                    {tagging}
                  </Badge>
                  <Badge
                    variant={'outline'}
                    className={cn(
                      'rounded-md',
                      isOverDue(date) &&
                        'bg-tag-high/25 border-tag-high text-tag-high-foreground'
                    )}
                  >
                    <Calendar />
                    {formattedDate}
                  </Badge>
                </div>
              </div>
            )}
          </div>
          {/* TASK ACTION */}
          {editing ? (
            <div>
              {/* SUBMIT EDITING TASK FORM */}
              <Button
                type='submit'
                variant={'ghost'}
                size={'sm'}
                className='text-transparent hover:text-blue-500 group-hover:text-blue-500'
                onClick={onSave}
              >
                <Check />
              </Button>
              {/* CANCEL EDITING TASK FORM */}
              <Button
                type='button'
                variant={'ghost'}
                size={'sm'}
                className='text-transparent hover:text-pink-600 group-hover:text-pink-600'
                onClick={onCancel}
              >
                <X />
              </Button>
            </div>
          ) : (
            <div>
              {/* TOGGLE EDITING TASK */}
              <Button
                variant={'ghost'}
                size={'sm'}
                className='text-transparent hover:text-blue-500 group-hover:text-blue-500'
                onClick={() =>
                  dispatch({ type: 'TOGGLE_EDITING', payload: id })
                }
              >
                <Pencil />
              </Button>
              {/* DELETE TASK */}
              <Button
                variant={'ghost'}
                size={'sm'}
                className='text-transparent hover:text-pink-600 group-hover:text-pink-600'
                onClick={() => dispatch({ type: 'DELETE_TODO', payload: id })}
              >
                <Trash2 />
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default TaskItem;
