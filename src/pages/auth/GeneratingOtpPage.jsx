import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { authApi } from '@/features/auth/api/authApi';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function GeneratingOtpPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get('email');

  const { data } = useQuery({
    queryKey: ['otpStatus', email],
    queryFn: () => authApi.otpStatus(email),
    enabled: !!email,
    refetchInterval: 2000,
  });

  const [attempts, setAttempts] = useState(0);
  const [cooldown, setCooldown] = useState(0);

  const resendMutation = useMutation({
    mutationFn: () => authApi.resendSignupOtp(email),
    onSuccess: () => {
      setAttempts((a) => a + 1);
      // exponential backoff: 2^attempts * 5 seconds
      const next = Math.min(5 * Math.pow(2, attempts), 300); // cap 5 minutes
      setCooldown(next);
      const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
      setTimeout(() => clearInterval(t), (next + 1) * 1000);
    },
  });

  useEffect(() => {
    if (data?.data?.exists) {
      navigate(`/auth/register?email=${encodeURIComponent(email)}`, {
        replace: true,
      });
    }
  }, [data, email, navigate]);

  const handleResend = async () => {
    if (!email || resendMutation.isLoading || cooldown > 0) return;
    try {
      await resendMutation.mutateAsync();
    } catch (err) {
      // errors surfaced by api-client toast
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold">Generating verification code</h1>
      <p className="text-sm text-muted-foreground mt-2 text-center">
        We are generating a verification code and sending it to {email}. Please
        wait...
      </p>
      <div className="mt-4">
        <Button
          variant="outline"
          onClick={handleResend}
          disabled={resendMutation.isLoading || cooldown > 0}
        >
          {resendMutation.isLoading
            ? 'Resending...'
            : cooldown > 0
              ? `Resend available in ${cooldown}s`
              : 'Resend verification code'}
        </Button>
      </div>
    </div>
  );
}
