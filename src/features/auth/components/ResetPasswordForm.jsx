import { cn } from '@/lib/utils';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { resetPasswordSchema } from '@/features/auth/schemas/authSchemas';
import { useResetPassword } from '@/features/auth/hooks/useForgotPassword';

export function ResetPasswordForm({ className, ...props }) {
  const resetMutation = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = (values) => {
    resetMutation.mutate(values);
  };

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>

          <CardDescription>
            Enter the OTP sent to you and create a new password
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field>
                <FieldLabel>Email or Phone Number</FieldLabel>

                <Input {...register('identifier')} />
              </Field>

              <Field>
                <FieldLabel>OTP</FieldLabel>

                <Input {...register('otp')} />
              </Field>

              <Field>
                <FieldLabel>New Password</FieldLabel>

                <Input type="password" {...register('newPassword')} />
              </Field>

              <Field>
                <FieldLabel>Confirm Password</FieldLabel>

                <Input type="password" {...register('confirmNewPassword')} />
              </Field>

              <Button type="submit" disabled={resetMutation.isPending}>
                {resetMutation.isPending ? 'Resetting...' : 'Reset Password'}
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
