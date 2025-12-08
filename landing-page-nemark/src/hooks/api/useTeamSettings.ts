import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost } from '@/utils/api';
import type { TeamSettings } from '@/types/team';

const QUERY_KEYS = {
  teamSettings: ['settings', 'team'] as const,
};

export const useTeamSettings = () => {
  return useQuery({
    queryKey: QUERY_KEYS.teamSettings,
    queryFn: () => apiGet<TeamSettings>('/api/settings/team'),
    staleTime: 1000 * 60 * 2,
  });
};

export const useUpdateTeamSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: TeamSettings) =>
      apiPost<TeamSettings>('/api/settings/team', settings),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.teamSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.teamSettings });
    },
  });
};

export const useResetTeamSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiPost<TeamSettings>('/api/settings/team/reset', {}),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.teamSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.teamSettings });
    },
  });
};

