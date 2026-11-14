import axios from 'axios';
import { toast } from 'sonner';

import { useAuthStore } from '@/features/auth/stores/authStore';
import { performSilentRefresh } from '@/lib/auth-refresh';
import { handleSessionExpired } from '@/lib/session-expired';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      toast.error('Unable to connect to server. Please try again later.');
      return Promise.reject(error);
    }

    const status = error.response.status;
    if (status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await performSilentRefresh();
        return apiClient(originalRequest);
      } catch {
        handleSessionExpired();
        return Promise.reject(error);
      }
    } else if (status === 401 && originalRequest?._retry) {
      handleSessionExpired();
      return Promise.reject(error);
    }

    switch (status) {
      case 400:
        toast.error(error.response.data?.message || 'Invalid request');
        break;

      case 403:
        toast.error("You don't have permission to perform this action.");
        break;

      case 404:
        toast.error('Requested resource was not found.');
        break;

      case 409:
        break;

      case 429:
        toast.error(
          error.response.data?.message ||
            'Too many requests. Please try again later.',
        );
        break;

      case 500:
        toast.error('Server error. Please try again later.');
        break;

      default:
        if (status !== 401) {
          toast.error('Something went wrong.');
        }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
