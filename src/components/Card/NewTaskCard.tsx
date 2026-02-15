import NewTaskInput from '../Input/NewTaskInput';
import { Card, CardContent } from '../ui/card';

function NewTaskCard() {
  return (
    <Card>
      <CardContent>
        <NewTaskInput />
      </CardContent>
    </Card>
  );
}

export default NewTaskCard;
