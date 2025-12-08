import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost } from '@/utils/api';
import type { ContactSettings } from '@/types/contact';

const QUERY_KEYS = {
  contactSettings: ['settings', 'contact'] as const,
};

export const useContactSettings = () => {
  return useQuery({
    queryKey: QUERY_KEYS.contactSettings,
    queryFn: () => apiGet<ContactSettings>('/api/settings/contact'),
    staleTime: 1000 * 60 * 2,
  });
};

export const useUpdateContactSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: ContactSettings) =>
      apiPost<ContactSettings>('/api/settings/contact', settings),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.contactSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.contactSettings });
    },
  });
};

export const useResetContactSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiPost<ContactSettings>('/api/settings/contact/reset', {}),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.contactSettings, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.contactSettings });
    },
  });
};

