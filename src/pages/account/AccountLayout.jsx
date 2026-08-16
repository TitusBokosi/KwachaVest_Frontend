import { Navigate, Outlet } from 'react-router-dom';

import { AccountNav } from '@/features/account/components/AccountNav';
import { ROUTES } from '@/constants/Routes';

export default function AccountLayout() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Account</h1>
        <p className="text-sm text-muted-foreground">
          Manage your profile, password, and active sessions.
        </p>
      </div>

      <AccountNav />
      <Outlet />
    </div>
  );
}

export function AccountIndexRedirect() {
  return <Navigate to={ROUTES.ACCOUNT_PROFILE} replace />;
}
