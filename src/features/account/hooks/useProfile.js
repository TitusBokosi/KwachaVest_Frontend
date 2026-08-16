import { useQuery } from '@tanstack/react-query';

import { accountApi } from '../api/accountApi';

export function useProfile() {
  return useQuery({
    queryKey: ['account', 'profile'],
    queryFn: accountApi.getMe,
  });
}
