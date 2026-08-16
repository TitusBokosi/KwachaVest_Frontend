import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { useAuthStore } from '@/features/auth/stores/authStore';

import { accountApi } from '../api/accountApi';

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: accountApi.updateMe,

    onSuccess: (response) => {
      setUser(response.data);
      queryClient.setQueryData(['account', 'profile'], response);
      toast.success('Profile updated successfully');
    },
  });
}
