import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  resetPasswordSchema,
  verifyResetOtpSchema,
} from '@/features/auth/schemas/authSchemas';
import {
  useResetPassword,
  useVerifyResetOtp,
} from '@/features/auth/hooks/useForgotPassword';

export function ResetPasswordForm({ className, ...props }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [resetToken, setResetToken] = useState(null);
  const verifyMutation = useVerifyResetOtp();
  const resetMutation = useResetPassword();

  const verifyForm = useForm({
    resolver: zodResolver(verifyResetOtpSchema),
    defaultValues: { email: searchParams.get('email') || '', otp: '' },
  });
  const passwordForm = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: '', confirmNewPassword: '' },
  });

  const verifyCode = async (values) => {
    const response = await verifyMutation.mutateAsync(values);
    const token =
      response?.data?.data?.resetToken ?? response?.data?.resetToken;

    if (!token) {
      throw new Error('Reset token missing from server response');
    }

    setResetToken(token);
    toast.success('Code verified. Choose a new password.');
  };

  const savePassword = async (values) => {
    await resetMutation.mutateAsync({ ...values, resetToken });
    navigate('/auth/login', { replace: true });
  };

  const verifyErrors = verifyForm.formState.errors;
  const passwordErrors = passwordForm.formState.errors;

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <div className="flex flex-col gap-5">
        <CardHeader>
          <CardTitle>
            {resetToken ? 'Create a new password' : 'Verify reset code'}
          </CardTitle>
          <CardDescription>
            {resetToken
              ? 'Your new password will sign you out of every device.'
              : 'Enter the six-digit code sent to your email address.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!resetToken ? (
            <form onSubmit={verifyForm.handleSubmit(verifyCode)}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="reset-email">Email address</FieldLabel>
                  <Input
                    id="reset-email"
                    type="email"
                    autoComplete="email"
                    {...verifyForm.register('email')}
                  />
                  {verifyErrors.email && (
                    <p className="text-sm text-destructive">
                      {verifyErrors.email.message}
                    </p>
                  )}
                </Field>
                <Field>
                  <FieldLabel htmlFor="otp">Reset code</FieldLabel>
                  <Input
                    id="otp"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="123456"
                    {...verifyForm.register('otp')}
                  />
                  {verifyErrors.otp && (
                    <p className="text-sm text-destructive">
                      {verifyErrors.otp.message}
                    </p>
                  )}
                </Field>
                <Button type="submit" disabled={verifyMutation.isPending}>
                  {verifyMutation.isPending ? 'Verifying...' : 'Verify code'}
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Need another code?{' '}
                  <Link to="/auth/forgot-password" className="underline">
                    Request one
                  </Link>
                </p>
              </FieldGroup>
            </form>
          ) : (
            <form onSubmit={passwordForm.handleSubmit(savePassword)}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="new-password">New password</FieldLabel>
                  <Input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    {...passwordForm.register('newPassword')}
                  />
                  {passwordErrors.newPassword && (
                    <p className="text-sm text-destructive">
                      {passwordErrors.newPassword.message}
                    </p>
                  )}
                </Field>
                <Field>
                  <FieldLabel htmlFor="confirm-new-password">
                    Confirm new password
                  </FieldLabel>
                  <Input
                    id="confirm-new-password"
                    type="password"
                    autoComplete="new-password"
                    {...passwordForm.register('confirmNewPassword')}
                  />
                  {passwordErrors.confirmNewPassword && (
                    <p className="text-sm text-destructive">
                      {passwordErrors.confirmNewPassword.message}
                    </p>
                  )}
                </Field>
                <Button type="submit" disabled={resetMutation.isPending}>
                  {resetMutation.isPending ? 'Resetting...' : 'Reset password'}
                </Button>
              </FieldGroup>
            </form>
          )}
        </CardContent>
      </div>
    </div>
  );
}
