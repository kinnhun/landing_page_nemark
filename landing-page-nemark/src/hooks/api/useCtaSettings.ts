import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost } from '@/utils/api';
import type { CtaSettings } from '@/types/cta';

const QUERY_KEYS = {
  ctaSettings: ['settings', 'cta'] as const,
};

export const useCtaSettings = () => {
  return useQuery({
    queryKey: QUERY_KEYS.ctaSettings,
    queryFn: () => apiGet<CtaSettings>('/api/settings/cta'),
    staleTime: 1000 * 60 * 2,
  });
};

export const useUpdateCtaSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: CtaSettings) =>
      apiPost<CtaSettings>('/api/settings/cta', settings),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.ctaSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ctaSettings });
    },
  });
};

export const useResetCtaSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiPost<CtaSettings>('/api/settings/cta/reset', {}),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.ctaSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ctaSettings });
    },
  });
};

