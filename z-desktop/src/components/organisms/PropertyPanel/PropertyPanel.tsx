import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Icon, Button } from '../../atoms';
import { IconButton, ParameterControl } from '../../molecules';
import { useUIStore } from '../../../stores/uiStore';
import { useSettingsStore } from '../../../stores/settingsStore';

export const PropertyPanel = forwardRef<HTMLDivElement>((_, ref) => {
  const { isPropertyPanelCollapsed, setPropertyPanelCollapsed } = useUIStore();
  const {
    temperature,
    contextCount,
    maxTokens,
    setTemperature,
    setContextCount,
    setMaxTokens,
    resetToDefaults,
  } = useSettingsStore();

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        width: isPropertyPanelCollapsed ? 40 : 280,
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="
        absolute right-4 top-16 bottom-4
        flex flex-col
        bg-[var(--color-bg-panel)]
        border border-[var(--color-border)]
        rounded-xl
        shadow-lg
        overflow-hidden
        z-30
      "
    >
      {/* 折叠状态 */}
      {isPropertyPanelCollapsed ? (
        <div className="flex flex-col items-center py-4">
          <IconButton
            icon="PanelRightOpen"
            size="sm"
            variant="ghost"
            tooltip="展开属性面板"
            tooltipPosition="left"
            onClick={() => setPropertyPanelCollapsed(false)}
          />
        </div>
      ) : (
        <>
          {/* 头部 */}
          <div className="flex items-center justify-between h-12 px-4 border-b border-[var(--color-border)]">
            <div className="flex items-center gap-2">
              <Icon name="Sliders" size={16} className="text-[var(--color-primary)]" />
              <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                模型参数
              </span>
            </div>
            <IconButton
              icon="PanelRightClose"
              size="sm"
              variant="ghost"
              tooltip="收起面板"
              tooltipPosition="left"
              onClick={() => setPropertyPanelCollapsed(true)}
            />
          </div>

          {/* 参数控制 */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <ParameterControl
              label="温度 (Temperature)"
              value={temperature}
              onChange={setTemperature}
              min={0}
              max={2}
              step={0.1}
              type="both"
              description="控制输出的随机性，值越高结果越多样"
            />

            <ParameterControl
              label="上下文数"
              value={contextCount}
              onChange={setContextCount}
              min={1}
              max={100}
              step={1}
              type="both"
              description="对话历史中保留的消息数量"
            />

            <ParameterControl
              label="最大 Token 数"
              value={maxTokens}
              onChange={setMaxTokens}
              min={1}
              max={128000}
              step={100}
              type="both"
              description="单次回复的最大 Token 限制"
            />

            <div className="pt-4 border-t border-[var(--color-border)]">
              <Button
                variant="secondary"
                size="sm"
                onClick={resetToDefaults}
                className="w-full"
              >
                <Icon name="RotateCcw" size={14} />
                重置为默认值
              </Button>
            </div>
          </div>

          {/* 底部信息 */}
          <div className="px-4 py-3 border-t border-[var(--color-border)] bg-[var(--color-bg-card)]">
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
              <Icon name="Info" size={12} />
              <span>参数更改将在下次请求时生效</span>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
});

PropertyPanel.displayName = 'PropertyPanel';
