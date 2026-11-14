// src/app/router.jsx

import { createBrowserRouter } from 'react-router-dom';

import AppLayout from '@/layouts/AppLayout';
import AuthLayout from '@/layouts/AuthLayout';
import { Navigate } from 'react-router-dom';

import ProtectedRoute from '@/routes/ProtectedRoute';
import AdminRoute from '@/routes/AdminRoute';

import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '@/pages/auth/ResetPasswordPage';
import VerifyEmailPage from '@/pages/auth/VerifyEmailPage';
import VerifyPasswordResetOtpPage from '@/pages/auth/VerifyPasswordResetOtpPage';

import DashboardPage from '@/pages/dashboard/DashboardPage';
import DashboardHomePage from '@/features/dashboard/DashboardHomePage';

import SavingsListPage from '@/pages/savings/SavingsListPage';
import CreateSavingsPage from '@/pages/savings/CreateSavingsPage';
import SavingsDetailPage from '@/pages/savings/SavingsDetailPage';

import DepositPage from '@/pages/payments/DepositPage';
import WithdrawPage from '@/pages/payments/WithdrawPage';
import SavedMethodsPage from '@/pages/payments/SavedMethodsPage';

import TransactionsPage from '@/pages/transactions/TransactionsPage';
import TransactionDetailPage from '@/pages/transactions/TransactionDetailPage';

import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminUsersPage from '@/pages/admin/AdminUsersPage';
import AdminSavingsPage from '@/pages/admin/AdminSavingsPage';
import AdminAuditLogsPage from '@/pages/admin/AdminAuditLogsPage';
import AdminSavingsDetailPage from '@/pages/admin/AdminSavingsDetailPage';

import AccountLayout, {
  AccountIndexRedirect,
} from '@/pages/account/AccountLayout';
import ProfilePage from '@/pages/account/ProfilePage';
import ChangePasswordPage from '@/pages/account/ChangePasswordPage';
import SessionsPage from '@/pages/account/SessionsPage';

export const router = createBrowserRouter([
  // ---------------------------------------------------------------------------
  // Public routes
  // ---------------------------------------------------------------------------
  {
    element: <AuthLayout />,
    children: [
      {
        path: '/auth/login',
        element: <LoginPage />,
      },
      {
        path: '/auth/register',
        element: <RegisterPage />,
      },
      {
        path: '/auth/forgot-password',
        element: <ForgotPasswordPage />,
      },
      {
        path: '/auth/reset-password',
        element: <ResetPasswordPage />,
      },
      {
        path: '/auth/reset-password/verify',
        element: <VerifyPasswordResetOtpPage />,
      },
      {
        path: '/auth/verify-email',
        element: <VerifyEmailPage />,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Protected application routes
  // ---------------------------------------------------------------------------
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: '/',
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: '/dashboard',
            element: <DashboardPage />,
            children: [
              // /dashboard
              {
                index: true,
                element: <DashboardHomePage />,
              },

              // /dashboard/savings
              {
                path: 'savings',
                element: <SavingsListPage />,
              },

              // /dashboard/savings/create
              {
                path: 'savings/create',
                element: <CreateSavingsPage />,
              },

              // /dashboard/savings/:id
              {
                path: 'savings/:id',
                element: <SavingsDetailPage />,
              },

              // /dashboard/savings/:id/deposit
              {
                path: 'savings/:id/deposit',
                element: <DepositPage />,
              },

              // /dashboard/savings/:id/withdraw
              {
                path: 'savings/:id/withdraw',
                element: <WithdrawPage />,
              },

              // /dashboard/payments/saved-methods
              {
                path: 'payments/saved-methods',
                element: <SavedMethodsPage />,
              },

              // /dashboard/transactions
              {
                path: 'transactions',
                element: <TransactionsPage />,
              },

              // /dashboard/transactions/:id
              {
                path: 'transactions/:id',
                element: <TransactionDetailPage />,
              },
              {
                path: 'account',
                element: <AccountLayout />,
                children: [
                  {
                    index: true,
                    element: <AccountIndexRedirect />,
                  },
                  {
                    path: 'profile',
                    element: <ProfilePage />,
                  },
                  {
                    path: 'change-password',
                    element: <ChangePasswordPage />,
                  },
                  {
                    path: 'sessions',
                    element: <SessionsPage />,
                  },
                ],
              },

              {
                element: <AdminRoute />,
                children: [
                  {
                    path: 'admin',
                    element: <AdminDashboardPage />,
                  },
                  {
                    path: 'admin/users',
                    element: <AdminUsersPage />,
                  },
                  {
                    path: 'admin/savings',
                    element: <AdminSavingsPage />,
                  },
                  {
                    path: 'admin/logs',
                    element: <AdminAuditLogsPage />,
                  },
                  {
                    path: 'admin/savings/:id',
                    element: <AdminSavingsDetailPage />,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);
