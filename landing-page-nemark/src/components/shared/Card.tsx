/**
 * Reusable card component with professional hover effects and animations
 */

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  hoverEffect?: 'lift' | 'scale' | 'shadow' | 'glow';
  border?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  rounded?: boolean;
  gradient?: boolean;
  onClick?: () => void;
  animate?: boolean;
  delay?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = true,
  hoverEffect = 'lift',
  border = true,
  shadow = 'sm',
  padding = 'md',
  rounded = true,
  gradient = false,
  onClick,
  animate = false,
  delay = 0,
}) => {
  const hoverVariants = {
    lift: {
      y: -8,
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
    scale: {
      scale: 1.05,
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
    shadow: {
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
    glow: {
      boxShadow: '0 0 20px rgba(37, 99, 235, 0.6)',
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
  };

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
  };

  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const animationVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay,
        ease: 'easeOut',
      },
    },
  };

  const cardContent = (
    <div
      className={clsx(
        'bg-white transition-all duration-300',
        border && 'border border-gray-100',
        rounded && 'rounded-lg',
        shadowClasses[shadow],
        paddingClasses[padding],
        gradient && 'bg-linear-to-r from-blue-50 to-teal-50',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );

  if (animate) {
    return (
      <motion.div
        variants={animationVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        whileHover={hover ? hoverVariants[hoverEffect] : undefined}
        onClick={onClick}
      >
        {cardContent}
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={hover ? hoverVariants[hoverEffect] : undefined}
      className="w-full"
      onClick={onClick}
    >
      {cardContent}
    </motion.div>
  );
};

