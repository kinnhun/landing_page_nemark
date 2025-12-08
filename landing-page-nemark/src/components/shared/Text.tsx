/**
 * Reusable text/typography components
 */

import React, { ReactNode } from 'react';
import clsx from 'clsx';

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'small' | 'caption';
type TextColor = 'default' | 'primary' | 'secondary' | 'muted' | 'gradient' | 'custom';
type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold';

interface TextProps {
  children: ReactNode;
  variant?: TextVariant;
  color?: TextColor;
  weight?: TextWeight;
  className?: string;
  customColor?: string;
  gradient?: boolean;
  uppercase?: boolean;
  align?: 'left' | 'center' | 'right';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  color = 'default',
  weight = 'normal',
  className = '',
  customColor,
  gradient = false,
  uppercase = false,
  align,
  as,
}) => {
  const variantClasses = {
    h1: 'text-4xl',
    h2: 'text-3xl',
    h3: 'text-2xl',
    h4: 'text-xl',
    h5: 'text-lg',
    h6: 'text-base',
    body: 'text-base',
    small: 'text-sm',
    caption: 'text-xs',
  };

  const colorClasses = {
    default: 'text-gray-800',
    primary: 'text-blue-600',
    secondary: 'text-gray-600',
    muted: 'text-gray-500',
    gradient: 'text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-teal-500',
    custom: '',
  };

  const weightClasses = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  };

  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  const classes = clsx(
    variantClasses[variant],
    color === 'custom' ? '' : colorClasses[color],
    weightClasses[weight],
    gradient && 'text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-teal-500',
    uppercase && 'uppercase',
    align && alignClasses[align],
    className
  );

  const style = customColor ? { color: customColor } : undefined;

  // Determine the HTML element to use
  const Component = as || (variant.startsWith('h') ? (variant as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') : 'p');

  return (
    <Component className={classes} style={style}>
      {children}
    </Component>
  );
};

