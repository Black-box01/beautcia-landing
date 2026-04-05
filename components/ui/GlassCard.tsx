'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'featured';
  hover?: boolean;
}

/**
 * Glassmorphic Card Component
 * Features backdrop blur, gradient borders, and premium aesthetics
 */
export const GlassCard = ({
  children,
  className,
  variant = 'default',
  hover = true,
  ...props
}: GlassCardProps) => {
  return (
    <motion.div
      className={cn(
        'relative rounded-[24px] p-[16px]',
        'bg-white/80',
        'backdrop-blur-[18px] backdrop-saturate-[150%]',
        'border border-white/20',
        'shadow-lg',
        hover && 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
        variant === 'featured' && 'ring-2 ring-secondary/20',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      {...props}
    >
      {/* Gradient Border Overlay */}
      <div
        className="absolute inset-0 rounded-[24px] pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(178,139,83,0.15), rgba(80,200,120,0.15))',
          padding: '1px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      
      {/* Inner Content */}
      <div className="relative h-full">
        {children}
      </div>
    </motion.div>
  );
};
