import apiClient from '@/lib/api-client';

export const authApi = {
  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials);

    return response.data;
  },

  googleLogin: async (idToken) => {
    const response = await apiClient.post('/auth/google', { idToken });

    return response.data;
  },

  register: async (userData) => {
    const response = await apiClient.post('/users/register', userData);

    return response.data;
  },

  otpStatus: async (email) => {
    const response = await apiClient.get('/auth/otp-status', {
      params: { email },
    });
    return response.data;
  },

  forgotPassword: async (data) => {
    const response = await apiClient.post('/auth/forgot-password', data);

    return response.data;
  },

  verifyResetOtp: async (data) => {
    const response = await apiClient.post('/auth/verify-reset-otp', data);

    return response.data;
  },

  verifySignupOtp: async (data) => {
    const response = await apiClient.post('/auth/verify-signup-otp', data);

    return response.data;
  },

  googleLogin: async (idToken) => {
    const response = await apiClient.post('/auth/google', { idToken });
    return response.data;
  },

  resendSignupOtp: async (email) => {
    const response = await apiClient.post('/auth/resend-signup-otp', { email });
    return response.data;
  },

  resetPassword: async (data) => {
    const response = await apiClient.post('/auth/reset-password', data);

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

  getSessions: async () => {
    const response = await apiClient.get('/auth/sessions');

    return response.data;
  },
};
