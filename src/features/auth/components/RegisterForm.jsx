import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Controller } from 'react-hook-form';

import { registerSchema } from '@/features/auth/schemas/authSchemas';
import { useRegister } from '@/features/auth/hooks/useRegister';
import { PasswordInput } from '@/components/common/PasswordInput';
import { MalawiPhoneInput } from '@/components/common/MalawiPhoneInput';
import { authFlowStorage } from '@/features/auth/utils/authFlowStorage';

export function SignupForm({ className, ...props }) {
  const navigate = useNavigate();
  const registerMutation = useRegister();

  const signupForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
    },
  });

  const signupErrors = signupForm.formState.errors;

  const onSignupSubmit = async (values) => {
    try {
      await registerMutation.mutateAsync(values);
      authFlowStorage.setVerificationEmail(values.email);
      navigate('/auth/verify-email', { replace: true });
    } catch (error) {
      signupForm.setError('root', {
        message:
          error.response?.data?.message ||
          'Unable to create your account. Please try again.',
      });
    }
  };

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
            Join KwachaVest and verify your email to get started
          </p>
        </div>

        <div className="flex items-start gap-4">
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

        <div className="flex items-start gap-4">
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              className="bg-background"
              {...signupForm.register('email')}
            />
            <FieldDescription>We&apos;ll use this to contact you.</FieldDescription>
            {signupErrors.email && (
              <p className="text-sm text-destructive">
                {signupErrors.email.message}
              </p>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>
            <Controller
              control={signupForm.control}
              name="phoneNumber"
              render={({ field }) => (
                <MalawiPhoneInput
                  id="phoneNumber"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  inputRef={field.ref}
                  className="bg-background"
                />
              )}
            />
            {signupErrors.phoneNumber && (
              <p className="text-sm text-destructive">
                {signupErrors.phoneNumber.message}
              </p>
            )}
          </Field>
        </div>

        <div className="flex items-start gap-4">
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <PasswordInput
              id="password"
              className="bg-background"
              {...signupForm.register('password')}
            />
            <FieldDescription>
              Must be 8–72 characters long.
            </FieldDescription>
            {signupErrors.password && (
              <p className="text-sm text-destructive">
                {signupErrors.password.message}
              </p>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
            <PasswordInput
              id="confirmPassword"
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
            {registerMutation.isPending ? 'Creating account...' : 'Create Account'}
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
