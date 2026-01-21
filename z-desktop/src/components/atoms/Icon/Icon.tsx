import { forwardRef } from 'react';
import * as LucideIcons from 'lucide-react';
import type { LucideProps } from 'lucide-react';

type IconName = keyof typeof LucideIcons;

interface IconProps extends Omit<LucideProps, 'ref'> {
  name: IconName;
}

export const Icon = forwardRef<SVGSVGElement, IconProps>(
  ({ name, size = 20, strokeWidth = 1.5, className = '', ...props }, ref) => {
    const IconComponent = LucideIcons[name] as React.ComponentType<LucideProps>;

    if (!IconComponent || typeof IconComponent !== 'function') {
      console.warn(`Icon "${name}" not found in Lucide icons`);
      return null;
    }

    return (
      <IconComponent
        ref={ref}
        size={size}
        strokeWidth={strokeWidth}
        className={`flex-shrink-0 ${className}`}
        {...props}
      />
    );
  }
);

Icon.displayName = 'Icon';

// 导出常用图标名称类型
export type { IconName };
