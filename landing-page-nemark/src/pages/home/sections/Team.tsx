import React from 'react';
import { StaggerContainer, StaggerItem } from '@/components/Reveal';
import { SectionHeader, TeamCard, Grid, LoadingSpinner, Text } from '@/components/shared';
import { useTeamSettings } from '@/hooks/api';

const Team = () => {
  const { data: settings, isLoading } = useTeamSettings();

  if (isLoading) {
    return (
      <section id="team" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (!settings || settings.visible === false) {
    return null;
  }

  const members = (settings.members || []).filter(member => member.enabled !== false);
  const columns = (settings.columns || 2) as 1 | 2;

  return (
    <section id="team" className="py-16 bg-white scroll-mt-20">
      <SectionHeader
        title={settings.title || 'Đội Ngũ Nemark'}
        description={settings.description}
      />

      <div className="container mx-auto px-4">
        {members.length > 0 ? (
          <StaggerContainer>
            <Grid columns={columns} gap="md">
              {members.map((member) => (
                <StaggerItem key={member.id}>
                  <TeamCard member={member} />
                </StaggerItem>
              ))}
            </Grid>
          </StaggerContainer>
        ) : (
          <div className="text-center py-12">
            <Text color="muted">Chưa có thành viên nào để hiển thị</Text>
          </div>
        )}
      </div>
    </section>
  );
};

export default Team;
