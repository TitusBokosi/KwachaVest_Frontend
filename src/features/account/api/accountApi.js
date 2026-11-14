import apiClient from '@/lib/api-client';

export const accountApi = {
  getMe: async () => {
    const response = await apiClient.get('/users/me');

    return response.data;
  },

  updateMe: async (data) => {
    const response = await apiClient.patch('/users/me', data);

    return response.data;
  },

  changePassword: async (data) => {
    const response = await apiClient.post('/users/me/change-password', data);

    return response.data;
  },

  requestPasswordChangeOtp: async (data) => {
    const response = await apiClient.post(
      '/users/me/change-password/otp',
      data,
    );

    return response.data;
  },
};
