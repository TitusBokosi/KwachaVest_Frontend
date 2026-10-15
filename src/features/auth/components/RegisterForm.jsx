import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useSearchParams } from 'react-router-dom';

import {
  registerSchema,
  verifySignupOtpSchema,
} from '@/features/auth/schemas/authSchemas';
import {
  useRegister,
  useVerifySignupOtp,
} from '@/features/auth/hooks/useRegister';
import { authApi } from '@/features/auth/api/authApi';
import { useAuthStore } from '@/features/auth/stores/authStore';
import { useMutation } from '@tanstack/react-query';

export function SignupForm({ className, ...props }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [verificationEmail, setVerificationEmail] = useState(
    () => searchParams.get('email') || '',
  );
  const registerMutation = useRegister(setVerificationEmail);
  const verifyMutation = useVerifySignupOtp();
  const [resendAttempts, setResendAttempts] = useState(0);
  const [resendCooldown, setResendCooldown] = useState(0);
  const resendMutation = useMutation({
    mutationFn: ({ email }) => authApi.resendSignupOtp(email),
    onSuccess: () => {
      setResendAttempts((a) => a + 1);
      const next = Math.min(5 * Math.pow(2, resendAttempts), 300);
      setResendCooldown(next);
      const t = setInterval(
        () => setResendCooldown((c) => Math.max(0, c - 1)),
        1000,
      );
      setTimeout(() => clearInterval(t), (next + 1) * 1000);
    },
  });

  useEffect(() => {
    // keep otpForm email in sync if verificationEmail updated via query params
    otpForm.setValue('email', verificationEmail);
  }, [verificationEmail]);

  const signupForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      password: '',
    },
  });

  const otpForm = useForm({
    resolver: zodResolver(verifySignupOtpSchema),
    defaultValues: {
      email: verificationEmail,
      otp: '',
    },
  });

  const signupErrors = signupForm.formState.errors;
  const otpErrors = otpForm.formState.errors;

  const onSignupSubmit = async (values) => {
    try {
      const response = await registerMutation.mutateAsync(values);
      // Navigate to generating OTP page immediately after credentials accepted
      if (response) {
        navigate(
          `/auth/generating-otp?email=${encodeURIComponent(values.email)}`,
          { replace: true },
        );
        return;
      }
    } catch (error) {
      signupForm.setError('root', {
        message:
          error.response?.data?.message ||
          'Unable to create your account. Please try again.',
      });
    }
  };

  const onOtpSubmit = async (values) => {
    try {
      const response = await verifyMutation.mutateAsync({
        ...values,
        email: verificationEmail,
      });

      const { accessToken, user } = response?.data ?? {};
      if (accessToken && user) {
        useAuthStore.getState().setAuth({ user, accessToken });
        navigate('/dashboard', { replace: true });
        return;
      }

      if (response?.message) {
        navigate('/auth/login', { replace: true });
      }
    } catch (error) {
      otpForm.setError('root', {
        message:
          error.response?.data?.message ||
          'Unable to verify your email. Please try again.',
      });
    }
  };

  if (verificationEmail) {
    return (
      <form
        className={cn('flex flex-col gap-6', className)}
        onSubmit={otpForm.handleSubmit(onOtpSubmit)}
        {...props}
      >
        <FieldGroup>
          <div className="flex flex-col items-center gap-1 text-center">
            <h1 className="text-2xl font-bold">Verify your email</h1>
            <p className="text-sm text-balance text-muted-foreground">
              We sent a 6-digit verification code to {verificationEmail}
            </p>
          </div>

          <Field>
            <FieldLabel htmlFor="verify-email">Email</FieldLabel>
            <Input
              id="verify-email"
              type="email"
              value={verificationEmail}
              readOnly
              className="bg-background"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="otp">Verification code</FieldLabel>
            <Input
              id="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="123456"
              className="bg-background"
              {...otpForm.register('otp')}
            />
            {otpErrors.otp && (
              <p className="text-sm text-destructive">
                {otpErrors.otp.message}
              </p>
            )}
            {otpErrors.root && (
              <p className="text-sm text-destructive">
                {otpErrors.root.message}
              </p>
            )}
          </Field>

          <Field>
            <Button type="submit" disabled={verifyMutation.isPending}>
              {verifyMutation.isPending ? 'Verifying...' : 'Verify email'}
            </Button>
            <div className="mt-2">
              <Button
                variant="outline"
                type="button"
                onClick={async () => {
                  if (
                    !verificationEmail ||
                    resendMutation.isLoading ||
                    resendCooldown > 0
                  )
                    return;
                  try {
                    await resendMutation.mutateAsync({
                      email: verificationEmail,
                    });
                  } catch (err) {}
                }}
                disabled={resendMutation.isLoading || resendCooldown > 0}
              >
                {resendMutation.isLoading
                  ? 'Resending...'
                  : resendCooldown > 0
                    ? `Resend in ${resendCooldown}s`
                    : 'Resend code'}
              </Button>
            </div>
          </Field>

          <FieldDescription className="text-center">
            Already have an account?{' '}
            <a href="/auth/login" className="underline">
              Sign in
            </a>
          </FieldDescription>
        </FieldGroup>
      </form>
    );
  }

  return (
    <form
      className={cn('flex flex-col gap-6', className)}
      onSubmit={signupForm.handleSubmit(onSignupSubmit)}
      {...props}
    >
      <FieldGroup>
        {signupErrors.root && (
          <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {signupErrors.root.message}
          </p>
        )}
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>

          <p className="text-sm text-balance text-muted-foreground">
            Join KwachaVest and start saving today
          </p>
        </div>

        <div className="flex justify-start items-center gap-4">
          <Field>
            <FieldLabel htmlFor="firstName">First Name</FieldLabel>

            <Input
              id="firstName"
              placeholder="John"
              className="bg-background"
              {...signupForm.register('firstName')}
            />

            {signupErrors.firstName && (
              <p className="text-sm text-destructive">
                {signupErrors.firstName.message}
              </p>
            )}
          </Field>

          <Field>
            <FieldLabel htmlFor="lastName">Last Name</FieldLabel>

            <Input
              id="lastName"
              placeholder="Doe"
              className="bg-background"
              {...signupForm.register('lastName')}
            />

            {signupErrors.lastName && (
              <p className="text-sm text-destructive">
                {signupErrors.lastName.message}
              </p>
            )}
          </Field>
        </div>

        <div className="flex justify-start items-start gap-4">
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>

            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              className="bg-background"
              {...signupForm.register('email')}
            />

            <FieldDescription>
              We&apos;ll use this to contact you.
            </FieldDescription>

            {signupErrors.email && (
              <p className="text-sm text-destructive">
                {signupErrors.email.message}
              </p>
            )}
          </Field>

          <Field>
            <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>

            <Input
              id="phoneNumber"
              placeholder="099xxxxxxx"
              className="bg-background"
              {...signupForm.register('phoneNumber')}
            />

            {signupErrors.phoneNumber && (
              <p className="text-sm text-destructive">
                {signupErrors.phoneNumber.message}
              </p>
            )}
          </Field>
        </div>

        <div className="flex justify-start items-start gap-4">
          {' '}
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>

            <Input
              id="password"
              type="password"
              className="bg-background"
              {...signupForm.register('password')}
            />

            <FieldDescription>
              Must be at least 8 characters long.
            </FieldDescription>

            {signupErrors.password && (
              <p className="text-sm text-destructive">
                {signupErrors.password.message}
              </p>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>

            <Input
              id="confirmPassword"
              type="password"
              className="bg-background"
              {...signupForm.register('confirmPassword')}
            />

            {signupErrors.confirmPassword && (
              <p className="text-sm text-destructive">
                {signupErrors.confirmPassword.message}
              </p>
            )}
          </Field>
        </div>

        <Field>
          <Button type="submit" disabled={registerMutation.isPending}>
            {registerMutation.isPending
              ? 'Creating account...'
              : 'Create Account'}
          </Button>

          <FieldDescription className="text-center">
            Already have an account?{' '}
            <a href="/auth/login" className="underline">
              Sign in
            </a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
