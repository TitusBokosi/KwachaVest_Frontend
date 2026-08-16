import apiClient from "@/lib/api-client"

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------

export const getDashboardStats = async () => {
  const response = await apiClient.get('/admin/dashboard');
  return response.data;
};

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

export const getAdminUsers = async (params = {}) => {
  const response = await apiClient.get('/admin/users', {
    params,
  });

  return response.data;
};

export const searchAdminUsers = async (params = {}) => {
  const response = await apiClient.get('/admin/users/search', {
    params,
  });

  return response.data;
};

export const getAdminUserById = async (id) => {
  const response = await apiClient.get(`/admin/users/${id}`);
  return response.data;
};

export const deactivateAdminUser = async (id) => {
  const response = await apiClient.patch(
    `/admin/users/${id}/deactivate`,
  );

  return response.data;
};

export const reactivateAdminUser = async (id) => {
  const response = await apiClient.patch(
    `/admin/users/${id}/reactivate`,
  );

  return response.data;
};

export const updateAdminUserRole = async (id, role) => {
  const response = await apiClient.patch(
    `/admin/users/${id}/role`,
    { role },
  );

  return response.data;
};

// ---------------------------------------------------------------------------
// Savings management
// ---------------------------------------------------------------------------

export const getAdminSavingsAccounts = async (params = {}) => {
  const response = await apiClient.get(
    '/admin/savings-accounts',
    {
      params,
    },
  );

  return response.data;
};

export const getAdminSavingsAccountById = async (id) => {
  const response = await apiClient.get(
    `/admin/savings-accounts/${id}`,
  );

  return response.data;
};

export const freezeSavingsAccount = async (id, reason) => {
  const response = await apiClient.patch(
    `/admin/savings-accounts/${id}/freeze`,
    {
      reason,
    },
  );

  return response.data;
};

export const unfreezeSavingsAccount = async (id) => {
  const response = await apiClient.patch(
    `/admin/savings-accounts/${id}/unfreeze`,
  );

  return response.data;
};

// ---------------------------------------------------------------------------
// Audit logs
// ---------------------------------------------------------------------------

export const getAuditLogs = async (params = {}) => {
  const response = await apiClient.get('/admin/audit-logs', {
    params,
  });

  return response.data;
};