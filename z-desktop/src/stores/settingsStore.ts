import { create } from 'zustand';
import type { ModelSettings } from '../types';

interface SettingsState extends ModelSettings {
  // Actions
  setTemperature: (value: number) => void;
  setContextCount: (value: number) => void;
  setMaxTokens: (value: number) => void;
  resetToDefaults: () => void;
}

const DEFAULT_SETTINGS: ModelSettings = {
  temperature: 0.7,
  contextCount: 10,
  maxTokens: 4096,
};

export const useSettingsStore = create<SettingsState>((set) => ({
  ...DEFAULT_SETTINGS,

  setTemperature: (value) => set({ temperature: Math.min(2, Math.max(0, value)) }),
  setContextCount: (value) => set({ contextCount: Math.min(100, Math.max(1, Math.round(value))) }),
  setMaxTokens: (value) => set({ maxTokens: Math.min(128000, Math.max(1, Math.round(value))) }),
  resetToDefaults: () => set(DEFAULT_SETTINGS),
}));
