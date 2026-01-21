import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { Icon, Tooltip } from '../../atoms';
import type { IconName } from '../../atoms';
import type { ButtonVariant, ButtonSize } from '../../../types';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  variant?: ButtonVariant;
  size?: ButtonSize;
  tooltip?: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  isActive?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white',
  secondary: 'bg-[var(--color-bg-panel)] hover:bg-[var(--color-border)] text-[var(--color-text-primary)]',
  ghost: 'bg-transparent hover:bg-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
  danger: 'bg-[var(--color-error)] hover:opacity-90 text-white',
};

const sizeStyles: Record<ButtonSize, { button: string; icon: number }> = {
  sm: { button: 'w-7 h-7', icon: 14 },
  md: { button: 'w-9 h-9', icon: 18 },
  lg: { button: 'w-11 h-11', icon: 22 },
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      variant = 'ghost',
      size = 'md',
      tooltip,
      tooltipPosition = 'right',
      isActive = false,
      disabled,
      className = '',
      ...props
    },
    ref
  ) => {
    const button = (
      <button
        ref={ref}
        disabled={disabled}
        className={`
          inline-flex items-center justify-center
          rounded-lg
          transition-all duration-[var(--transition-fast)]
          focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1 focus:ring-offset-[var(--color-bg-nav)]
          disabled:opacity-50 disabled:cursor-not-allowed
          ${variantStyles[variant]}
          ${sizeStyles[size].button}
          ${isActive ? 'bg-[var(--color-primary)] text-white' : ''}
          ${className}
        `}
        {...props}
      >
        <Icon name={icon} size={sizeStyles[size].icon} />
      </button>
    );

    if (tooltip) {
      return (
        <Tooltip content={tooltip} position={tooltipPosition}>
          {button}
        </Tooltip>
      );
    }

    return button;
  }
);

IconButton.displayName = 'IconButton';
