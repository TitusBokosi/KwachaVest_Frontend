import apiClient from '@/lib/api-client';
import { getPaginatedData } from '@/lib/pagination';

export const savingsApi = {
  getSavingsAccounts: async (params = {}) => {
    const response = await apiClient.get('/savings', {
      params,
    });

    return response.data;
  },

  getAllSavingsAccounts: async () => {
    const accounts = [];
    let page = 1;
    let hasNextPage = true;
    while (hasNextPage) {
      const response = await apiClient.get('/savings', {
        params: { page, pageSize: 100 },
      });
      const result = getPaginatedData(response.data);
      if (!Number.isInteger(result.totalPages)) {
        throw new Error('Invalid paginated savings response');
      }

      accounts.push(...result.items);
      hasNextPage = page < result.totalPages;
      page += 1;
    }

    return accounts;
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
