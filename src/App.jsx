import { use, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.scss'
import Item from './componentes/item/item'
import  FormTaskAndGoal from './componentes/Form/form'
import Menu from './componentes/Menu/Menu'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AddingButtonMobile from './componentes/AddingButtonMobile/AddingButtonMobile'
import Modal from 'react-bootstrap/Modal';
import { useGoalStore, initializeGoals } from './store/goalStore';
import { useTaskStore, initializeTasks } from './store/taskStore';
import { useMenuStore } from './store/menuStore';

function App() {
  const [count, setCount] = useState(0)
  const [showModal, setShowModal] = useState(false);
  const handleCloseModal = () => setShowModal(false);
  const handleOpenModal = () => setShowModal(true); 

  const  tasks = useTaskStore((state) => state.tasks);
  const  goals = useGoalStore((state) => state.goals);
  const  isActiveInMenu = useMenuStore((state) => state.menu.active);

  console.log("Tareas en App.jsx:", tasks);
  console.log("Metas en App.jsx:", goals);
  useEffect(() => {
    console.log("useEffect en App.jsx");
    initializeTasks();
    initializeGoals();
  }, []);

  return (
    <div className="App">
      <Menu />
      <Container>
        <Row>
          <Col className='d-none d-md-block'>
            <FormTaskAndGoal /> 
          </Col>
          <Col>
           <div className='d-md-none overlapping-div' onClick={handleOpenModal}>
            <AddingButtonMobile />
            </div>              
            <Row>
              <div className='scrollrolling'>
                {isActiveInMenu === 'tasks' ?
                   tasks.map((task) => (
                    <Item key={task._id} item={task} />
                  )) :
                   goals.map((goal) => (
                    <Item key={goal._id} item={goal} />
                  )) 
                }
              </div>              
            </Row>
          </Col>
        </Row>
      </Container>

      <Modal show={showModal} onHide={handleCloseModal} centered>    
        <Modal.Header closeButton>  
          <Modal.Title>Agregar Tarea</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FormTaskAndGoal onAdd= {handleCloseModal}/>
        </Modal.Body>
        
      </Modal>

    </div>
  )
}

export default App
