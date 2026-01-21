import { forwardRef, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon, Badge } from '../../atoms';
import { IconButton } from '../../molecules';
import { LogEntry as LogEntryComponent } from '../../molecules';
import { useUIStore } from '../../../stores/uiStore';
import { useLogStore } from '../../../stores/logStore';
import type { LogLevel } from '../../../types';

const filterOptions: { value: LogLevel | 'all'; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'info', label: 'Info' },
  { value: 'warn', label: 'Warn' },
  { value: 'error', label: 'Error' },
  { value: 'success', label: 'OK' },
];

export const LogPanel = forwardRef<HTMLDivElement>((_, ref) => {
  const { isLogPanelCollapsed, setLogPanelCollapsed, logPanelHeight } = useUIStore();
  const { logs, filter, setFilter, clearLogs, isAutoScroll, setAutoScroll, filteredLogs } = useLogStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const displayLogs = filteredLogs();

  // 自动滚动到底部
  useEffect(() => {
    if (isAutoScroll && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, isAutoScroll]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        height: isLogPanelCollapsed ? 40 : logPanelHeight,
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="
        absolute left-4 right-[296px] bottom-4
        flex flex-col
        bg-[var(--color-bg-panel)]
        border border-[var(--color-border)]
        rounded-xl
        shadow-lg
        overflow-hidden
        z-30
      "
    >
      {/* 头部 */}
      <div
        className="
          flex items-center justify-between
          h-10 px-3
          border-b border-[var(--color-border)]
          cursor-pointer
          select-none
        "
        onClick={() => setLogPanelCollapsed(!isLogPanelCollapsed)}
      >
        <div className="flex items-center gap-2">
          <Icon
            name={isLogPanelCollapsed ? 'ChevronUp' : 'ChevronDown'}
            size={16}
            className="text-[var(--color-text-muted)]"
          />
          <span className="text-sm font-medium text-[var(--color-text-primary)]">
            日志
          </span>
          <Badge variant="default">{logs.length}</Badge>
        </div>

        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          {/* 过滤器 */}
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`
                px-2 py-0.5
                text-xs rounded
                transition-colors duration-[var(--transition-fast)]
                ${
                  filter === opt.value
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
                }
              `}
            >
              {opt.label}
            </button>
          ))}

          <div className="w-px h-4 bg-[var(--color-border)] mx-1" />

          {/* 自动滚动 */}
          <IconButton
            icon="ArrowDownToLine"
            size="sm"
            variant="ghost"
            tooltip={isAutoScroll ? '暂停自动滚动' : '开启自动滚动'}
            tooltipPosition="top"
            isActive={isAutoScroll}
            onClick={() => setAutoScroll(!isAutoScroll)}
          />

          {/* 清空 */}
          <IconButton
            icon="Trash2"
            size="sm"
            variant="ghost"
            tooltip="清空日志"
            tooltipPosition="top"
            onClick={clearLogs}
          />
        </div>
      </div>

      {/* 日志内容 */}
      <AnimatePresence>
        {!isLogPanelCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            ref={scrollRef}
            className="flex-1 overflow-y-auto"
          >
            {displayLogs.length === 0 ? (
              <div className="flex items-center justify-center h-full text-sm text-[var(--color-text-muted)]">
                暂无日志
              </div>
            ) : (
              displayLogs.map((log) => (
                <LogEntryComponent
                  key={log.id}
                  level={log.level}
                  message={log.message}
                  timestamp={log.timestamp}
                  source={log.source}
                />
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});

LogPanel.displayName = 'LogPanel';
