import React from 'react';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { Text, LinkButton, LoadingSpinner } from '@/components/shared';
import { useCtaSettings } from '@/hooks/api';

const CallToAction = () => {
  const { data: settings, isLoading } = useCtaSettings();

  if (isLoading) {
    return (
      <section id="call-to-action" className="py-20 scroll-mt-20">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (!settings) return null;

  const backgroundStyle: React.CSSProperties = {
    background: settings.background.type === 'gradient'
      ? `linear-gradient(to right, ${settings.background.gradientFrom}, ${settings.background.gradientTo})`
      : settings.background.gradientFrom,
    opacity: settings.background.opacity
  };

  return (
    <section
      id="call-to-action"
      className="relative py-20 text-white overflow-hidden scroll-mt-20"
      style={backgroundStyle}
    >
      {settings.backgroundImage && (
        <Image
          src={settings.backgroundImage}
          alt="Call To Action"
          fill
          className="object-cover z-0 mix-blend-overlay"
          style={{ opacity: settings.overlay.enabled ? settings.overlay.opacity : 0 }}
        />
      )}

      <div className="container mx-auto px-4 relative z-10">
        <Reveal width="100%">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
            <div className="text-center xl:text-left xl:w-3/4">
              <Text variant="h2" weight="bold" className="mb-4 text-white">
                {settings.title}
              </Text>
              <Text variant="body" className="text-lg text-white/90">
                {settings.description}
              </Text>
            </div>

            {settings.button.visible && (
              <div className="xl:w-1/4 text-center">
                <LinkButton
                  href={settings.button.link}
                  variant="primary"
                  size="lg"
                  className="uppercase tracking-wider"
                  style={{
                    backgroundColor: settings.button.backgroundColor,
                    color: settings.button.textColor,
                  }}
                >
                  {settings.button.label}
                </LinkButton>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CallToAction;
