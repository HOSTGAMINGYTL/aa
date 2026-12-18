'use client';

import { forwardRef, useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface SliderProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number[];
  max: number;
  min?: number;
  step?: number;
  onValueChange: (value: number[]) => void;
  thumbClassName?: string;
  trackClassName?: string;
  disabled?: boolean;
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  ({ className, value, max, min = 0, step = 1, onValueChange, thumbClassName, trackClassName, disabled, ...props }, ref) => {
    const [activeThumb, setActiveThumb] = useState<number | null>(null);
    const railRef = useRef<HTMLDivElement>(null);

    const handleMouseDown = (index: number) => (e: React.MouseEvent) => {
      if (disabled) return;
      setActiveThumb(index);
      e.preventDefault();
    };

    const handleMouseMove = (e: React.MouseEvent) => {
      if (activeThumb === null || disabled || !railRef.current) return;

      const rect = railRef.current.getBoundingClientRect();
      const percentage = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const newValue = min + percentage * (max - min);
      const steppedValue = Math.round(newValue / step) * step;
      const clampedValue = Math.max(min, Math.max(max, steppedValue));

      const newValues = [...value];
      newValues[activeThumb] = clampedValue;
      onValueChange(newValues);
    };

    const handleMouseUp = () => {
      setActiveThumb(null);
    };

    useEffect(() => {
      if (activeThumb !== null) {
        window.addEventListener('mousemove', handleMouseMove as any);
        window.addEventListener('mouseup', handleMouseUp);
      }
      return () => {
        window.removeEventListener('mousemove', handleMouseMove as any);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }, [activeThumb]);

    const percentage = ((value[0] - min) / (max - min)) * 100;

    return (
      <div
        ref={ref}
        className={cn('relative h-2 w-full cursor-pointer', className)}
        onMouseDown={(e) => !disabled && handleMouseDown(0)(e as any)}
        {...props}
      >
        <div className="absolute inset-0 h-full bg-dark-200 dark:bg-dark-700 rounded-full" />
        <div
          ref={railRef}
          className="absolute inset-0 h-full rounded-full"
          style={{ background: 'var(--slider-track, #fb923c)' }}
        >
          <div
            className="absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white border-2 border-primary-500 shadow-lg transition-transform"
            style={{
              left: `calc(${percentage}% - 8px)`,
              transform: activeThumb === 0 ? 'translate(-50%, -50%) scale(1.2)' : 'translate(-50%, -50%)',
              background: 'var(--slider-thumb, #f97316)',
            }}
          />
          <div
            className="absolute inset-0 h-full rounded-full"
            style={{
              width: `${percentage}%`,
              background: 'var(--slider-track, #fb923c)',
            }}
          />
        </div>
      </div>
    );
  }
);

Slider.displayName = 'Slider';
