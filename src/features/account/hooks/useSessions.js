import { useQuery } from '@tanstack/react-query';

import { authApi } from '@/features/auth/api/authApi';

export function useSessions(page = 1, pageSize = 20) {
  return useQuery({
    queryKey: ['auth', 'sessions', page, pageSize],
    queryFn: () => authApi.getSessions({ page, pageSize }),
  });
}
