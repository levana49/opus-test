import { forwardRef } from 'react';
import type { LogLevel } from '../../../types';

type BadgeVariant = LogLevel | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-[var(--color-border)] text-[var(--color-text-secondary)]',
  info: 'bg-blue-500/20 text-blue-400',
  success: 'bg-green-500/20 text-green-400',
  warn: 'bg-yellow-500/20 text-yellow-400',
  error: 'bg-red-500/20 text-red-400',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', children, className = '' }, ref) => {
    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center
          px-1.5 py-0.5
          text-xs font-medium
          rounded
          ${variantStyles[variant]}
          ${className}
        `}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
