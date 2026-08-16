import { useQuery } from '@tanstack/react-query';

import { getDashboardStats } from '../api/adminApi';

export function useDashboardStats() {
  return useQuery({
    queryKey: ['admin', 'dashboard-stats'],
    queryFn: getDashboardStats,
  });
}