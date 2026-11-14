import apiClient from '@/lib/api-client';

export const authApi = {
  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials);

    return response.data;
  },

  register: async (userData) => {
    const response = await apiClient.post('/users/register', userData);

    return response.data;
  },

  verifyEmail: async (data) => {
    const response = await apiClient.post('/auth/verify-email', data);

    return response.data;
  },

  resendVerification: async (data) => {
    const response = await apiClient.post('/auth/resend-verification', data);

    return response.data;
  },

  forgotPassword: async (data) => {
    const response = await apiClient.post('/auth/forgot-password', data);

    return response.data;
  },

  resetPassword: async (data) => {
    const response = await apiClient.post('/auth/reset-password', data);

    return response.data;
  },

  verifyPasswordResetOtp: async (data) => {
    const response = await apiClient.post('/auth/verify-reset-otp', data);

    return response.data;
  },

  logout: async () => {
    const response = await apiClient.post('/auth/logout');

    return response.data;
  },

  logoutAll: async () => {
    const response = await apiClient.post('/auth/logout-all');

    return response.data;
  },

  getSessions: async (params = {}) => {
    const response = await apiClient.get('/auth/sessions', { params });

    return response.data;
  },
};
