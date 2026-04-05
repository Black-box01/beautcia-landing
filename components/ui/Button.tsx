'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { components } from '@/lib/constants';

interface ButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'hero-pill' | 'hero-icon';
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
}

/**
 * Button Component
 * Multiple variants and sizes for different use cases
 */
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  loading = false,
  className,
  ...props
}: ButtonProps) => {
  // Size configurations
  const sizeConfig = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'p-8 text-base font-bold',
    'hero-pill': 'px-[12px] py-[8px] text-xs rounded-[16px]',
    'hero-icon': 'w-[40px] h-[40px] p-0 flex items-center justify-center rounded-[18px]',
  };

  // Variant configurations
  const variantConfig = {
    primary: 'bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/25',
    secondary: 'bg-transparent border-2 border-gray-300 text-gray-900 hover:border-secondary hover:text-secondary',
    ghost: 'bg-transparent text-gray-900 hover:bg-gray-100',
  };

  return (
    <motion.button
      className={cn(
        'relative inline-flex items-center justify-center gap-2',
        'font-black tracking-wide',
        'rounded-[18px]',
        'transition-all duration-300',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
        fullWidth && 'w-full',
        variantConfig[variant],
        sizeConfig[size],
        className
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      disabled={loading || props.disabled}
      {...props}
      style={{ padding: '6px', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', flexDirection: 'row' }}
    >
      {/* Loading Spinner */}
      {loading && (
        <motion.svg
          className="absolute w-5 h-5 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </motion.svg>
      )}

      {/* Left Icon */}
      {!loading && leftIcon && (
        <span className={cn('flex items-center', size === 'hero-pill' && 'mr-2')}>
          {leftIcon}
        </span>
      )}

      {/* Button Text */}
      <span className={cn(loading && 'invisible')}>{children}</span>

      {/* Right Icon */}
      {!loading && rightIcon && (
        <span className={cn('flex items-center', size === 'hero-pill' && 'ml-2')}>
          {rightIcon}
        </span>
      )}
    </motion.button>
  );
};
