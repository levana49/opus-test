import { forwardRef, useState, useCallback } from 'react';
import { Slider, Input } from '../../atoms';

interface ParameterControlProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  description?: string;
  type?: 'slider' | 'input' | 'both';
  className?: string;
}

export const ParameterControl = forwardRef<HTMLDivElement, ParameterControlProps>(
  (
    {
      label,
      value,
      onChange,
      min,
      max,
      step = 1,
      unit = '',
      description,
      type = 'slider',
      className = '',
    },
    ref
  ) => {
    const [inputValue, setInputValue] = useState(value.toString());

    const handleInputChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setInputValue(val);
      },
      []
    );

    const handleInputBlur = useCallback(() => {
      const numVal = parseFloat(inputValue);
      if (!isNaN(numVal)) {
        const clampedVal = Math.min(max, Math.max(min, numVal));
        onChange(clampedVal);
        setInputValue(clampedVal.toString());
      } else {
        setInputValue(value.toString());
      }
    }, [inputValue, min, max, onChange, value]);

    const handleInputKeyDown = useCallback(
      (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
          handleInputBlur();
        }
      },
      [handleInputBlur]
    );

    return (
      <div ref={ref} className={`space-y-2 ${className}`}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[var(--color-text-primary)]">
            {label}
          </span>
          {type === 'input' || type === 'both' ? (
            <div className="w-20">
              <Input
                type="number"
                value={inputValue}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                onKeyDown={handleInputKeyDown}
                min={min}
                max={max}
                step={step}
                className="text-right"
              />
            </div>
          ) : (
            <span className="text-sm font-mono text-[var(--color-text-secondary)]">
              {value}{unit}
            </span>
          )}
        </div>

        {(type === 'slider' || type === 'both') && (
          <Slider
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={onChange}
            showValue={false}
          />
        )}

        {description && (
          <p className="text-xs text-[var(--color-text-muted)]">
            {description}
          </p>
        )}
      </div>
    );
  }
);

ParameterControl.displayName = 'ParameterControl';
