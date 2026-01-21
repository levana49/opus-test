// ========================================
// Z-Desktop 类型定义
// ========================================

// 主题类型
export type Theme = 'light' | 'dark';

// 导航项类型
export interface NavItem {
  id: string;
  icon: string;
  label: string;
  tools?: ToolItem[];
}

// 工具项类型
export interface ToolItem {
  id: string;
  icon: string;
  label: string;
  shortcut?: string;
  action?: () => void;
}

// 日志条目类型
export type LogLevel = 'info' | 'warn' | 'error' | 'success';

export interface LogEntry {
  id: string;
  level: LogLevel;
  message: string;
  timestamp: Date;
  source?: string;
}

// 任务类型
export interface Task {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

// 模型设置类型
export interface ModelSettings {
  temperature: number;
  contextCount: number;
  maxTokens: number;
}

// 用户信息类型
export interface User {
  id: string;
  name: string;
  avatar?: string;
}

// 组件通用 Props
export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

// 按钮变体
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

// 滑块配置
export interface SliderConfig {
  min: number;
  max: number;
  step: number;
  value: number;
  label: string;
  unit?: string;
}
