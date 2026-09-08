export const ROUTES = {
  DASHBOARD: '/dashboard',

  SAVINGS: '/dashboard/savings',
  CREATE_SAVINGS: '/dashboard/savings/create',

  SAVINGS_DETAIL: (id) => `/dashboard/savings/${id}`,
  DEPOSIT: (id) => `/dashboard/savings/${id}/deposit`,
  WITHDRAW: (id) => `/dashboard/savings/${id}/withdraw`,

  TRANSACTIONS: '/dashboard/transactions',
  TRANSACTION_DETAIL: (id) => `/dashboard/transactions/${id}`,

  SAVED_METHODS: '/dashboard/payments/saved-methods',

  ACCOUNT: '/dashboard/account',
  ACCOUNT_PROFILE: '/dashboard/account/profile',
  ACCOUNT_CHANGE_PASSWORD: '/dashboard/account/change-password',
  ACCOUNT_SESSIONS: '/dashboard/account/sessions',

  // Admin routes
  ADMIN_DASHBOARD: '/dashboard/admin',
  ADMIN_USERS: '/dashboard/admin/users',
  ADMIN_USER_DETAIL: (id) => `/dashboard/admin/users/${id}`,
  ADMIN_SAVINGS: '/dashboard/admin/savings',
  ADMIN_SAVINGS_DETAIL: (id) => `/dashboard/admin/savings/${id}`,
  ADMIN_AUDIT_LOGS: '/dashboard/admin/logs',
};
