/**
 * Reusable section header component
 */

import React from 'react';
import { Reveal } from '../Reveal';

interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  revealDirection?: 'up' | 'down' | 'left' | 'right';
  align?: 'left' | 'center' | 'right';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  className = '',
  titleClassName = '',
  descriptionClassName = '',
  revealDirection = 'up',
  align = 'center',
}) => {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`container mx-auto px-4 mb-12 flex flex-col ${alignClasses[align]} ${className}`}>
      <Reveal direction={revealDirection}>
        <h2 className={`text-3xl font-bold mb-4 uppercase text-gray-800 ${titleClassName}`}>
          {title}
        </h2>
        {description && (
          <p className={`text-gray-600 max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${descriptionClassName}`}>
            {description}
          </p>
        )}
      </Reveal>
    </div>
  );
};

