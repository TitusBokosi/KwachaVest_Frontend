import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

import { authApi } from '@/features/auth/api/authApi';
import { useAuthStore } from '@/features/auth/stores/authStore';

export function useLogoutAllDevices() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.logoutAll,

    onSuccess: () => {
      clearAuth();
      navigate('/auth/login', { replace: true });
    },
  });
}
