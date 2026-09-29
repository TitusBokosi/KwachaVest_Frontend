import { useAuthStore } from '@/features/auth/stores/authStore';
import { queryClient } from '@/lib/query-client';

let isHandlingSessionExpired = false;

export function handleSessionExpired() {
  if (isHandlingSessionExpired) {
    return;
  }

  isHandlingSessionExpired = true;

  useAuthStore.getState().clearAuth();
  try {
    queryClient.cancelQueries();
    queryClient.clear();
  } catch (_) {
    queryClient.removeQueries();
  }

  const loginPath = '/auth/login?session=expired';

  if (window.location.pathname !== '/auth/login') {
    window.location.assign(loginPath);
  } else {
    isHandlingSessionExpired = false;
  }
}
