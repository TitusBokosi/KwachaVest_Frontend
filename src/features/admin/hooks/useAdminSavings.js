import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  getAdminSavingsAccounts,
  getAdminSavingsAccountById,
  freezeSavingsAccount,
  unfreezeSavingsAccount,
} from '../api/adminApi';

// ---------------------------------------------------------------------------
// List savings accounts
// ---------------------------------------------------------------------------

export function useAdminSavingsAccounts(params = {}) {
  return useQuery({
    queryKey: ['admin', 'savings-accounts', params],
    queryFn: () => getAdminSavingsAccounts(params),
    placeholderData: (previousData) => previousData,
  });
}

// ---------------------------------------------------------------------------
// Savings account detail
// ---------------------------------------------------------------------------

export function useAdminSavingsAccount(id) {
  return useQuery({
    queryKey: ['admin', 'savings-account', id],
    queryFn: () => getAdminSavingsAccountById(id),
    enabled: Boolean(id),
  });
}

// ---------------------------------------------------------------------------
// Freeze
// ---------------------------------------------------------------------------

export function useFreezeSavingsAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reason }) =>
      freezeSavingsAccount(id, reason),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['admin', 'savings-accounts'],
      });

      queryClient.invalidateQueries({
        queryKey: ['admin', 'savings-account', variables.id],
      });

      queryClient.invalidateQueries({
        queryKey: ['admin', 'dashboard-stats'],
      });

      queryClient.invalidateQueries({
        queryKey: ['admin', 'audit-logs'],
      });
    },
  });
}

// ---------------------------------------------------------------------------
// Unfreeze
// ---------------------------------------------------------------------------

export function useUnfreezeSavingsAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => unfreezeSavingsAccount(id),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ['admin', 'savings-accounts'],
      });

      queryClient.invalidateQueries({
        queryKey: ['admin', 'savings-account', id],
      });

      queryClient.invalidateQueries({
        queryKey: ['admin', 'dashboard-stats'],
      });

      queryClient.invalidateQueries({
        queryKey: ['admin', 'audit-logs'],
      });
    },
  });
}