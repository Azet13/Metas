import {task} from "../taskStore";

const BASE_URL = "http://localhost:3000/tasks";

export async function getTasks(){
    const response = await fetch(`${BASE_URL}/getTasks`, {
        headers: { 'Authorization': '123456' }
});      
if (!response.ok) throw new Error('Error al obtener las tareas              ');
return response.json();
} 

export async function createTask(task: task) {
    const response = await fetch(`${BASE_URL}/addTask`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json', 
            'Authorization': '123456' },
        body: JSON.stringify(task)
    });
    if (!response.ok) throw new Error('Error al crear la tarea');
    return response.json();
}

export async function removeTask(id: string) {
    const response = await fetch(`${BASE_URL}/removeTask/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': '123456' }
    });
    if (!response.ok) throw new Error('Error al eliminar la tarea   ');
    return response.json();
}   