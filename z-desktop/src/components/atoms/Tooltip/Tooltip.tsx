import { forwardRef, useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

interface TooltipProps {
  content: React.ReactNode;
  position?: TooltipPosition;
  delay?: number;
  children: React.ReactNode;
  className?: string;
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  ({ content, position = 'top', delay = 200, children, className = '' }, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const triggerRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<number | null>(null);

    const showTooltip = () => {
      timeoutRef.current = window.setTimeout(() => {
        if (triggerRef.current) {
          const rect = triggerRef.current.getBoundingClientRect();
          const tooltipOffset = 8;

          let top = 0;
          let left = 0;

          switch (position) {
            case 'top':
              top = rect.top - tooltipOffset;
              left = rect.left + rect.width / 2;
              break;
            case 'bottom':
              top = rect.bottom + tooltipOffset;
              left = rect.left + rect.width / 2;
              break;
            case 'left':
              top = rect.top + rect.height / 2;
              left = rect.left - tooltipOffset;
              break;
            case 'right':
              top = rect.top + rect.height / 2;
              left = rect.right + tooltipOffset;
              break;
          }

          setCoords({ top, left });
          setIsVisible(true);
        }
      }, delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setIsVisible(false);
    };

    useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, []);

    const positionStyles: Record<TooltipPosition, string> = {
      top: '-translate-x-1/2 -translate-y-full',
      bottom: '-translate-x-1/2',
      left: '-translate-x-full -translate-y-1/2',
      right: '-translate-y-1/2',
    };

    return (
      <>
        <div
          ref={triggerRef}
          onMouseEnter={showTooltip}
          onMouseLeave={hideTooltip}
          onFocus={showTooltip}
          onBlur={hideTooltip}
          className={className}
        >
          {children}
        </div>
        {isVisible &&
          createPortal(
            <div
              ref={ref}
              style={{ top: coords.top, left: coords.left }}
              className={`
                fixed z-[9999]
                px-2 py-1
                bg-[var(--color-bg-nav)]
                text-[var(--color-text-primary)]
                text-xs
                rounded
                shadow-lg
                whitespace-nowrap
                pointer-events-none
                ${positionStyles[position]}
              `}
            >
              {content}
            </div>,
            document.body
          )}
      </>
    );
  }
);

Tooltip.displayName = 'Tooltip';
