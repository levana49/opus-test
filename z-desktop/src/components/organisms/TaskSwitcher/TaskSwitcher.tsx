import { forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '../../atoms';
import { TaskTab } from '../../molecules';
import { useTaskStore } from '../../../stores/taskStore';

export const TaskSwitcher = forwardRef<HTMLDivElement>((_, ref) => {
  const { tasks, activeTaskId, addTask, removeTask, setActiveTask } = useTaskStore();

  return (
    <div
      ref={ref}
      className="
        absolute top-4 left-1/2 -translate-x-1/2
        flex items-center gap-1
        px-2 py-1.5
        bg-[var(--color-bg-panel)]/90
        backdrop-blur-sm
        border border-[var(--color-border)]
        rounded-full
        shadow-lg
        z-30
      "
    >
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
          >
            <TaskTab
              title={task.title}
              isActive={task.id === activeTaskId}
              onSelect={() => setActiveTask(task.id)}
              onClose={tasks.length > 1 ? () => removeTask(task.id) : undefined}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* 新建任务按钮 */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => addTask()}
        className="
          w-8 h-8
          flex items-center justify-center
          rounded-full
          text-[var(--color-text-muted)]
          hover:text-[var(--color-text-primary)]
          hover:bg-[var(--color-border)]
          transition-colors duration-[var(--transition-fast)]
        "
      >
        <Icon name="Plus" size={16} strokeWidth={2} />
      </motion.button>
    </div>
  );
});

TaskSwitcher.displayName = 'TaskSwitcher';
