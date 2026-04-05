'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

/**
 * Section Header Component
 * Consistent header styling with accent bar and typography
 */
export const SectionHeader = ({
  kicker,
  title,
  subtitle,
  className,
  centered = true,
}: SectionHeaderProps) => {
  return (
    <motion.div
      className={cn(
        'flex flex-col gap-[10px]',
        centered ? 'items-center text-center' : 'items-start text-left',
        'max-w-[620px]',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Kicker Text */}
      {kicker && (
        <span className="text-[12px] font-black uppercase tracking-[1.2px] text-secondary">
          {kicker}
        </span>
      )}
      
      {/* Title with Accent Bar */}
      <h2 className="text-[22px] font-black text-gray-900">
        {title}
        {/* Decorative Accent Bar */}
        <div className="mt-[8px] h-[3px] w-[140px] rounded-full bg-gradient-to-r from-accent to-cyan-400" style={{marginLeft: '30px'}}/>
      </h2>
      
      {/* Subtitle */}
      {subtitle && (
        <p className="text-[13px] font-bold leading-[18px] text-gray-600">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
