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

import { registerSchema } from '@/features/auth/schemas/authSchemas';
import { useRegister } from '@/features/auth/hooks/useRegister';

export function SignupForm({ className, ...props }) {
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      password: '',
    },
  });

  const onSubmit = (values) => {
    registerMutation.mutate(values);
  };

  return (
    <form
      className={cn('flex flex-col gap-6', className)}
      onSubmit={handleSubmit(onSubmit)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>

          <p className="text-sm text-balance text-muted-foreground">
            Join KwachaVest and start saving today
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="firstName">First Name</FieldLabel>

          <Input
            id="firstName"
            placeholder="John"
            className="bg-background"
            {...register('firstName')}
          />

          {errors.firstName && (
            <p className="text-sm text-destructive">
              {errors.firstName.message}
            </p>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="lastName">Last Name</FieldLabel>

          <Input
            id="lastName"
            placeholder="Doe"
            className="bg-background"
            {...register('lastName')}
          />

          {errors.lastName && (
            <p className="text-sm text-destructive">
              {errors.lastName.message}
            </p>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>

          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            className="bg-background"
            {...register('email')}
          />

          <FieldDescription>
            We&apos;ll use this to contact you.
          </FieldDescription>

          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>

          <Input
            id="phoneNumber"
            placeholder="099xxxxxxx"
            className="bg-background"
            {...register('phoneNumber')}
          />

          {errors.phoneNumber && (
            <p className="text-sm text-destructive">
              {errors.phoneNumber.message}
            </p>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>

          <Input
            id="password"
            type="password"
            className="bg-background"
            {...register('password')}
          />

          <FieldDescription>
            Must be at least 6 characters long.
          </FieldDescription>

          {errors.password && (
            <p className="text-sm text-destructive">
              {errors.password.message}
            </p>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>

          <Input
            id="confirmPassword"
            type="password"
            className="bg-background"
            {...register('confirmPassword')}
          />

          {errors.confirmPassword && (
            <p className="text-sm text-destructive">
              {errors.confirmPassword.message}
            </p>
          )}
        </Field>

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
