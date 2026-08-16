import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/authApi';

export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.register,

    onSuccess: (response) => {
      console.log(response);
      toast.success('Account created successfully');

      navigate('/auth/login', { replace: true });
    },

    onError: () => {},
  });
}
