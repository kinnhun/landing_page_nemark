/**
 * Reusable icon container component
 */

import React, { ReactNode } from 'react';
import clsx from 'clsx';
import * as Icons from '@ant-design/icons';

interface IconContainerProps {
  icon?: string | ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'rounded' | 'circle' | 'gradient';
  className?: string;
  hover?: boolean;
  color?: 'default' | 'primary' | 'white' | 'gradient';
}

export const IconContainer: React.FC<IconContainerProps> = ({
  icon,
  size = 'md',
  variant = 'default',
  className = '',
  hover = true,
  color = 'default',
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12 text-lg',
    md: 'w-16 h-16 text-2xl',
    lg: 'w-20 h-20 text-3xl',
    xl: 'w-24 h-24 text-4xl',
  };

  const variantClasses = {
    default: '',
    rounded: 'rounded-lg',
    circle: 'rounded-full',
    gradient: 'rounded-full bg-linear-to-r from-blue-500 to-teal-400',
  };

  const colorClasses = {
    default: 'text-blue-500',
    primary: 'text-blue-600',
    white: 'text-white',
    gradient: 'text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-teal-500',
  };

  const hoverClasses = hover
    ? 'transition-all duration-300 group-hover:scale-110 group-hover:bg-linear-to-r group-hover:from-blue-600 group-hover:to-teal-500'
    : '';

  // Render icon from string name or ReactNode
  const renderIcon = () => {
    if (typeof icon === 'string') {
      const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[icon];
      if (IconComponent) {
        return <IconComponent className={clsx(colorClasses[color], hover && 'group-hover:text-white transition-colors duration-300')} />;
      }
      return null;
    }
    return icon;
  };

  return (
    <div
      className={clsx(
        'flex items-center justify-center',
        sizeClasses[size],
        variantClasses[variant],
        variant === 'gradient' && 'text-white border-6 border-white shadow-md',
        hoverClasses,
        className
      )}
    >
      {renderIcon()}
    </div>
  );
};

