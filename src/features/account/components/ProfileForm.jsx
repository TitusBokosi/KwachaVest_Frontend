import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Field,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';

import { profileSchema } from '../schemas/accountSchemas';
import { useProfile } from '../hooks/useProfile';
import { useUpdateProfile } from '../hooks/useUpdateProfile';
import { MalawiPhoneInput } from '@/components/common/MalawiPhoneInput';
import { authFlowStorage } from '@/features/auth/utils/authFlowStorage';

export function ProfileForm() {
  const navigate = useNavigate();
  const { data, isLoading, isError } = useProfile();
  const updateProfile = useUpdateProfile();

  const profile = data?.data;

  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        firstName: profile.firstName ?? '',
        lastName: profile.lastName ?? '',
        email: profile.email ?? '',
        phoneNumber: profile.phoneNumber ?? '',
      });
    }
  }, [profile, reset]);

  const onSubmit = (values) => {
    if (!profile) {
      return;
    }

    const changedFields = {};

    for (const key of ['firstName', 'lastName', 'email', 'phoneNumber']) {
      if (values[key] !== profile[key]) {
        changedFields[key] = values[key];
      }
    }

    if (Object.keys(changedFields).length === 0) {
      return;
    }

    updateProfile.mutate(changedFields, {
      onSuccess: (response) => {
        reset({
          firstName: response.data.firstName ?? '',
          lastName: response.data.lastName ?? '',
          email: response.data.email ?? '',
          phoneNumber: response.data.phoneNumber ?? '',
        });
        if (response.data.isEmailVerified === false) {
          authFlowStorage.setVerificationEmail(response.data.email);
          navigate('/auth/verify-email');
        }
      },
      onError: (error) => {
        if (error.response?.status !== 409) {
          return;
        }

        const message =
          error.response.data?.message || 'Email or phone number already in use';

        if ('email' in changedFields) {
          setError('email', { message });
        }

        if ('phoneNumber' in changedFields) {
          setError('phoneNumber', { message });
        }
      },
    });
  };

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading profile...</p>;
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive">
        Unable to load profile. Please try again.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl space-y-6">
      <FieldGroup>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="firstName">First name</FieldLabel>
            <Input id="firstName" {...register('firstName')} />
            {errors.firstName && (
              <p className="text-sm text-destructive">
                {errors.firstName.message}
              </p>
            )}
          </Field>

          <Field>
            <FieldLabel htmlFor="lastName">Last name</FieldLabel>
            <Input id="lastName" {...register('lastName')} />
            {errors.lastName && (
              <p className="text-sm text-destructive">
                {errors.lastName.message}
              </p>
            )}
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" type="email" {...register('email')} />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="phoneNumber">Phone number</FieldLabel>
          <Controller
            control={control}
            name="phoneNumber"
            render={({ field }) => (
              <MalawiPhoneInput
                id="phoneNumber"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
              />
            )}
          />
          {errors.phoneNumber && (
            <p className="text-sm text-destructive">
              {errors.phoneNumber.message}
            </p>
          )}
        </Field>

        <Button
          type="submit"
          disabled={!isDirty || updateProfile.isPending}
        >
          {updateProfile.isPending ? 'Saving...' : 'Save Changes'}
        </Button>
      </FieldGroup>
    </form>
  );
}
