import {goal} from "../goalStore";

const BASE_URL = "http://localhost:3000/goals";

export async function getGoals(){
  console.log("entro a goals");
    const response = await fetch(`${BASE_URL}/getGoals`, {
        headers: { 'Authorization': '123456' }
});      
if (!response.ok) throw new Error('Error al obtener las metas');
return response.json();
} 

export async function addGoal(goal: goal) {
    const response = await fetch(`${BASE_URL}/addGoal`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json', 
            'Authorization': '123456' },
        body: JSON.stringify(goal)
    });
    if (!response.ok) throw new Error('Error al crear la meta');
    return response.json();
}

export async function removeGoal(id: string) {
    const response = await fetch(`${BASE_URL}/removeGoal/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': '123456' }
    });
    if (!response.ok) throw new Error('Error al eliminar la meta');
    return response.json();
}   