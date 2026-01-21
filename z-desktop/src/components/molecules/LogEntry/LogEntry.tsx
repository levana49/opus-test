import { forwardRef, memo } from 'react';
import { Badge } from '../../atoms';
import type { LogLevel } from '../../../types';

interface LogEntryProps {
  level: LogLevel;
  message: string;
  timestamp: Date;
  source?: string;
  className?: string;
}

const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

const levelLabels: Record<LogLevel, string> = {
  info: 'INFO',
  warn: 'WARN',
  error: 'ERROR',
  success: 'OK',
};

export const LogEntry = memo(
  forwardRef<HTMLDivElement, LogEntryProps>(
    ({ level, message, timestamp, source, className = '' }, ref) => {
      return (
        <div
          ref={ref}
          className={`
            flex items-start gap-3 px-3 py-1.5
            text-sm
            hover:bg-[var(--color-border)]/30
            transition-colors duration-[var(--transition-fast)]
            ${className}
          `}
        >
          {/* 时间戳 */}
          <span className="flex-shrink-0 font-mono text-xs text-[var(--color-text-muted)]">
            {formatTime(timestamp)}
          </span>

          {/* 日志级别 */}
          <Badge variant={level} className="flex-shrink-0">
            {levelLabels[level]}
          </Badge>

          {/* 来源 */}
          {source && (
            <span className="flex-shrink-0 text-xs text-[var(--color-text-muted)]">
              [{source}]
            </span>
          )}

          {/* 消息内容 */}
          <span className="flex-1 text-[var(--color-text-primary)] break-all">
            {message}
          </span>
        </div>
      );
    }
  )
);

LogEntry.displayName = 'LogEntry';
