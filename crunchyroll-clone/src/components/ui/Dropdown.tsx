'use client';

import { Fragment, ReactNode } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  className?: string;
}

export interface DropdownItem {
  label: string;
  onClick: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
  selected?: boolean;
  shortcut?: string;
}

export function Dropdown({ trigger, items, align = 'right', className }: DropdownProps) {
  return (
    <Menu as="div" className={cn('relative inline-block', className)}>
      <Menu.Button as={Fragment}>{trigger}</Menu.Button>
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className={cn('absolute z-50 min-w-56 mt-2 overflow-hidden rounded-md border border-dark-200 bg-white py-1 shadow-lg dark:border-dark-700 dark:bg-dark-800', align === 'right' ? 'right-0' : 'left-0')}>
          {items.map((item, index) => (
            <Menu.Item key={index}>
              {({ active }) => (
                <button
                  onClick={item.onClick}
                  disabled={item.disabled}
                  className={cn(
                    'flex w-full items-center px-3 py-2 text-sm',
                    'focus:outline-none focus:bg-dark-100 dark:focus:bg-dark-700',
                    item.destructive ? 'text-red-600 dark:text-red-400' : 'text-dark-700 dark:text-dark-200',
                    item.disabled && 'opacity-50 cursor-not-allowed',
                    active && 'bg-dark-100 dark:bg-dark-700'
                  )}
                >
                  {item.icon && <span className="mr-3 h-4 w-4 flex-shrink-0">{item.icon}</span>}
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.shortcut && <span className="ml-3 text-xs text-dark-400 dark:text-dark-500">{item.shortcut}</span>}
                  {item.selected && <Check className="ml-3 h-4 w-4 text-primary-600 dark:text-primary-400" />}
                </button>
              )}
            </Menu.Item>
          ))}
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
