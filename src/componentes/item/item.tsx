import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './item.scss';
import { useGoalStore } from '../../store/goalStore';
import { useTaskStore } from '../../store/taskStore';
import { useMenuStore } from '../../store/menuStore'; 
import type { goal } from '../../store/goalStore';
import type { task } from '../../store/taskStore';



function Item(props: { item: goal | task }) {
  const { item } = props;
  const{removeTask} = useTaskStore();
const{removeGoal} = useGoalStore();
  const isActiveInMenu = useMenuStore((state) => state.menu.active);
  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isActiveInMenu === "tasks") {
      removeTask(item as task);
    } else {
      removeGoal(item as goal);
    }
  };

  return (
    <Card >
      <Card.Body>
        <Card.Title>{item.tittle} </Card.Title>
        <Card.Text className='fw-bold'>
          Descripción
        </Card.Text>
        <Card.Text>
          {item.description}      
        </Card.Text>
        <Card.Text className='fw-bold'>
          Fecha Vencimiento
        </Card.Text>
        <Card.Text>
          {item.dueDate}
        </Card.Text>
        <Button onClick={(e) => handleRemove(e)}>Eliminar</Button>
      </Card.Body>
    </Card>
  );
}

export default Item;