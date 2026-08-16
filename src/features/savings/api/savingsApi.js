import apiClient from '@/lib/api-client';

export const savingsApi = {
  getSavingsAccounts: async (params = {}) => {
    const response = await apiClient.get('/savings', {
      params,
    });

    return response.data;
  },

  getSavingsAccount: async (id) => {
    const response = await apiClient.get(`/savings/${id}`);

    return response.data;
  },

  createTimeBasedSavings: async (payload) => {
    const response = await apiClient.post('/savings/time-based', payload);

    return response.data;
  },

  createTargetBasedSavings: async (payload) => {
    const response = await apiClient.post('/savings/target-based', payload);

    return response.data;
  },

  updateSavingsName: async ({ id, name }) => {
    const response = await apiClient.patch(`/savings/${id}`, { name });

    return response.data;
  },

  pauseSavings: async (id) => {
    const response = await apiClient.patch(`/savings/${id}/pause`);

    return response.data;
  },

  resumeSavings: async (id) => {
    const response = await apiClient.patch(`/savings/${id}/resume`);

    return response.data;
  },

  cancelSavings: async (id) => {
    const response = await apiClient.patch(`/savings/${id}/cancel`);

    return response.data;
  },
};
