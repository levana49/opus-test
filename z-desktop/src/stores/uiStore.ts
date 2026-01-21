import { create } from 'zustand';
import type { Theme } from '../types';

interface UIState {
  // 主题
  theme: Theme;
  setTheme: (theme: Theme) => void;

  // 导航栏激活项
  activeNavItem: string | null;
  setActiveNavItem: (id: string | null) => void;

  // 工具面板
  isToolPanelOpen: boolean;
  openToolPanel: () => void;
  closeToolPanel: () => void;
  toggleToolPanel: () => void;

  // 日志面板
  isLogPanelCollapsed: boolean;
  logPanelHeight: number;
  setLogPanelCollapsed: (collapsed: boolean) => void;
  setLogPanelHeight: (height: number) => void;

  // 属性面板
  isPropertyPanelCollapsed: boolean;
  setPropertyPanelCollapsed: (collapsed: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  // 主题
  theme: 'dark',
  setTheme: (theme) => set({ theme }),

  // 导航栏激活项
  activeNavItem: null,
  setActiveNavItem: (id) =>
    set((state) => ({
      activeNavItem: id,
      isToolPanelOpen: id !== null && id !== state.activeNavItem ? true : id === state.activeNavItem ? !state.isToolPanelOpen : state.isToolPanelOpen,
    })),

  // 工具面板
  isToolPanelOpen: false,
  openToolPanel: () => set({ isToolPanelOpen: true }),
  closeToolPanel: () => set({ isToolPanelOpen: false }),
  toggleToolPanel: () => set((state) => ({ isToolPanelOpen: !state.isToolPanelOpen })),

  // 日志面板
  isLogPanelCollapsed: false,
  logPanelHeight: 200,
  setLogPanelCollapsed: (collapsed) => set({ isLogPanelCollapsed: collapsed }),
  setLogPanelHeight: (height) => set({ logPanelHeight: Math.min(400, Math.max(100, height)) }),

  // 属性面板
  isPropertyPanelCollapsed: false,
  setPropertyPanelCollapsed: (collapsed) => set({ isPropertyPanelCollapsed: collapsed }),
}));
