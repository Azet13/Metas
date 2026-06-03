import { create } from "zustand"
import { devtools } from "zustand/middleware"
import * as taskAPI from "./API/taskAPI"

export type task   = {
  _id: string
  natittle: string
  description: string
  dueDate: string
}

type TaskState = {
  tasks: task[]
  setTasks: (tasks: task[]) => void
  fetchTasks: () => Promise<void>
  addTask: (task: task) => Promise<void>
  removeTask: (task : task) => Promise<void>
}

export const useTaskStore = create<TaskState>()(
  devtools((set) => ({
    tasks: [],
    setTasks: (tasks : task[]) => set({ tasks }, false, "setTasks"), 
    fetchTasks: async () => {   
      const tasks = await taskAPI.getTasks();       
        set({ tasks }, false, "fetchTasks");
  },
    addTask: async (task : task) => {
      const newTask = await taskAPI.createTask(task);
        set((state) => ({ tasks: [...state.tasks, newTask] }), false, "addTask");
      
    },
    removeTask: async (task : task) => {
      await taskAPI.removeTask(task._id);
        set((state) => ({ tasks: state.tasks.filter((t : task) => task._id !== t._id) }), false, "removeTask");
      
    },
  }),
  {name: "task-store"}
)
)   

export async function initializeTasks() {
    await useTaskStore.getState().fetchTasks();
}


/*import { create } from "zustand"
import { devtools } from "zustand/middleware"

export type task   = {
  _id: string
  name: string
  description: string
  dueDate: string
}

type TaskState = {
  tasks: task[]
  setTasks: (tasks: task[]) => void
  addTask: (task: task  ) => void
  removeTask: (id: string) => void
}

export const useTaskStore = create<TaskState>()(
  devtools((set) => ({
    tasks: [],
    setTasks: (tasks) => set({ tasks }, false, "setTasks"),
    addTask: (task) =>
      set((state) => ({ tasks: [...state.tasks, task] }), false, "addTask"), 
    removeTask: (id) =>
      set((state) => ({ tasks: state.tasks.filter((task) => task._id !== id) }), false, "removeTask"),
  }),

  {name: "task-store"}
)
)   */        