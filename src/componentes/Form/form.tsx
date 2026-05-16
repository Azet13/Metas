import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './form.scss';

type FormTaskAndGoalProps = {
  onAdd: () => void;
};

function FormTaskAndGoal({ onAdd }: FormTaskAndGoalProps) {

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if (onAdd) {
          onAdd();
        }
    }

  return (
    <div className='space form-margin'>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Descripción</Form.Label>
          <Form.Control as="textarea" rows={3} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Fecha Expiración</Form.Label>
          <Form.Control type="date" />
        </Form.Group>
        <Button variant="primary" type="submit">
          Agregar
        </Button>
      </Form>
    </div>
  );
}

export default FormTaskAndGoal;