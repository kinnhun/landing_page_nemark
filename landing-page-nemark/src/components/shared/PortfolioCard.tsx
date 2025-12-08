/**
 * Reusable portfolio item card component
 */

import React from 'react';
import Image from 'next/image';
import { EyeOutlined, LinkOutlined } from '@ant-design/icons';
import { Card } from './Card';
import { Text } from './Text';
import type { PortfolioItem } from '@/types/portfolio';

interface PortfolioCardProps {
  item: PortfolioItem;
  onPreview?: (imageSrc: string) => void;
  className?: string;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  item,
  onPreview,
  className = '',
}) => {
  const getImageSrc = (img: string | unknown): string => {
    if (typeof img === 'string') return img;
    if (typeof img === 'object' && img !== null && 'src' in img) {
      return (img as { src: string }).src;
    }
    return '';
  };

  const imageSrc = getImageSrc(item.img);

  return (
    <Card hover hoverEffect="shadow" padding="none" className={`group relative overflow-hidden ${className}`}>
      <div className="relative overflow-hidden aspect-[4/3]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button
            onClick={() => onPreview?.(imageSrc)}
            className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-linear-to-r hover:from-blue-600 hover:to-teal-500 transition-all duration-300 border-none cursor-pointer"
          >
            <EyeOutlined className="text-lg" />
          </button>
          {item.link ? (
            <a
              href={item.link}
              target={item.link.startsWith('#') ? undefined : '_blank'}
              rel={item.link.startsWith('#') ? undefined : 'noopener noreferrer'}
              className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-linear-to-r hover:from-blue-600 hover:to-teal-500 transition-all duration-300"
            >
              <LinkOutlined className="text-lg" />
            </a>
          ) : (
            <a
              href={imageSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-linear-to-r hover:from-blue-600 hover:to-teal-500 transition-all duration-300"
            >
              <LinkOutlined className="text-lg" />
            </a>
          )}
        </div>
      </div>
      <div className="p-6 text-center">
        <Text
          variant="h5"
          weight="bold"
          className="mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-blue-600 group-hover:to-teal-500 transition-all duration-300"
        >
          {item.title}
        </Text>
        <Text variant="small" color="secondary">
          {item.desc}
        </Text>
      </div>
    </Card>
  );
};

