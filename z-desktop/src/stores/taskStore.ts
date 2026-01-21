import { create } from 'zustand';
import type { Task } from '../types';

interface TaskState {
  tasks: Task[];
  activeTaskId: string | null;

  // Actions
  addTask: (title?: string) => void;
  removeTask: (id: string) => void;
  setActiveTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
}

// 生成唯一 ID
const generateId = () => `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [
    {
      id: 'task_default',
      title: '新会话',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ],
  activeTaskId: 'task_default',

  addTask: (title) => {
    const newTask: Task = {
      id: generateId(),
      title: title || `会话 ${get().tasks.length + 1}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state) => ({
      tasks: [...state.tasks, newTask],
      activeTaskId: newTask.id,
    }));
  },

  removeTask: (id) => {
    set((state) => {
      const newTasks = state.tasks.filter((t) => t.id !== id);
      // 如果删除的是当前激活的任务，切换到最后一个任务
      let newActiveId = state.activeTaskId;
      if (state.activeTaskId === id && newTasks.length > 0) {
        newActiveId = newTasks[newTasks.length - 1].id;
      } else if (newTasks.length === 0) {
        newActiveId = null;
      }
      return {
        tasks: newTasks,
        activeTaskId: newActiveId,
      };
    });
  },

  setActiveTask: (id) => set({ activeTaskId: id }),

  updateTask: (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
      ),
    }));
  },
}));
