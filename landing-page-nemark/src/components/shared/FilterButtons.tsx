/**
 * Reusable filter buttons component
 */

import React from 'react';
import clsx from 'clsx';

interface FilterOption {
  key: string;
  label: string;
}

interface FilterButtonsProps {
  options: FilterOption[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
}

export const FilterButtons: React.FC<FilterButtonsProps> = ({
  options,
  activeKey,
  onChange,
  className = '',
}) => {
  return (
    <div className={clsx('flex justify-center mb-8', className)}>
      <ul className="flex flex-wrap justify-center gap-2 sm:gap-4 list-none p-0 m-0 bg-white rounded-full shadow-sm border border-gray-100 py-2 px-4">
        {options.map((option) => (
          <li
            key={option.key}
            onClick={() => onChange(option.key)}
            className={clsx(
              'cursor-pointer px-4 py-2 text-sm font-medium uppercase transition-all duration-300 rounded-full',
              activeKey === option.key
                ? 'bg-linear-to-r from-blue-600 to-teal-500 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
            )}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

