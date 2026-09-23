import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams, useNavigate } from 'react-router-dom';

import { loginSchema } from '@/features/auth/schemas/authSchemas';
import { useGoogleLogin, useLogin } from '@/features/auth/hooks/useLogin';

const GOOGLE_SCRIPT_ID = 'google-gsi-script';

export function LoginForm({ className, ...props }) {
  const loginMutation = useLogin();
  const googleLoginMutation = useGoogleLogin();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionExpired = searchParams.get('session') === 'expired';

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
      navigate('/dashboard');
    } catch (error) {
      const response = error.response?.data;

      if (response?.code === 'EMAIL_UNVERIFIED') {
        const email = response.details?.email;
        // Navigate to generating OTP page so UI can show progress while OTP is prepared
        navigate(
          `/auth/generating-otp?email=${encodeURIComponent(email || '')}`,
          { replace: true },
        );
        return;
      }

      if (response?.code === 'INVALID_IDENTIFIER') {
        setError('identifier', { message: response.message });
        return;
      }

      if (response?.code === 'INVALID_PASSWORD') {
        setError('password', { message: response.message });
        return;
      }

      setError('root', {
        message: response?.message || 'Unable to sign in. Please try again.',
      });
    }
  };

  const handleGoogleCredentialResponse = useCallback(
    async (response) => {
      const { credential } = response || {};

      if (!credential) {
        setError('root', { message: 'Google sign-in was cancelled.' });
        return;
      }

      try {
        await googleLoginMutation.mutateAsync(credential);
        navigate('/dashboard');
      } catch (error) {
        const responseData = error.response?.data;
        setError('root', {
          message:
            responseData?.message || 'Google sign-in failed. Please try again.',
        });
      }
    },
    [googleLoginMutation, navigate, setError],
  );

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

    if (!clientId) {
      return;
    }

    const existingScript = document.getElementById(GOOGLE_SCRIPT_ID);

    if (window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleCredentialResponse,
      });
      return;
    }

    if (existingScript) {
      return;
    }

    const script = document.createElement('script');
    script.id = GOOGLE_SCRIPT_ID;
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      window.google?.accounts?.id?.initialize({
        client_id: clientId,
        callback: handleGoogleCredentialResponse,
      });
    };

    document.body.appendChild(script);
  }, [handleGoogleCredentialResponse]);

  const handleGoogleButtonClick = () => {
    if (!window.google?.accounts?.id) {
      setError('root', {
        message: 'Google sign-in is not configured. Add VITE_GOOGLE_CLIENT_ID.',
      });
      return;
    }

    window.google.accounts.id.prompt();
  };

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to KwachaVest</CardTitle>

          <CardDescription>
            Enter your email or phone number to login
          </CardDescription>
        </CardHeader>

        <CardContent>
          {sessionExpired && (
            <p className="mb-4 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-900 dark:text-amber-100">
              Your session has expired. Please sign in again.
            </p>
          )}

          {errors.root && (
            <p className="mb-4 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {errors.root.message}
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

                <Input
                  id="password"
                  type="password"
                  {...register('password')}
                />
              </Field>

              <Field>
                <Button type="submit" disabled={loginMutation.isPending}>
                  {loginMutation.isPending ? 'Logging in...' : 'Login'}
                </Button>

                <Button
                  variant="outline"
                  type="button"
                  onClick={handleGoogleButtonClick}
                  disabled={googleLoginMutation.isPending}
                >
                  {googleLoginMutation.isPending
                    ? 'Signing in with Google...'
                    : 'Login with Google'}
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
      </Card>
    </div>
  );
}
