import { forwardRef } from 'react';
import { NavButton } from '../../molecules';
import { Avatar, Icon, Tooltip } from '../../atoms';
import { useUIStore } from '../../../stores/uiStore';
import { useTheme } from '../../../hooks/useTheme';
import type { IconName } from '../../atoms';

interface NavItem {
  id: string;
  icon: IconName;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'files', icon: 'FolderOpen', label: '文件管理' },
  { id: 'chat', icon: 'MessageSquare', label: 'AI 对话' },
  { id: 'terminal', icon: 'Terminal', label: '终端' },
  { id: 'code', icon: 'Code2', label: '代码编辑' },
];

export const NavigationBar = forwardRef<HTMLDivElement>((_, ref) => {
  const { activeNavItem, setActiveNavItem } = useUIStore();
  const { toggleTheme, isDark } = useTheme();

  return (
    <nav
      ref={ref}
      className="
        fixed left-0 top-0 bottom-0
        w-16
        flex flex-col
        bg-[var(--color-bg-nav)]
        border-r border-[var(--color-border)]
        z-50
      "
    >
      {/* Logo */}
      <div className="flex items-center justify-center h-16 border-b border-[var(--color-border)]">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)]">
          <span className="text-white font-bold text-lg">Z</span>
        </div>
      </div>

      {/* 导航按钮 */}
      <div className="flex-1 flex flex-col items-center gap-2 py-4">
        {navItems.map((item) => (
          <NavButton
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={activeNavItem === item.id}
            onClick={() => setActiveNavItem(item.id)}
          />
        ))}
      </div>

      {/* 底部工具 */}
      <div className="flex flex-col items-center gap-2 py-4 border-t border-[var(--color-border)]">
        {/* 主题切换 */}
        <Tooltip content={isDark ? '切换亮色主题' : '切换暗色主题'} position="right">
          <button
            onClick={toggleTheme}
            className="
              w-10 h-10
              flex items-center justify-center
              rounded-lg
              text-[var(--color-text-secondary)]
              hover:text-[var(--color-text-primary)]
              hover:bg-[var(--color-bg-tool)]
              transition-all duration-[var(--transition-fast)]
            "
          >
            <Icon name={isDark ? 'Sun' : 'Moon'} size={20} />
          </button>
        </Tooltip>

        {/* 设置 */}
        <Tooltip content="设置" position="right">
          <button
            className="
              w-10 h-10
              flex items-center justify-center
              rounded-lg
              text-[var(--color-text-secondary)]
              hover:text-[var(--color-text-primary)]
              hover:bg-[var(--color-bg-tool)]
              transition-all duration-[var(--transition-fast)]
            "
          >
            <Icon name="Settings" size={20} />
          </button>
        </Tooltip>

        {/* 用户头像 */}
        <Tooltip content="用户中心" position="right">
          <button className="mt-2">
            <Avatar name="用户" size="md" />
          </button>
        </Tooltip>
      </div>
    </nav>
  );
});

NavigationBar.displayName = 'NavigationBar';
