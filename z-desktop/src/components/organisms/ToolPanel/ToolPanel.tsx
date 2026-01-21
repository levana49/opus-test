import { forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '../../atoms';
import { IconButton } from '../../molecules';
import { useUIStore } from '../../../stores/uiStore';
import type { IconName } from '../../atoms';

interface ToolItem {
  id: string;
  icon: IconName;
  label: string;
  shortcut?: string;
}

interface ToolPanelConfig {
  title: string;
  tools: ToolItem[];
}

const toolConfigs: Record<string, ToolPanelConfig> = {
  files: {
    title: '文件管理',
    tools: [
      { id: 'new-file', icon: 'FilePlus', label: '新建文件', shortcut: '⌘N' },
      { id: 'new-folder', icon: 'FolderPlus', label: '新建文件夹' },
      { id: 'open', icon: 'FolderOpen', label: '打开项目', shortcut: '⌘O' },
      { id: 'save', icon: 'Save', label: '保存', shortcut: '⌘S' },
      { id: 'search', icon: 'Search', label: '搜索文件', shortcut: '⌘P' },
    ],
  },
  chat: {
    title: 'AI 对话',
    tools: [
      { id: 'new-chat', icon: 'MessageSquarePlus', label: '新建对话' },
      { id: 'history', icon: 'History', label: '历史记录' },
      { id: 'templates', icon: 'FileText', label: '提示词模板' },
      { id: 'export', icon: 'Download', label: '导出对话' },
    ],
  },
  terminal: {
    title: '终端',
    tools: [
      { id: 'new-terminal', icon: 'TerminalSquare', label: '新建终端', shortcut: '⌘`' },
      { id: 'split', icon: 'SplitSquareHorizontal', label: '分割视图' },
      { id: 'clear', icon: 'Trash2', label: '清空终端', shortcut: '⌘K' },
    ],
  },
  code: {
    title: '代码编辑',
    tools: [
      { id: 'format', icon: 'Wand2', label: '格式化代码', shortcut: '⌥⇧F' },
      { id: 'find-replace', icon: 'Replace', label: '查找替换', shortcut: '⌘H' },
      { id: 'go-to-line', icon: 'MoveRight', label: '跳转行号', shortcut: '⌘G' },
      { id: 'snippets', icon: 'Sparkles', label: '代码片段' },
    ],
  },
};

export const ToolPanel = forwardRef<HTMLDivElement>((_, ref) => {
  const { activeNavItem, isToolPanelOpen, closeToolPanel } = useUIStore();

  const config = activeNavItem ? toolConfigs[activeNavItem] : null;

  return (
    <AnimatePresence>
      {isToolPanelOpen && config && (
        <motion.div
          ref={ref}
          initial={{ x: -240, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -240, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="
            fixed left-16 top-0 bottom-0
            w-60
            flex flex-col
            bg-[var(--color-bg-tool)]
            border-r border-[var(--color-border)]
            z-40
          "
        >
          {/* 头部 */}
          <div className="flex items-center justify-between h-14 px-4 border-b border-[var(--color-border)]">
            <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
              {config.title}
            </h2>
            <IconButton
              icon="X"
              size="sm"
              variant="ghost"
              onClick={closeToolPanel}
            />
          </div>

          {/* 工具列表 */}
          <div className="flex-1 overflow-y-auto py-2">
            {config.tools.map((tool) => (
              <button
                key={tool.id}
                className="
                  w-full
                  flex items-center gap-3
                  px-4 py-2.5
                  text-[var(--color-text-secondary)]
                  hover:text-[var(--color-text-primary)]
                  hover:bg-[var(--color-border)]/50
                  transition-colors duration-[var(--transition-fast)]
                "
              >
                <Icon name={tool.icon} size={18} />
                <span className="flex-1 text-left text-sm">{tool.label}</span>
                {tool.shortcut && (
                  <span className="text-xs text-[var(--color-text-muted)] font-mono">
                    {tool.shortcut}
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

ToolPanel.displayName = 'ToolPanel';
