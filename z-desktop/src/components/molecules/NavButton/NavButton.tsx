import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { Icon, Tooltip } from '../../atoms';
import type { IconName } from '../../atoms';

interface NavButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  label: string;
  isActive?: boolean;
  showIndicator?: boolean;
}

export const NavButton = forwardRef<HTMLButtonElement, NavButtonProps>(
  (
    {
      icon,
      label,
      isActive = false,
      showIndicator = true,
      disabled,
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <Tooltip content={label} position="right">
        <button
          ref={ref}
          disabled={disabled}
          className={`
            relative
            w-12 h-12
            inline-flex items-center justify-center
            rounded-xl
            transition-all duration-[var(--transition-fast)]
            focus:outline-none
            disabled:opacity-50 disabled:cursor-not-allowed
            ${
              isActive
                ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/25'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tool)]'
            }
            ${className}
          `}
          {...props}
        >
          <Icon name={icon} size={22} strokeWidth={isActive ? 2 : 1.5} />
          
          {/* 激活指示器 */}
          {showIndicator && isActive && (
            <span
              className="
                absolute left-0 top-1/2 -translate-y-1/2
                w-1 h-6
                bg-[var(--color-primary)]
                rounded-r-full
              "
            />
          )}
        </button>
      </Tooltip>
    );
  }
);

NavButton.displayName = 'NavButton';
