import { create } from "zustand"
import { devtools } from "zustand/middleware"
import * as goalAPI from "./API/goalAPI"
export type goal   = {
  _id: string
  tittle: string
  description: string
  dueDate: string
}

type GoalState = {
  goals: goal[]
  setGoals: (goals: goal[]) => void
  fetchGoals: () => Promise<void>
  addGoal: (goal: goal) => Promise<void>
  removeGoal: (goal : goal) => Promise<void>
}

export const useGoalStore = create<GoalState>()(
  devtools((set) => ({
    goals: [],
    setGoals: (goals : goal[]) => set({ goals }, false, "setGoals"), 
    fetchGoals: async () => {   
      const goals = await goalAPI.getGoals();       
        set({ goals }, false, "fetchGoals");
  },
    addGoal: async (goal : goal) => {
      const newGoal = await goalAPI.addGoal(goal);
        set((state) => ({ goals: [...state.goals, newGoal] }), false, "addGoal");
      
    },
    removeGoal: async (goal : goal) => {
      await goalAPI.removeGoal(goal._id);
        set((state) => ({ goals: state.goals.filter((g : goal) => goal._id !== g._id) }), false, "removeGoal");
      
    },
  }),
  {name: "goal-store"}
)
)

export async function initializeGoals() {
    await useGoalStore.getState().fetchGoals();
}