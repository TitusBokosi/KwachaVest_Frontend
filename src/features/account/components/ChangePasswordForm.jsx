import { Controller, useForm, useWatch } from 'react-hook-form';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { PasswordInput } from '@/components/common/PasswordInput';
import { OtpInput } from '@/components/common/OtpInput';
import { useResendCountdown } from '@/hooks/useResendCountdown';
import { useAuthStore } from '@/features/auth/stores/authStore';
import { maskEmail } from '@/features/auth/utils/authFlowStorage';
import {
  Field,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';

import { changePasswordSchema } from '../schemas/accountSchemas';
import {
  useChangePassword,
  useRequestPasswordChangeOtp,
} from '../hooks/useChangePassword';

export function ChangePasswordForm() {
  const userEmail = useAuthStore((state) => state.user?.email);
  const changePassword = useChangePassword();
  const requestOtp = useRequestPasswordChangeOtp();
  const [codeRequested, setCodeRequested] = useState(false);
  const { secondsRemaining, startCountdown } = useResendCountdown();

  const {
    control,
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: '',
      otp: '',
    },
  });
  const otp = useWatch({ control, name: 'otp' }) || '';

  const onSubmit = (values) => {
    changePassword.mutate(values, {
      onSuccess: () => {
        reset();
        setCodeRequested(false);
      },
    });
  };

  const sendCode = async () => {
    const currentPassword = getValues('currentPassword');
    if (!currentPassword) {
      setError('currentPassword', {
        type: 'required',
        message: 'Current password is required',
      });
      return;
    }
    clearErrors('currentPassword');
    requestOtp.mutate(
      { currentPassword },
      {
        onSuccess: () => {
          setValue('otp', '');
          clearErrors('otp');
          setCodeRequested(true);
          startCountdown();
        },
        onError: (error) => {
          if (error.response?.status === 429) startCountdown();
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl space-y-6">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="currentPassword">Current password</FieldLabel>
          <PasswordInput
            id="currentPassword"
            autoComplete="current-password"
            {...register('currentPassword')}
          />
          {errors.currentPassword && (
            <p className="text-sm text-destructive">
              {errors.currentPassword.message}
            </p>
          )}
        </Field>

        <Button
          type="button"
          variant="outline"
          disabled={requestOtp.isPending || secondsRemaining > 0}
          onClick={sendCode}
        >
          {requestOtp.isPending
            ? 'Sending code...'
            : secondsRemaining > 0
              ? `Resend code in ${secondsRemaining}s`
              : codeRequested
                ? 'Resend verification code'
                : 'Email me a verification code'}
        </Button>

        {codeRequested && (
          <Field>
            <FieldLabel htmlFor="password-change-otp-1">
              Email verification code
            </FieldLabel>
            <p className="text-sm text-muted-foreground">
              We sent a code to {maskEmail(userEmail)}.
            </p>
            <Controller
              control={control}
              name="otp"
              render={({ field }) => (
                <OtpInput
                  id="password-change-otp"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.otp && (
              <p className="text-sm text-destructive">{errors.otp.message}</p>
            )}
          </Field>
        )}

        <Field>
          <FieldLabel htmlFor="newPassword">New password</FieldLabel>
          <PasswordInput
            id="newPassword"
            autoComplete="new-password"
            {...register('newPassword')}
          />
          {errors.newPassword && (
            <p className="text-sm text-destructive">
              {errors.newPassword.message}
            </p>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="confirmNewPassword">
            Confirm new password
          </FieldLabel>
          <PasswordInput
            id="confirmNewPassword"
            autoComplete="new-password"
            {...register('confirmNewPassword')}
          />
          {errors.confirmNewPassword && (
            <p className="text-sm text-destructive">
              {errors.confirmNewPassword.message}
            </p>
          )}
        </Field>

        {codeRequested && (
          <Button
            type="submit"
            disabled={changePassword.isPending || otp.length !== 6}
          >
            {changePassword.isPending ? 'Updating...' : 'Update Password'}
          </Button>
        )}
      </FieldGroup>
    </form>
  );
}
