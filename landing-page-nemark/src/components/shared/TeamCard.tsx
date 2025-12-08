/**
 * Reusable team member card component
 */

import React from 'react';
import Image from 'next/image';
import { TwitterOutlined, FacebookOutlined, InstagramOutlined, LinkedinOutlined } from '@ant-design/icons';
import { Card } from './Card';
import { Text } from './Text';
import type { TeamMember } from '@/types/team';

interface TeamCardProps {
  member: TeamMember;
  className?: string;
}

const SocialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  twitter: TwitterOutlined,
  facebook: FacebookOutlined,
  instagram: InstagramOutlined,
  linkedin: LinkedinOutlined,
};

export const TeamCard: React.FC<TeamCardProps> = ({ member, className = '' }) => {
  const getImageSrc = (avatar: string): string => {
    if (typeof avatar === 'string') return avatar;
    if (typeof avatar === 'object' && avatar !== null && 'src' in avatar) {
      return (avatar as { src: string }).src;
    }
    return '';
  };

  const imageSrc = getImageSrc(member.avatar);
  const social = member.social || {};

  return (
    <Card hover hoverEffect="shadow" padding="md" className={`flex flex-col sm:flex-row items-start gap-6 h-full ${className}`}>
      <div className="w-32 h-32 relative shrink-0 rounded-full overflow-hidden border-4 border-white shadow-md">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={member.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>
      <div className="flex-1 flex flex-col">
        <Text variant="h4" weight="bold" className="mb-1">
          {member.name}
        </Text>
        <Text
          variant="small"
          gradient={!member.positionColor}
          weight="medium"
          className="mb-3 block"
          customColor={member.positionColor}
        >
          {member.position}
        </Text>
        <Text variant="small" color="secondary" className="mb-4 leading-relaxed flex-1">
          {member.bio}
        </Text>
        <div className="flex gap-3">
          {Object.entries(social).map(([key, url]) => {
            if (!url || url === '#') return null;
            const IconComponent = SocialIconMap[key];
            if (!IconComponent) return null;

            const isExternal = !url.startsWith('#') && !url.startsWith('tel:') && !url.startsWith('mailto:');

            return (
              <a
                key={key}
                href={url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="text-gray-400 hover:text-blue-500 transition-colors"
              >
                <IconComponent className="text-lg" />
              </a>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

