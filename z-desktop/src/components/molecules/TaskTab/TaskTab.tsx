import { forwardRef } from 'react';
import { Icon } from '../../atoms';

interface TaskTabProps {
  title: string;
  isActive?: boolean;
  onSelect?: () => void;
  onClose?: () => void;
  className?: string;
}

export const TaskTab = forwardRef<HTMLDivElement, TaskTabProps>(
  ({ title, isActive = false, onSelect, onClose, className = '' }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          group relative
          flex items-center gap-2
          px-3 py-1.5
          rounded-full
          cursor-pointer
          transition-all duration-[var(--transition-fast)]
          ${
            isActive
              ? 'bg-[var(--color-primary)] text-white shadow-md'
              : 'bg-[var(--color-bg-panel)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] hover:text-[var(--color-text-primary)]'
          }
          ${className}
        `}
        onClick={onSelect}
      >
        <span className="text-sm font-medium truncate max-w-[120px]">
          {title}
        </span>

        {/* 关闭按钮 */}
        {onClose && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className={`
              flex-shrink-0
              w-4 h-4
              flex items-center justify-center
              rounded-full
              opacity-0 group-hover:opacity-100
              transition-opacity duration-[var(--transition-fast)]
              ${
                isActive
                  ? 'hover:bg-white/20'
                  : 'hover:bg-[var(--color-border)]'
              }
            `}
          >
            <Icon name="X" size={12} strokeWidth={2} />
          </button>
        )}
      </div>
    );
  }
);

TaskTab.displayName = 'TaskTab';
