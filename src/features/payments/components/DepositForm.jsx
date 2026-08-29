import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSavedPaymentMethods } from '../hooks/useSavedPaymentMethods';
import { useInitiateDeposit } from '../hooks/useInitiateDeposit';
import { depositSchema } from '../schemas/paymentsSchemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export function DepositForm({ savingsAccountId, onSuccess }) {
  const { data: savedMethodsResponse, isLoading: isLoadingSaved } =
    useSavedPaymentMethods();
  const savedMethods = savedMethodsResponse?.data || [];

  const initiateDeposit = useInitiateDeposit();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(depositSchema),
    defaultValues: {
      amount: '',
      provider: '',
      phoneNumber: '',
    },
  });

  const selectedProvider = watch('provider');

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
              'flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all text-center gap-2 cursor-pointer bg-card',
              selectedProvider === 'TNM'
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-border hover:border-muted-foreground/30',
            )}
          >
            <div className="w-10 h-10 rounded-full bg-[#E51B24] text-white flex items-center justify-center font-bold text-xs">
              TNM
            </div>
            <span className="font-semibold text-xs md:text-sm">TNM Mpamba</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setValue('provider', 'AIRTEL', { shouldValidate: true })
            }
            className={cn(
              'flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all text-center gap-2 cursor-pointer bg-card',
              selectedProvider === 'AIRTEL'
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-border hover:border-muted-foreground/30',
            )}
          >
            <div className="w-10 h-10 rounded-full bg-[#FF0000] text-white flex items-center justify-center font-bold text-xs">
              Airtel
            </div>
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
        <Input
          id="phoneNumber"
          type="text"
          placeholder="e.g. +265888123456"
          disabled={!selectedProvider}
          className={cn(
            errors.phoneNumber &&
              'border-destructive focus-visible:ring-destructive',
          )}
          {...register('phoneNumber')}
        />
        <p className="text-xs text-muted-foreground">
          Format: 9-15 digits, optional leading + (e.g. +265...)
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
