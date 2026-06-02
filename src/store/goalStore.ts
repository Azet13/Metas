import { create } from "zustand"
import { devtools } from "zustand/middleware"

export type goal   = {
  id: number
  name: string
  description: string
  dueDate: string
}

type GoalState = {
  goals: goal[]
  setGoals: (goals: goal[]) => void
  addGoal: (goal: goal) => void
  removeGoal: (id: number) => void
}

export const useGoalStore = create<GoalState>()(
  devtools((set) => ({
    goals: [],
    setGoals: (goals) => set({ goals }, false, "setGoals"),
    addGoal: (goal) =>
      set((state) => ({ goals: [...state.goals, goal] }), false, "addGoal"), 
    removeGoal: (id) =>
      set((state) => ({ goals: state.goals.filter((goal) => goal.id !== id) }), false, "removeGoal  "),
  }),

  {name: "goal-store"}
)
)           