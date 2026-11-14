import { Controller, useForm, useWatch } from 'react-hook-form';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/stores/authStore';

import { Button } from '@/components/ui/button';
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { OtpInput } from '@/components/common/OtpInput';
import {
  forgotPasswordSchema,
  verifyEmailSchema,
} from '@/features/auth/schemas/authSchemas';
import { useResendCountdown } from '@/hooks/useResendCountdown';
import {
  authFlowStorage,
  maskEmail,
} from '@/features/auth/utils/authFlowStorage';
import {
  useResendVerification,
  useVerifyEmail,
} from '@/features/auth/hooks/useVerifyEmail';

export function VerifyEmailForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, accessToken, setUser } = useAuthStore();
  const [email, setEmail] = useState(
    location.state?.email || authFlowStorage.getVerificationEmail(),
  );
  const verifyEmail = useVerifyEmail();
  const resendVerification = useResendVerification();
  const emailForm = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });
  const { secondsRemaining, startCountdown } = useResendCountdown(15);
  const form = useForm({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      email,
      otp: '',
    },
  });
  const { errors } = form.formState;
  const otp = useWatch({ control: form.control, name: 'otp' }) || '';

  if (!email) {
    return (
      <div className="flex flex-col gap-6">
        <CardHeader>
          <CardTitle>Verify your email</CardTitle>
          <CardDescription>
            Enter your account email and we&apos;ll send a verification code.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={emailForm.handleSubmit(async (values) => {
              await resendVerification.mutateAsync(values);
              authFlowStorage.setVerificationEmail(values.email);
              form.setValue('email', values.email);
              setEmail(values.email);
              startCountdown();
            })}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="verification-email">
                  Email address
                </FieldLabel>
                <Input
                  id="verification-email"
                  type="email"
                  autoComplete="email"
                  {...emailForm.register('email')}
                />
                {emailForm.formState.errors.email && (
                  <p className="text-sm text-destructive">
                    {emailForm.formState.errors.email.message}
                  </p>
                )}
              </Field>
              <Button type="submit" disabled={resendVerification.isPending}>
                {resendVerification.isPending
                  ? 'Sending...'
                  : 'Send verification code'}
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                <Link to="/auth/login" className="underline">
                  Back to login
                </Link>
              </p>
            </FieldGroup>
          </form>
        </CardContent>
      </div>
    );
  }

  const onSubmit = async (values) => {
    await verifyEmail.mutateAsync(values);
    authFlowStorage.clearVerificationEmail();
    if (accessToken && user) {
      setUser({ ...user, email: values.email, isEmailVerified: true });
      navigate('/dashboard', { replace: true });
      return;
    }
    navigate('/auth/login', {
      replace: true,
      state: { registrationSuccess: true },
    });
  };

  const resendCode = async () => {
    if (secondsRemaining > 0) return;
    const valid = await form.trigger('email');
    if (!valid) return;
    try {
      await resendVerification.mutateAsync({ email: form.getValues('email') });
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
        <CardTitle>Verify your email</CardTitle>
        <CardDescription>
          Enter the six-digit code sent to {maskEmail(email)}. It expires after
          10 minutes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="verification-otp-1">
                Verification code
              </FieldLabel>
              <Controller
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <OtpInput
                    id="verification-otp"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                )}
              />
              {errors.otp && (
                <p className="text-sm text-destructive">
                  {errors.otp.message}
                </p>
              )}
            </Field>
            <Button
              type="submit"
              disabled={verifyEmail.isPending || otp.length !== 6}
            >
              {verifyEmail.isPending ? 'Verifying...' : 'Verify email'}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={resendVerification.isPending || secondsRemaining > 0}
              onClick={resendCode}
            >
              {resendVerification.isPending
                ? 'Sending...'
                : secondsRemaining > 0
                  ? `Resend code in ${secondsRemaining}s`
                  : 'Resend code'}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              <Link to="/auth/login" className="underline">
                Back to login
              </Link>
            </p>
          </FieldGroup>
        </form>
      </CardContent>
    </div>
  );
}
