import { forwardRef } from 'react';
import { Icon } from '../../atoms';
import { useTaskStore } from '../../../stores/taskStore';

export const DesktopArea = forwardRef<HTMLDivElement>((_, ref) => {
  const { tasks, activeTaskId } = useTaskStore();
  const activeTask = tasks.find((t) => t.id === activeTaskId);

  return (
    <div
      ref={ref}
      className="
        absolute inset-0
        flex flex-col items-center justify-center
        bg-[var(--color-bg-desktop)]
      "
    >
      {/* 空状态提示 */}
      <div className="flex flex-col items-center gap-4 text-center max-w-md px-8">
        {/* Logo */}
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center shadow-2xl shadow-[var(--color-primary)]/20">
            <span className="text-white font-bold text-4xl">Z</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[var(--color-success)] flex items-center justify-center">
            <Icon name="Check" size={14} className="text-white" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            欢迎使用 Z-Desktop
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            {activeTask
              ? `当前会话：${activeTask.title}`
              : '选择左侧工具开始工作'}
          </p>
        </div>

        {/* 快捷操作提示 */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          <KeyboardHint keys={['⌘', 'K']} label="命令面板" />
          <KeyboardHint keys={['⌘', 'P']} label="快速打开" />
          <KeyboardHint keys={['⌘', 'N']} label="新建文件" />
        </div>
      </div>

      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="
            absolute -top-32 -right-32
            w-96 h-96
            rounded-full
            bg-[var(--color-primary)]/5
            blur-3xl
          "
        />
        <div
          className="
            absolute -bottom-32 -left-32
            w-96 h-96
            rounded-full
            bg-[var(--color-accent)]/5
            blur-3xl
          "
        />
      </div>
    </div>
  );
});

DesktopArea.displayName = 'DesktopArea';

// 键盘快捷键提示组件
function KeyboardHint({ keys, label }: { keys: string[]; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
      <div className="flex items-center gap-0.5">
        {keys.map((key, i) => (
          <kbd
            key={i}
            className="
              px-1.5 py-0.5
              bg-[var(--color-bg-panel)]
              border border-[var(--color-border)]
              rounded
              font-mono text-xs
              text-[var(--color-text-secondary)]
            "
          >
            {key}
          </kbd>
        ))}
      </div>
      <span>{label}</span>
    </div>
  );
}
