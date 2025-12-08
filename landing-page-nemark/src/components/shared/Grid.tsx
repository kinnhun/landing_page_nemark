/**
 * Reusable grid layout component
 */

import React, { ReactNode } from 'react';
import clsx from 'clsx';

type GridColumns = 1 | 2 | 3 | 4;

interface GridProps {
  children: ReactNode;
  columns?: GridColumns;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
  responsive?: boolean;
}

export const Grid: React.FC<GridProps> = ({
  children,
  columns = 3,
  gap = 'md',
  className = '',
  responsive = true,
}) => {
  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-8',
    lg: 'gap-12',
  };

  // Responsive grid classes
  const getGridCols = () => {
    if (!responsive) {
      return `grid-cols-${columns}`;
    }

    switch (columns) {
      case 1:
        return 'grid-cols-1';
      case 2:
        return 'grid-cols-1 md:grid-cols-2';
      case 3:
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
      case 4:
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
      default:
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
    }
  };

  return (
    <div className={clsx('grid', getGridCols(), gapClasses[gap], className)}>
      {children}
    </div>
  );
};

