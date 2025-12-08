/**
 * Animated section wrapper with scroll reveal
 */

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fadeIn, slideIn } from '@/utils/animations';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  delay?: number;
  duration?: number;
}

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.6,
}) => {
  const getVariants = () => {
    switch (direction) {
      case 'up':
        return {
          ...slideIn.fromBottom,
          visible: {
            ...slideIn.fromBottom.visible,
            transition: { ...slideIn.fromBottom.visible.transition, delay, duration },
          },
        };
      case 'down':
        return {
          ...slideIn.fromTop,
          visible: {
            ...slideIn.fromTop.visible,
            transition: { ...slideIn.fromTop.visible.transition, delay, duration },
          },
        };
      case 'left':
        return {
          ...slideIn.fromLeft,
          visible: {
            ...slideIn.fromLeft.visible,
            transition: { ...slideIn.fromLeft.visible.transition, delay, duration },
          },
        };
      case 'right':
        return {
          ...slideIn.fromRight,
          visible: {
            ...slideIn.fromRight.visible,
            transition: { ...slideIn.fromRight.visible.transition, delay, duration },
          },
        };
      default:
        return {
          ...fadeIn,
          visible: {
            ...fadeIn.visible,
            transition: { ...fadeIn.visible.transition, delay, duration },
          },
        };
    }
  };

  return (
    <motion.div
      variants={getVariants()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

