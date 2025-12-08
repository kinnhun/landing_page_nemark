import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost } from '@/utils/api';
import type { PricingSettings } from '@/types/pricing';

const QUERY_KEYS = {
  pricingSettings: ['settings', 'pricing'] as const,
};

export const usePricingSettings = () => {
  return useQuery({
    queryKey: QUERY_KEYS.pricingSettings,
    queryFn: () => apiGet<PricingSettings>('/api/settings/pricing'),
    staleTime: 1000 * 60 * 2,
  });
};

export const useUpdatePricingSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: PricingSettings) =>
      apiPost<PricingSettings>('/api/settings/pricing', settings),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.pricingSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.pricingSettings });
    },
  });
};

export const useResetPricingSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiPost<PricingSettings>('/api/settings/pricing/reset', {}),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.pricingSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.pricingSettings });
    },
  });
};

