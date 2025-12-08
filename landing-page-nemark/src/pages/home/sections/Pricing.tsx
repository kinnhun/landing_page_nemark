import React from 'react';
import { StaggerContainer, StaggerItem } from '@/components/Reveal';
import { SectionHeader, PricingCard, Grid, LoadingSpinner, Text } from '@/components/shared';
import { usePricingSettings } from '@/hooks/api';

const Pricing = () => {
  const { data: settings, isLoading } = usePricingSettings();

  if (isLoading) {
    return (
      <section id="pricing" className="py-16 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (!settings || settings.visible === false) {
    return null;
  }

  const packages = (settings.packages || []).filter(pkg => pkg.enabled !== false);
  const columns = (settings.columns || 3) as 1 | 2 | 3 | 4;

  return (
    <section id="pricing" className="py-16 bg-gray-50 scroll-mt-20">
      <SectionHeader
        title={settings.title || 'Bảng Giá Dịch Vụ'}
        description={settings.description}
      />

      <div className="container mx-auto px-4">
        {packages.length > 0 ? (
          <StaggerContainer>
            <Grid columns={columns} gap="md" className="items-stretch">
              {packages.map((pkg) => (
                <StaggerItem key={pkg.id}>
                  <PricingCard pkg={pkg} />
                </StaggerItem>
              ))}
            </Grid>
          </StaggerContainer>
        ) : (
          <div className="text-center py-12">
            <Text color="muted">Chưa có gói dịch vụ nào để hiển thị</Text>
          </div>
        )}
      </div>
    </section>
  );
};

export default Pricing;
