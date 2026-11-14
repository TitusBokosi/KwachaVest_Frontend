import { useEffect } from 'react';

import { bootstrapAuthSession, performSilentRefresh } from '@/lib/auth-refresh';
import { useAuthStore } from '@/features/auth/stores/authStore';
import { handleSessionExpired } from '@/lib/session-expired';

export function AuthBootstrap({ children }) {
  useEffect(() => {
    bootstrapAuthSession();

    const refreshIfLoggedIn = async () => {
      const { user, accessToken } = useAuthStore.getState();
      if (user && accessToken) {
        try {
          await performSilentRefresh();
        } catch {
          handleSessionExpired();
        }
      }
    };

    const intervalId = window.setInterval(refreshIfLoggedIn, 5 * 60 * 1000);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshIfLoggedIn();
      }
    };

    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return children;
}
