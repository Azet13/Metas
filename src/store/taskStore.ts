import { create } from "zustand"
import { devtools } from "zustand/middleware"

export type task   = {
  id: number
  name: string
  description: string
  dueDate: string
}

type TaskState = {
  tasks: task[]
  setTasks: (tasks: task[]) => void
  addTask: (task: task  ) => void
  removeTask: (id: number) => void
}

export const useTaskStore = create<TaskState>()(
  devtools((set) => ({
    tasks: [],
    setTasks: (tasks) => set({ tasks }, false, "setTasks"),
    addTask: (task) =>
      set((state) => ({ tasks: [...state.tasks, task] }), false, "addTask"), 
    removeTask: (id) =>
      set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) }), false, "removeTask"),
  }),

  {name: "task-store"}
)
)           