import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  getAdminUsers,
  searchAdminUsers,
  deactivateAdminUser,
  reactivateAdminUser,
  updateAdminUserRole,
} from '../api/adminApi';

export function useAdminUsers(params = {}) {
  return useQuery({
    queryKey: ['admin-users', params],
    queryFn: () => getAdminUsers(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useSearchAdminUsers(params = {}) {
  return useQuery({
    queryKey: ['admin-users-search', params],
    queryFn: () => searchAdminUsers(params),
    enabled: Boolean(params.q?.trim()),
    placeholderData: (previousData) => previousData,
  });
}

export function useAdminUserActions() {
  const queryClient = useQueryClient();

  const invalidateUsers = () => {
    queryClient.invalidateQueries({
      queryKey: ['admin-users'],
    });

    queryClient.invalidateQueries({
      queryKey: ['admin-users-search'],
    });
  };

  const deactivate = useMutation({
    mutationFn: deactivateAdminUser,
    onSuccess: invalidateUsers,
  });

  const reactivate = useMutation({
    mutationFn: reactivateAdminUser,
    onSuccess: invalidateUsers,
  });

  const updateRole = useMutation({
    mutationFn: ({ id, role }) =>
      updateAdminUserRole(id, role),
    onSuccess: invalidateUsers,
  });

  return {
    deactivate,
    reactivate,
    updateRole,
  };
}