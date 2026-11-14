import apiClient from '@/lib/api-client';

export async function getMobileMoneyOperators() {
  const response = await apiClient.get('/payments/mobile-money-operators');
  return response.data;
}

export async function getSavedPaymentMethods(params = {}) {
  const response = await apiClient.get('/payments/saved-methods', { params });
  return response.data;
}

export async function deleteSavedPaymentMethod(id) {
  const response = await apiClient.delete(`/payments/saved-methods/${id}`);
  return response.data;
}

export async function initiateMobileMoneyDeposit(payload) {
  const response = await apiClient.post(
    '/payments/deposits/mobile-money',
    payload
  );

  return response.data;
}

export async function initiateMobileMoneyWithdrawal(payload) {
  const response = await apiClient.post(
    '/payments/withdrawals/mobile-money',
    payload
  );

  return response.data;
}

export async function initiateHostedCheckoutDeposit(payload) {
  const response = await apiClient.post(
    '/payments/deposits/checkout',
    payload
  );

  return response.data;
}

export async function getPaymentTransactionStatus(id) {
  const response = await apiClient.get(`/payments/deposits/${id}`);
  return response.data;
}