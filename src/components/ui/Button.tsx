import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const variants = {
      primary: 'bg-gradient-to-r from-leaf-600 to-leaf-700 hover:from-leaf-700 hover:to-leaf-800 text-white shadow-lg shadow-leaf-200',
      secondary: 'bg-gradient-to-r from-soil-500 to-soil-600 hover:from-soil-600 hover:to-soil-700 text-white shadow-lg shadow-soil-200',
      outline: 'border-2 border-leaf-600 text-leaf-700 hover:bg-leaf-50 bg-white',
      ghost: 'text-leaf-700 hover:bg-leaf-50',
    };
    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-base',
      lg: 'px-6 py-3.5 text-lg',
    };
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 active:scale-95 hover:scale-[1.02] disabled:opacity-50 disabled:pointer-events-none min-h-[44px] cursor-pointer',
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
Button.displayName = 'Button';
