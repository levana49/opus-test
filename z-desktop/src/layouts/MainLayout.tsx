import { useEffect } from 'react';
import {
  NavigationBar,
  ToolPanel,
  LogPanel,
  PropertyPanel,
  TaskSwitcher,
  DesktopArea,
} from '../components/organisms';
import { useTheme } from '../hooks/useTheme';
import { useUIStore } from '../stores/uiStore';
import { useLogStore } from '../stores/logStore';

export function MainLayout() {
  // 初始化主题
  useTheme();

  const { isToolPanelOpen, isPropertyPanelCollapsed } = useUIStore();
  const { addLog } = useLogStore();

  // 模拟一些日志
  useEffect(() => {
    const timer1 = setTimeout(() => {
      addLog('info', '正在初始化工作区...', 'Workspace');
    }, 1000);

    const timer2 = setTimeout(() => {
      addLog('success', '工作区初始化完成', 'Workspace');
    }, 2000);

    const timer3 = setTimeout(() => {
      addLog('info', '已连接到 AI 服务', 'API');
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [addLog]);

  // 计算主内容区域的偏移
  const contentLeftOffset = isToolPanelOpen ? 'left-[304px]' : 'left-16';
  const contentRightOffset = isPropertyPanelCollapsed ? 'right-[56px]' : 'right-[296px]';

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* 导航栏 - 最左侧固定 */}
      <NavigationBar />

      {/* 工具面板 - 从导航栏滑出 */}
      <ToolPanel />

      {/* 主内容区域 */}
      <main
        className={`
          absolute top-0 bottom-0
          ${contentLeftOffset} ${contentRightOffset}
          transition-all duration-[var(--transition-normal)]
        `}
      >
        {/* 桌面区域 */}
        <DesktopArea />

        {/* 任务切换器 - 顶部居中 */}
        <TaskSwitcher />

        {/* 日志面板 - 底部悬浮 */}
        <LogPanel />
      </main>

      {/* 属性面板 - 右侧悬浮 */}
      <PropertyPanel />
    </div>
  );
}
