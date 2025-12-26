'use client';

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  delay?: number;
}

export function GlassCard({
  children,
  className = '',
  hover = false,
  glow = false,
  delay = 0,
}: GlassCardProps) {
  const baseClasses = hover ? 'glass-card-hover' : 'glass-card';
  const glowClasses = glow ? 'animate-glow-pulse' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`${baseClasses} ${glowClasses} ${className}`}
    >
      {children}
    </motion.div>
  );
}
