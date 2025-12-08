import React from 'react';
import { StaggerContainer, StaggerItem } from '@/components/Reveal';
import { SectionHeader, StatCard, Grid, LoadingSpinner } from '@/components/shared';
import { useStatsSettings } from '@/hooks/api';

const Stats = () => {
  const { data: settings, isLoading, error } = useStatsSettings();

  if (isLoading) {
    return (
      <section id="stats" className="py-16 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (error) {
    console.error('Error loading stats:', error);
    return null;
  }

  if (!settings || !settings.stats || settings.stats.length === 0) {
    return null;
  }

  return (
    <section id="stats" className="py-16 bg-gray-50 scroll-mt-20">
      <SectionHeader
        title="Thống Kê"
        description="Những con số ấn tượng về chúng tôi"
      />

      <div className="container mx-auto px-4">
        <StaggerContainer>
          <Grid columns={4} gap="md">
            {settings.stats.map((stat, index) => (
              <StaggerItem key={index}>
                <StatCard value={stat.value} label={stat.label} />
              </StaggerItem>
            ))}
          </Grid>
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Stats;
