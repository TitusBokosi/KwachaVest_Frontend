import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

import { authApi } from '../api/authApi';
import { useAuthStore } from '../stores/authStore';

export function useLogout() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.logout,

    onSettled: () => {
      clearAuth();
      navigate('/auth/login', { replace: true });
      toast.success('Logged out successfully');
    },
  });
}
