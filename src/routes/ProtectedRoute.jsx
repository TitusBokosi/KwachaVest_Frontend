import { Navigate, Outlet } from 'react-router-dom';

import { useAuthStore } from '@/features/auth/stores/authStore';
import logoDark from '@/assets/logo-dark.svg';

function ProtectedRoute() {
  const { user, accessToken, isBootstrapping } = useAuthStore();

  if (isBootstrapping) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-50/80 backdrop-blur-sm transition-opacity duration-500">
        <div className="p-10 bg-white rounded-full shadow-lg shadow-gray-200/50  animate-bounce duration-1000">
          <img
            src={logoDark}
            alt="Logo"
            className="w-16 h-16 object-contain animate-pulse"
          />
        </div>
      </div>
    );
  }

  if (!user || !accessToken) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
