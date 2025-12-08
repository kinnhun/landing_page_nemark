/**
 * Reusable feature card component (used in Services, About sections)
 */

import React from 'react';
import { IconContainer } from './IconContainer';
import { Text } from './Text';
import { Card } from './Card';
import clsx from 'clsx';

interface FeatureCardProps {
  icon?: string;
  title: string;
  description: string;
  link?: string;
  iconPosition?: 'top' | 'left';
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  link,
  iconPosition = 'top',
  className = '',
}) => {
  const content = (
    <div className={clsx('group', iconPosition === 'left' && 'flex items-start gap-5', className)}>
      {icon && (
        <div className={clsx(
          iconPosition === 'top' && 'absolute -top-9 left-1/2 -translate-x-1/2',
          iconPosition === 'left' && 'shrink-0'
        )}>
          <IconContainer
            icon={icon}
            size={iconPosition === 'top' ? 'lg' : 'md'}
            variant={iconPosition === 'top' ? 'gradient' : 'default'}
            color={iconPosition === 'left' ? 'default' : 'white'}
          />
        </div>
      )}
      <div className={clsx(
        iconPosition === 'top' && 'mt-4 text-center',
        iconPosition === 'left' && 'flex-1'
      )}>
        {link ? (
          <a href={link} className="block">
            <Text variant="h5" weight="bold" className="mb-2 group-hover:text-blue-600 transition-colors duration-300">
              {title}
            </Text>
          </a>
        ) : (
          <Text variant="h5" weight="bold" className="mb-2 group-hover:text-blue-600 transition-colors duration-300">
            {title}
          </Text>
        )}
        <Text variant="small" color="secondary" className="leading-relaxed">
          {description}
        </Text>
      </div>
    </div>
  );

  if (iconPosition === 'top') {
    return (
      <Card hover hoverEffect="lift" padding="lg" className="relative pt-12">
        {content}
      </Card>
    );
  }

  return (
    <div className="flex items-start mt-8 group">
      <div className="p-3 rounded-full bg-blue-50 mr-5 group-hover:bg-linear-to-r group-hover:from-blue-600 group-hover:to-teal-500 transition-all duration-300">
        {icon && <IconContainer icon={icon} size="md" color="default" />}
      </div>
      <div className="flex-1">
        {content}
      </div>
    </div>
  );
};

