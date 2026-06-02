import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './form.scss';
import { useRef } from 'react';
import { useMenuStore } from '../../store/menuStore';
import { useTaskStore } from '../../store/taskStore';
import { useGoalStore } from '../../store/goalStore';

type FormTaskAndGoalProps = {
  onAdd?: () => void;
};

function FormTaskAndGoal({ onAdd }: FormTaskAndGoalProps) {
  const inputRefName = useRef<HTMLInputElement>(null);
  const inputRefDescription = useRef<HTMLTextAreaElement>(null);
  const inputRefDueDate = useRef<HTMLInputElement>(null);
  const isActiveInMenu = useMenuStore((state) => state.menu.active);
  const addTask = useTaskStore((state) => state.addTask);
  const addGoal = useGoalStore((state) => state.addGoal);

    const handleSubmit = (e: React.SubmitEvent) => {
      e.preventDefault();
      const name = inputRefName.current?.value || "";
      const description = inputRefDescription.current?.value || "";
      const dueDate = inputRefDueDate.current?.value || "";
      if (name && description && dueDate) {
        if (isActiveInMenu === "tasks") {
          addTask({ id: Date.now(), name, description, dueDate });  
        } else {
          addGoal({ id: Date.now(), name, description, dueDate });
        }

      if (onAdd) {
        onAdd();
      }
    }
  }

  return (
    <div className='space form-margin'>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" ref={inputRefName} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Descripción</Form.Label>
          <Form.Control as="textarea" rows={3} ref={inputRefDescription} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Fecha Expiración</Form.Label>
          <Form.Control type="date" ref={inputRefDueDate} />
        </Form.Group>
        <Button variant="info" type="submit">
          Agregar
        </Button>
      </Form>
    </div>
  );
}

export default FormTaskAndGoal;