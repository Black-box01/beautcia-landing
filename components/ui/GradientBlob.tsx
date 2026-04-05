'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { blobs } from '@/lib/constants';

interface GradientBlobProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
  color?: 'gold' | 'lightGold' | 'white';
  position?: {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
  };
  opacity?: number;
  blur?: boolean;
}

/**
 * Decorative Gradient Blob Component
 * Radial gradient orbs for background decoration
 */
export const GradientBlob = ({
  className,
  size = 'medium',
  color = 'gold',
  position,
  opacity = 1,
  blur = true,
}: GradientBlobProps) => {
  const sizeMap = {
    small: blobs.sizes.small,
    medium: blobs.sizes.medium,
    large: blobs.sizes.large,
  };

  const colorMap = {
    gold: 'rgba(178, 139, 83, 0.9)', // Brand gold/bronze
    lightGold: 'rgba(212, 165, 116, 0.9)', // Lighter gold
    white: 'rgba(255, 255, 255, 0.5)',
  };

  return (
    <motion.div
      className={cn(
        'absolute rounded-full pointer-events-none',
        blur && 'blur-[60px]',
        className
      )}
      style={{
        width: sizeMap[size],
        height: sizeMap[size],
        opacity: opacity * blobs.opacity.high,
        background: `radial-gradient(circle at 30% 30%, ${colorMap[color]}, transparent 70%)`,
        ...position,
      }}
      animate={{
        scale: [1, 1.1, 1],
        opacity: [opacity * blobs.opacity.low, opacity * blobs.opacity.high, opacity * blobs.opacity.low],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
};
