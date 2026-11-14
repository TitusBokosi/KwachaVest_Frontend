import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { OtpInput } from '@/components/common/OtpInput';
import { verifyPasswordResetOtpSchema } from '@/features/auth/schemas/authSchemas';
import {
  useForgotPassword,
  useVerifyPasswordResetOtp,
} from '@/features/auth/hooks/useForgotPassword';
import {
  authFlowStorage,
  maskEmail,
} from '@/features/auth/utils/authFlowStorage';
import { useResendCountdown } from '@/hooks/useResendCountdown';

export function VerifyPasswordResetOtpForm() {
  const navigate = useNavigate();
  const email = authFlowStorage.getPasswordResetEmail();
  const verifyOtp = useVerifyPasswordResetOtp();
  const resendOtp = useForgotPassword();
  const { secondsRemaining, startCountdown } = useResendCountdown(15);
  const form = useForm({
    resolver: zodResolver(verifyPasswordResetOtpSchema),
    defaultValues: { otp: '' },
  });
  const { control } = form;
  const otp = useWatch({ control: form.control, name: 'otp' }) || '';
  const { errors } = form.formState;

  if (!email) return <Navigate to="/auth/forgot-password" replace />;

  const onSubmit = async ({ otp: code }) => {
    const response = await verifyOtp.mutateAsync({ email, otp: code });
    authFlowStorage.setPasswordResetToken(response.data.resetToken);
    navigate('/auth/reset-password', { replace: true });
  };

  const resendCode = async () => {
    if (secondsRemaining > 0) return;
    try {
      await resendOtp.mutateAsync({ email });
    } catch (error) {
      if (error.response?.status === 429) startCountdown();
      throw error;
    }
    form.setValue('otp', '');
    form.clearErrors('otp');
    startCountdown();
  };

  return (
    <div className="flex flex-col gap-6">
      <CardHeader>
        <CardTitle>Verify your reset code</CardTitle>
        <CardDescription>
          Enter the six-digit code sent to {maskEmail(email)}. It expires after
          10 minutes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="reset-otp-1">Verification code</FieldLabel>
              <Controller
                control={control}
                name="otp"
                render={({ field }) => (
                  <OtpInput
                    id="reset-otp"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                )}
              />
              {errors.otp && (
                <p className="text-sm text-destructive">{errors.otp.message}</p>
              )}
            </Field>
            <Button
              type="submit"
              disabled={verifyOtp.isPending || otp.length !== 6}
            >
              {verifyOtp.isPending ? 'Verifying...' : 'Verify code'}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={resendOtp.isPending || secondsRemaining > 0}
              onClick={resendCode}
            >
              {resendOtp.isPending
                ? 'Sending...'
                : secondsRemaining > 0
                  ? `Resend code in ${secondsRemaining}s`
                  : 'Resend code'}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              <Link to="/auth/forgot-password" className="underline">
                Use a different email
              </Link>
            </p>
          </FieldGroup>
        </form>
      </CardContent>
    </div>
  );
}
