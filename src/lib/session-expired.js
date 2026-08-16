import { useAuthStore } from '@/features/auth/stores/authStore';

let isHandlingSessionExpired = false;

export function handleSessionExpired() {
  if (isHandlingSessionExpired) {
    return;
  }

  isHandlingSessionExpired = true;

  useAuthStore.getState().clearAuth();

  const loginPath = '/auth/login?session=expired';

  if (window.location.pathname !== '/auth/login') {
    window.location.assign(loginPath);
  } else {
    isHandlingSessionExpired = false;
  }
}
