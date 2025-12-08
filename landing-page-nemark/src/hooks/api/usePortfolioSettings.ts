import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost } from '@/utils/api';
import type { PortfolioSettings } from '@/types/portfolio';

const QUERY_KEYS = {
  portfolioSettings: ['settings', 'portfolio'] as const,
};

export const usePortfolioSettings = () => {
  return useQuery({
    queryKey: QUERY_KEYS.portfolioSettings,
    queryFn: () => apiGet<PortfolioSettings>('/api/settings/portfolio'),
    staleTime: 1000 * 60 * 2,
  });
};

export const useUpdatePortfolioSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: PortfolioSettings) =>
      apiPost<PortfolioSettings>('/api/settings/portfolio', settings),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.portfolioSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.portfolioSettings });
    },
  });
};

export const useResetPortfolioSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiPost<PortfolioSettings>('/api/settings/portfolio/reset', {}),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.portfolioSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.portfolioSettings });
    },
  });
};

