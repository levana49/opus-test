import { create } from 'zustand';
import type { LogEntry, LogLevel } from '../types';

interface LogState {
  logs: LogEntry[];
  filter: LogLevel | 'all';
  isAutoScroll: boolean;

  // Actions
  addLog: (level: LogLevel, message: string, source?: string) => void;
  clearLogs: () => void;
  setFilter: (filter: LogLevel | 'all') => void;
  setAutoScroll: (enabled: boolean) => void;
  
  // Computed
  filteredLogs: () => LogEntry[];
}

const generateLogId = () => `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useLogStore = create<LogState>((set, get) => ({
  logs: [
    {
      id: 'log_welcome',
      level: 'info',
      message: 'Z-Desktop 已启动',
      timestamp: new Date(),
      source: 'System',
    },
  ],
  filter: 'all',
  isAutoScroll: true,

  addLog: (level, message, source) => {
    const newLog: LogEntry = {
      id: generateLogId(),
      level,
      message,
      timestamp: new Date(),
      source,
    };
    set((state) => ({
      logs: [...state.logs, newLog],
    }));
  },

  clearLogs: () => set({ logs: [] }),

  setFilter: (filter) => set({ filter }),

  setAutoScroll: (enabled) => set({ isAutoScroll: enabled }),

  filteredLogs: () => {
    const { logs, filter } = get();
    if (filter === 'all') return logs;
    return logs.filter((log) => log.level === filter);
  },
}));
