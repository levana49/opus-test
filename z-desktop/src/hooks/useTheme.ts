import { useEffect } from 'react';
import { useUIStore } from '../stores/uiStore';
import type { Theme } from '../types';

export function useTheme() {
  const { theme, setTheme } = useUIStore();

  useEffect(() => {
    // 同步主题到 DOM
    document.documentElement.setAttribute('data-theme', theme);
    
    // 保存到 localStorage
    localStorage.setItem('z-desktop-theme', theme);
  }, [theme]);

  useEffect(() => {
    // 初始化时从 localStorage 读取
    const savedTheme = localStorage.getItem('z-desktop-theme') as Theme | null;
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      setTheme(savedTheme);
    } else {
      // 使用系统偏好
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }, [setTheme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return {
    theme,
    setTheme,
    toggleTheme,
    isDark: theme === 'dark',
  };
}
