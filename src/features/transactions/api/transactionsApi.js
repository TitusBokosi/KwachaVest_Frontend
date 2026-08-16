import apiClient from "@/lib/api-client"

export const getMyTransactions = async (params = {}) => {
  const response = await apiClient.get('/transactions/me', {
    params,
  });

  return response.data;
};

export const getMyTransactionById = async (id) => {
  const response = await apiClient.get(`/transactions/me/${id}`);

  return response.data;
};