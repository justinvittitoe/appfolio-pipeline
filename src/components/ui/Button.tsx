import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
}

export function Button({ variant = 'secondary', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        'font-medium rounded-lg border transition-all duration-150 cursor-pointer',
        size === 'sm' && 'text-xs px-3 py-1.5',
        size === 'md' && 'text-sm px-4 py-2',
        variant === 'primary' && 'bg-gray-900 text-white border-gray-900 hover:bg-gray-700',
        variant === 'secondary' && 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50',
        variant === 'ghost' && 'bg-transparent text-gray-500 border-transparent hover:bg-gray-100',
        props.disabled && 'opacity-40 cursor-not-allowed',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
