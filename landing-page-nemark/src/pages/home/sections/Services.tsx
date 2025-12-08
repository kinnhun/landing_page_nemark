import React from 'react';
import { StaggerContainer, StaggerItem } from '@/components/Reveal';
import { SectionHeader, FeatureCard, Grid, LoadingSpinner } from '@/components/shared';
import { useServicesSettings } from '@/hooks/api';

const Services = () => {
  const { data: settings, isLoading, error } = useServicesSettings();

  if (isLoading) {
    return (
      <section id="services" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (error) {
    console.error('Error loading services:', error);
    return null;
  }

  if (!settings || !settings.items || settings.items.length === 0) {
    return null;
  }

  return (
    <section id="services" className="py-16 bg-white scroll-mt-20">
      <SectionHeader
        title={settings.title}
        description={settings.description}
      />

      <div className="container mx-auto px-4">
        <StaggerContainer>
          <Grid columns={3} gap="md">
            {settings.items.map((item, index) => (
              <StaggerItem key={index}>
                <FeatureCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  link={item.link}
                  iconPosition="top"
                />
              </StaggerItem>
            ))}
          </Grid>
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Services;
