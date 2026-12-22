import { useEffect, useMemo } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSavedPaymentMethods } from '../hooks/useSavedPaymentMethods';
import { useInitiateDeposit } from '../hooks/useInitiateDeposit';
import { depositSchema } from '../schemas/paymentsSchemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MalawiPhoneInput } from '@/components/common/MalawiPhoneInput';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { getPaginatedData } from '@/lib/pagination';
import { Loader2 } from 'lucide-react';
import tnmLogo from '@/assets/tnm-logo-02.png';
import airtelLogo from '@/assets/airtel-logo-icon.png';

export function DepositForm({ savingsAccountId, onSuccess }) {
  const { data: savedMethodsResponse } = useSavedPaymentMethods(1, 100);
  const savedMethods = useMemo(
    () => getPaginatedData(savedMethodsResponse).items,
    [savedMethodsResponse],
  );

  const initiateDeposit = useInitiateDeposit();

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(depositSchema),
    defaultValues: {
      amount: '',
      provider: '',
      phoneNumber: '',
    },
  });

  const selectedProvider = useWatch({ control, name: 'provider' });

  // Pre-fill phone number if a verified saved payment method matches the selected provider
  useEffect(() => {
    if (selectedProvider && savedMethods.length > 0) {
      const verifiedMethod = savedMethods.find(
        (m) => m.provider === selectedProvider && m.isVerified,
      );
      if (verifiedMethod) {
        setValue('phoneNumber', verifiedMethod.phoneNumber);
      } else {
        setValue('phoneNumber', '');
      }
    }
  }, [selectedProvider, savedMethods, setValue]);

  const onSubmit = (formData) => {
    initiateDeposit.mutate(
      {
        savingsAccountId,
        amount: Number(formData.amount),
        provider: formData.provider,
        phoneNumber: formData.phoneNumber,
      },
      {
        onSuccess: (response) => {
          const transaction = response?.data ?? response;
          onSuccess(transaction);
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Deposit Amount */}
      <div className="space-y-2">
        <Label htmlFor="amount" className="text-sm font-semibold">
          Deposit Amount (MK)
        </Label>
        <Input
          id="amount"
          type="number"
          placeholder="e.g. 5000"
          className={cn(
            errors.amount &&
              'border-destructive focus-visible:ring-destructive',
          )}
          {...register('amount', { valueAsNumber: true })}
        />
        {errors.amount && (
          <p className="text-xs text-destructive mt-1">
            {errors.amount.message}
          </p>
        )}
      </div>

      {/* Provider Selection */}
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Payment Provider</Label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() =>
              setValue('provider', 'TNM', { shouldValidate: true })
            }
            className={cn(
              'flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all text-center gap-2 cursor-pointer bg-card',
              selectedProvider === 'TNM'
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-border hover:border-muted-foreground/30',
            )}
          >
            <img
              src={tnmLogo}
              alt="TNM Mpamba"
              className="h-10 w-10 object-contain"
            />
            <span className="font-semibold text-xs md:text-sm">TNM Mpamba</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setValue('provider', 'AIRTEL', { shouldValidate: true })
            }
            className={cn(
              'flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all text-center gap-2 cursor-pointer bg-card',
              selectedProvider === 'AIRTEL'
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-border hover:border-muted-foreground/30',
            )}
          >
            <img
              src={airtelLogo}
              alt="Airtel Money"
              className="h-10 w-10 object-contain"
            />
            <span className="font-semibold text-xs md:text-sm">
              Airtel Money
            </span>
          </button>
        </div>
        {errors.provider && (
          <p className="text-xs text-destructive mt-1">
            {errors.provider.message}
          </p>
        )}
      </div>

      {/* Phone Number */}
      <div className="space-y-2">
        <Label htmlFor="phoneNumber" className="text-sm font-semibold">
          Phone Number
        </Label>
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
              disabled={!selectedProvider}
              className={cn(
                errors.phoneNumber &&
                  'border-destructive focus-visible:ring-destructive',
              )}
            />
          )}
        />
        <p className="text-xs text-muted-foreground">
          Enter your 9-digit Malawi number.
        </p>
        {errors.phoneNumber && (
          <p className="text-xs text-destructive mt-1">
            {errors.phoneNumber.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        className="w-full h-11 text-sm font-semibold mt-4"
        disabled={initiateDeposit.isPending}
      >
        {initiateDeposit.isPending ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Initiating Payment...
          </>
        ) : (
          'Submit Deposit'
        )}
      </Button>
    </form>
  );
}
