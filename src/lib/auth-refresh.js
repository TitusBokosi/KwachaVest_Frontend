import axios from 'axios';

import { useAuthStore } from '@/features/auth/stores/authStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

let refreshPromise = null;

export function getCsrfTokenFromCookie() {
  const match = document.cookie.match(/(?:^|;\s*)csrfToken=([^;]*)/);

  return match ? decodeURIComponent(match[1]) : null;
}

async function fetchCurrentUser(accessToken) {
  const response = await axios.get(`${API_BASE_URL}/users/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    withCredentials: true,
  });

  return response.data.data;
}

export async function performSilentRefresh() {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const csrfToken = getCsrfTokenFromCookie();

      const response = await axios.post(
        `${API_BASE_URL}/auth/refresh`,
        {},
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json',
            ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}),
          },
        },
      );

      const { accessToken, user } = response.data.data;

      useAuthStore.getState().setAccessToken(accessToken);

      if (user) {
        useAuthStore.getState().setUser(user);
        return { accessToken, user };
      }

      const currentUser = await fetchCurrentUser(accessToken);
      useAuthStore.getState().setUser(currentUser);

      return { accessToken, user: currentUser };
    })().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

export async function bootstrapAuthSession() {
  try {
    await performSilentRefresh();
  } catch {
    const { accessToken } = useAuthStore.getState();

    if (!accessToken) {
      useAuthStore.getState().clearAuth();
    }
  } finally {
    useAuthStore.getState().finishBootstrap();
  }
}
