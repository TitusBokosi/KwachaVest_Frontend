import { cn } from '@/lib/utils';

import {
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

import { forgotPasswordSchema } from '@/features/auth/schemas/authSchemas';
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';
import { Link, useNavigate } from 'react-router-dom';

export function ForgotPasswordForm({ className, ...props }) {
  const forgotPasswordMutation = useForgotPassword();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (values) => {
    await forgotPasswordMutation.mutateAsync(values);
    navigate(`/auth/reset-password?email=${encodeURIComponent(values.email)}`);
  };

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <div className="flex flex-col gap-8">
        <CardHeader>
          <CardTitle>Forgot Password</CardTitle>

          <CardDescription>
            Enter your email address and we will send you a six-digit reset
            code.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email address</FieldLabel>

                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  autoComplete="email"
                  {...register('email')}
                />

                {errors.email && (
                  <p className="text-sm text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </Field>

              <p className="text-center text-sm text-muted-foreground">
                Remembered it?{' '}
                <Link to="/auth/login" className="underline">
                  Back to login
                </Link>
              </p>

              <Field>
                <Button
                  type="submit"
                  disabled={forgotPasswordMutation.isPending}
                >
                  {forgotPasswordMutation.isPending
                    ? 'Sending...'
                    : 'Send Reset Code'}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </div>
    </div>
  );
}
