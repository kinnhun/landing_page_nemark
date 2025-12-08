/**
 * Reusable contact info card component
 */

import React from 'react';
import { EnvironmentOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';
import { Card } from './Card';
import { Text } from './Text';
import { IconContainer } from './IconContainer';
import type { ContactInfo } from '@/types/contact';

interface ContactInfoCardProps {
  info: ContactInfo;
  className?: string;
}

const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  address: EnvironmentOutlined,
  phone: PhoneOutlined,
  email: MailOutlined,
};

export const ContactInfoCard: React.FC<ContactInfoCardProps> = ({ info, className = '' }) => {
  const IconComponent = IconMap[info.type] || EnvironmentOutlined;
  const isExternal = info.link && !info.link.startsWith('#') && !info.link.startsWith('tel:') && !info.link.startsWith('mailto:');

  return (
    <Card hover hoverEffect="shadow" padding="md" className={`flex items-start gap-4 ${className}`}>
      <IconContainer
        icon={<IconComponent />}
        size="md"
        variant="gradient"
        color="white"
      />
      <div className="flex-1">
        <Text variant="h5" weight="bold" className="mb-1">
          {info.label}
        </Text>
        {info.link ? (
          <a
            href={info.link}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="text-gray-600 text-sm hover:text-blue-500 transition-colors"
          >
            {info.value}
          </a>
        ) : (
          <Text variant="small" color="secondary">
            {info.value}
          </Text>
        )}
      </div>
    </Card>
  );
};

