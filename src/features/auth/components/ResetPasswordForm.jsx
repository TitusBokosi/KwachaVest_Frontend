import { Navigate, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { PasswordInput } from '@/components/common/PasswordInput';
import { resetPasswordSchema } from '@/features/auth/schemas/authSchemas';
import { useResetPassword } from '@/features/auth/hooks/useForgotPassword';
import { authFlowStorage } from '@/features/auth/utils/authFlowStorage';

export function ResetPasswordForm({ className, ...props }) {
  const navigate = useNavigate();
  const resetMutation = useResetPassword();
  const resetToken = authFlowStorage.getPasswordResetToken();

  const form = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: '',
      confirmNewPassword: '',
    },
  });

  const savePassword = async (values) => {
    await resetMutation.mutateAsync({ ...values, resetToken });
    authFlowStorage.clearPasswordResetToken();
    authFlowStorage.clearPasswordResetEmail();
    navigate('/auth/login', { replace: true });
  };

  const errors = form.formState.errors;
  if (!resetToken) return <Navigate to="/auth/forgot-password" replace />;

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <div className="flex flex-col gap-5">
        <CardHeader>
          <CardTitle>Reset your password</CardTitle>
          <CardDescription>
            Choose a new password. You will be signed out of every device.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(savePassword)}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="new-password">New password</FieldLabel>
                <PasswordInput
                  id="new-password"
                  autoComplete="new-password"
                  {...form.register('newPassword')}
                />
                {errors.newPassword && (
                  <p className="text-sm text-destructive">
                    {errors.newPassword.message}
                  </p>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="confirm-new-password">
                  Confirm new password
                </FieldLabel>
                <PasswordInput
                  id="confirm-new-password"
                  autoComplete="new-password"
                  {...form.register('confirmNewPassword')}
                />
                {errors.confirmNewPassword && (
                  <p className="text-sm text-destructive">
                    {errors.confirmNewPassword.message}
                  </p>
                )}
              </Field>
              <Button type="submit" disabled={resetMutation.isPending}>
                {resetMutation.isPending ? 'Resetting...' : 'Reset password'}
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </div>
    </div>
  );
}
