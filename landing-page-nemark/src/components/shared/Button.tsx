/**
 * Reusable button component
 */

import React, { ReactNode } from 'react';
import clsx from 'clsx';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  fullWidth?: boolean;
  rounded?: boolean;
  disabled?: boolean;
}

interface ButtonProps extends BaseButtonProps {
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

interface LinkButtonProps extends BaseButtonProps {
  href: string;
  target?: string;
  rel?: string;
}

const ButtonBase: React.FC<ButtonProps | LinkButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  fullWidth = false,
  rounded = true,
  disabled = false,
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 hover:shadow-lg',
    outline: 'border border-blue-500 text-blue-500 hover:bg-blue-50 hover:border-blue-600 hover:shadow-md',
    ghost: 'text-blue-600 hover:bg-blue-50',
    gradient: 'bg-linear-to-r from-blue-600 to-teal-500 text-white hover:shadow-xl hover:scale-105 hover:brightness-110',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const baseClasses = clsx(
    'font-medium transition-all duration-300 inline-flex items-center justify-center',
    'transform active:scale-95',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    rounded && 'rounded-full',
    disabled && 'opacity-50 cursor-not-allowed',
    !disabled && 'hover:transition-all hover:duration-300',
    className
  );

  if ('href' in props) {
    const { href, target, rel } = props;
    return (
      <Link href={href} target={target} rel={rel} className={baseClasses}>
        {children}
      </Link>
    );
  }

  const { onClick, type = 'button' } = props as ButtonProps;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {children}
    </button>
  );
};

export const Button: React.FC<ButtonProps> = (props) => <ButtonBase {...props} />;
export const LinkButton: React.FC<LinkButtonProps> = (props) => <ButtonBase {...props} />;

