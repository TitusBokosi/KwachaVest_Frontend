import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { accountApi } from '../api/accountApi';

export function useChangePassword() {
  return useMutation({
    mutationFn: accountApi.changePassword,

    onSuccess: () => {
      toast.success('Password updated successfully');
    },
  });
}
