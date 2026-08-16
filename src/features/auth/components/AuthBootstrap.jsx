import { useEffect } from 'react';

import { bootstrapAuthSession } from '@/lib/auth-refresh';

export function AuthBootstrap({ children }) {
  useEffect(() => {
    bootstrapAuthSession();
  }, []);

  return children;
}
