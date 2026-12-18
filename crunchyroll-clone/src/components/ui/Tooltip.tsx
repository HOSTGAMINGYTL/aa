'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { Tooltip as TooltipPrimitive } from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils';

export interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  content: React.ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  ({ className, children, content, side = 'top', align = 'center', ...props }, ref) => {
    return (
      <TooltipPrimitive.Provider>
        <TooltipPrimitive.Root ref={ref} {...props}>
          <TooltipPrimitive.Trigger asChild>
            {children}
          </TooltipPrimitive.Trigger>
          <TooltipPrimitive.Portal>
            <TooltipPrimitive.Content
              side={side}
              align={align}
              className={cn(
                'z-50 overflow-hidden rounded-md border border-dark-200 bg-dark-900 px-3 py-1.5 text-sm text-white shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 dark:border-dark-700',
                className
              )}
            >
              {content}
              <TooltipPrimitive.Arrow className="fill-dark-900 dark:fill-dark-900" />
            </TooltipPrimitive.Content>
          </TooltipPrimitive.Portal>
        </TooltipPrimitive.Root>
      </TooltipPrimitive.Provider>
    );
  }
);

Tooltip.displayName = 'Tooltip';
