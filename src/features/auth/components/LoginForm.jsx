import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';

import { loginSchema } from '@/features/auth/schemas/authSchemas';
import { useLogin } from '@/features/auth/hooks/useLogin';
import { PasswordInput } from '@/components/common/PasswordInput';
import { authFlowStorage } from '@/features/auth/utils/authFlowStorage';

export function LoginForm({ className, ...props }) {
  const loginMutation = useLogin();
  const navigate = useNavigate();
  const location = useLocation();
  const [unverifiedEmail, setUnverifiedEmail] = useState('');
  const [verificationRequired, setVerificationRequired] = useState(false);
  const [searchParams] = useSearchParams();
  const sessionExpired = searchParams.get('session') === 'expired';
  const returnTo = searchParams.get('redirect') || '/dashboard';

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const onSubmit = async (values) => {
    try {
      await loginMutation.mutateAsync(values);
      navigate(returnTo || '/dashboard', { replace: true });
    } catch (error) {
      const response = error.response?.data;
      const needsVerification = /verify your email/i.test(
        response?.message || '',
      );
      setVerificationRequired(needsVerification);
      setUnverifiedEmail(
        needsVerification && values.identifier.includes('@')
          ? values.identifier.trim()
          : '',
      );

      setError('root', {
        message: response?.message || 'Unable to sign in. Please try again.',
      });
    }
  };

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <div className="flex flex-col gap-8 text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Login to KwachaVest</CardTitle>
        </CardHeader>

        <CardContent>
          {sessionExpired && (
            <p className="mb-4 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-900 dark:text-amber-100">
              Your session has expired. Please sign in again.
            </p>
          )}

          {location.state?.registrationSuccess && (
            <p className="mb-4 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-800 dark:text-emerald-200">
              Your email is verified. Sign in to continue.
            </p>
          )}

          {location.state?.verificationRequired && (
            <p className="mb-4 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-900 dark:text-amber-100">
              Verify your email before signing in.{' '}
              <button
                type="button"
                className="underline"
                onClick={() => {
                  if (location.state.email) {
                    authFlowStorage.setVerificationEmail(location.state.email);
                  }
                  navigate('/auth/verify-email');
                }}
              >
                Verify email
              </button>
            </p>
          )}

          {errors.root && (
            <p className="mb-4 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {errors.root.message}
            </p>
          )}

          {verificationRequired && (
            <p className="mb-4 text-sm text-amber-900 dark:text-amber-100">
              <button
                type="button"
                className="underline"
                onClick={() => {
                  if (unverifiedEmail) {
                    authFlowStorage.setVerificationEmail(unverifiedEmail);
                  }
                  navigate('/auth/verify-email');
                }}
              >
                Verify your email address
              </button>
            </p>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              {errors.identifier && (
                <p className="text-sm text-destructive">
                  {errors.identifier.message}
                </p>
              )}
              <Field>
                <FieldLabel htmlFor="identifier">
                  Email or Phone Number
                </FieldLabel>

                <Input
                  id="identifier"
                  placeholder="example@email.com"
                  {...register('identifier')}
                />
              </Field>

              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>

                  <a
                    href="/auth/forgot-password"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>

                <PasswordInput
                  id="password"
                  autoComplete="current-password"
                  {...register('password')}
                />
              </Field>

              <Field>
                <Button type="submit" disabled={loginMutation.isPending}>
                  {loginMutation.isPending ? 'Logging in...' : 'Login'}
                </Button>

                <FieldDescription className="text-center">
                  Don't have an account?{' '}
                  <a href="/auth/register" className="underline">
                    Sign up
                  </a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </div>
    </div>
  );
}
