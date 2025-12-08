/**
 * Reusable pricing package card component
 */

import React from 'react';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { Card } from './Card';
import { Text } from './Text';
import { LinkButton } from './Button';
import type { PricingPackage } from '@/types/pricing';

interface PricingCardProps {
  pkg: PricingPackage;
  className?: string;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pkg, className = '' }) => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('vi-VN').format(price);
  };

  return (
    <div
      className={`h-full ${className}`}
      style={{
        display: 'flex',
        ...(pkg.popular && pkg.scale ? {
          transform: `scale(${pkg.scale})`,
          zIndex: 10,
          position: 'relative'
        } : {})
      }}
    >
      <Card
        hover={!pkg.popular}
        hoverEffect="shadow"
        padding="lg"
        className={`flex flex-col h-full w-full ${
          pkg.popular ? 'shadow-xl border-2' : ''
        }`}
        style={{
          borderColor: pkg.popular ? (pkg.borderColor || '#2563eb') : undefined,
          minHeight: '100%',
        }}
      >
        {pkg.popular && (
          <div className="absolute top-0 right-0 bg-linear-to-r from-blue-600 to-teal-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg uppercase z-20">
            Phổ Biến
          </div>
        )}

        <div style={{ marginTop: pkg.popular ? 20 : 0, flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Text variant="h3" weight="bold" className="mb-2">
            {pkg.title}
          </Text>
          <Text variant="small" color="secondary" className="mb-6 flex-shrink-0">
            {pkg.description}
          </Text>

          <div className={`text-4xl font-bold mb-6 flex-shrink-0 ${
            pkg.popular
              ? 'bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-teal-500'
              : 'text-blue-500'
          }`}>
            <sup className={pkg.popular ? 'text-xl text-blue-500' : 'text-xl'}>
              {pkg.currency || '₫'}
            </sup>
            {formatPrice(pkg.price)}
            <span className="text-base font-normal text-gray-500">
              {pkg.priceUnit || ' / tháng'}
            </span>
          </div>

          <div className="flex-shrink-0">
            <LinkButton
              href={pkg.buttonLink || '#contact'}
              variant={pkg.popular ? 'gradient' : 'outline'}
              fullWidth
              className="mb-2"
            >
              {pkg.buttonText}
            </LinkButton>

            {pkg.buttonSubtext && (
              <Text variant="caption" color="muted" align="center" className="mb-8 block">
                {pkg.buttonSubtext}
              </Text>
            )}
          </div>

          <ul className="space-y-4 flex-1 mt-auto">
            {(pkg.features || []).map((feature, idx) => (
              <li
                key={feature.id || idx}
                className={`flex items-start text-sm ${
                  feature.included
                    ? 'text-gray-600'
                    : 'text-gray-400 line-through'
                }`}
              >
                <span className="flex-shrink-0 mr-3 mt-0.5">
                  {feature.included ? (
                    <CheckOutlined className="text-green-500" />
                  ) : (
                    <CloseOutlined className="text-gray-300" />
                  )}
                </span>
                <span className="flex-1">{feature.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
};

