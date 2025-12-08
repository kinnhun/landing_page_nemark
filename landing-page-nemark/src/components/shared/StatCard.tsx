/**
 * Reusable stat card component
 */

import React from 'react';
import { Card } from './Card';
import { Text } from './Text';
import Counter from '../Counter';

interface StatCardProps {
  value: number;
  label: string;
  className?: string;
  gradient?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  value,
  label,
  className = '',
  gradient = true,
}) => {
  return (
    <Card
      hover
      hoverEffect="lift"
      padding="lg"
      className={className}
    >
      <div className="text-center">
        <Text
          variant="h1"
          gradient={gradient}
          weight="bold"
          className="mb-2"
        >
          <Counter end={value} />
        </Text>
        <Text variant="body" weight="semibold" color="secondary">
          {label}
        </Text>
      </div>
    </Card>
  );
};

