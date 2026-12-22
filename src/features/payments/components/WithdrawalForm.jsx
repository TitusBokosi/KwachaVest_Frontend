import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSavedPaymentMethods } from '../hooks/useSavedPaymentMethods';
import { useInitiateWithdrawal } from '../hooks/useInitiateWithdrawal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MalawiPhoneInput } from '@/components/common/MalawiPhoneInput';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { getPaginatedData } from '@/lib/pagination';
import { Loader2 } from 'lucide-react';
import {
  WithdrawalBreakdownPreview,
  calculateWithdrawal,
} from './WithdrawalBreakdownPreview';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import tnmLogo from '@/assets/tnm-logo-02.png';
import airtelLogo from '@/assets/airtel-logo-icon.png';

export function WithdrawalForm({ account, onSuccess }) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [pendingData, setPendingData] = useState(null);

  const { data: savedMethodsResponse } = useSavedPaymentMethods(1, 100);
  const savedMethods = useMemo(
    () => getPaginatedData(savedMethodsResponse).items,
    [savedMethodsResponse],
  );

  const initiateWithdrawal = useInitiateWithdrawal();

  const balance = Number(account?.balance || 0);

  const withdrawalSchema = z.object({
    amount: z.coerce
      .number()
      .positive('Amount must be greater than 0')
      .max(
        balance,
        `Amount cannot exceed current balance (MWK ${balance.toLocaleString(
          undefined,
          {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          },
        )})`,
      ),
    provider: z.enum(['TNM', 'AIRTEL'], {
      errorMap: () => ({ message: 'Please select a provider' }),
    }),
    phoneNumber: z
      .string()
      .regex(
        /^\+?[0-9]{9,15}$/,
        'Phone number must be 9–15 digits, optional +',
      ),
  });

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(withdrawalSchema),
    defaultValues: {
      amount: '',
      provider: '',
      phoneNumber: '',
    },
  });

  const selectedProvider = useWatch({ control, name: 'provider' });
  const enteredAmount = useWatch({ control, name: 'amount' });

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

  const handleReview = (formData) => {
    setPendingData(formData);
    setIsConfirmOpen(true);
  };

  const handleConfirm = () => {
    if (!pendingData) return;
    setIsConfirmOpen(false);
    initiateWithdrawal.mutate(
      {
        savingsAccountId: account.id,
        amount: Number(pendingData.amount),
        provider: pendingData.provider,
        phoneNumber: pendingData.phoneNumber,
      },
      {
        onSuccess: (response) => {
          const transaction = response?.data ?? response;
          onSuccess(transaction);
        },
      },
    );
  };

  // Calculate review details
  const reviewDetails = pendingData
    ? calculateWithdrawal(pendingData.amount, account)
    : null;

  return (
    <>
      <form onSubmit={handleSubmit(handleReview)} className="space-y-6">
        {/* Withdrawal Amount */}
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-sm font-semibold">
            Withdrawal Amount (MK)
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

        {/* Live breakdown preview */}
        <WithdrawalBreakdownPreview amount={enteredAmount} account={account} />

        {/* Provider Selection */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold">Payout Provider</Label>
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
              <span className="font-semibold text-xs md:text-sm">
                TNM Mpamba
              </span>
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
            Recipient Phone Number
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

        {/* Review Button */}
        <Button
          type="submit"
          className="w-full h-11 text-sm font-semibold mt-4"
          disabled={initiateWithdrawal.isPending}
        >
          {initiateWithdrawal.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Initiating...
            </>
          ) : (
            'Review Withdrawal'
          )}
        </Button>
      </form>

      {/* Review & Confirm AlertDialog */}
      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-bold">
              Review Withdrawal
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-muted-foreground">
              {reviewDetails?.isEarly && reviewDetails.penaltyPercentage > 0
                ? `An early withdrawal penalty of ${reviewDetails.penaltyPercentage}% will be deducted because the savings target or maturity date has not been reached.`
                : 'Please double check the withdrawal details before confirming.'}
            </AlertDialogDescription>
          </AlertDialogHeader>

          {reviewDetails && (
            <div className="my-4 space-y-3 bg-muted/40 p-4 rounded-xl text-sm border border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Requested Amount</span>
                <span className="font-semibold">
                  MWK{' '}
                  {reviewDetails.requested.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>

              {reviewDetails.isEarly && reviewDetails.penaltyPercentage > 0 && (
                <div className="flex justify-between text-destructive font-medium">
                  <span>
                    Early Withdrawal Penalty ({reviewDetails.penaltyPercentage}
                    %)
                  </span>
                  <span>
                    - MWK{' '}
                    {reviewDetails.penaltyAmount.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-muted-foreground">Payout Operator</span>
                <span className="font-semibold">
                  {pendingData?.provider === 'TNM'
                    ? 'TNM Mpamba'
                    : 'Airtel Money'}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Recipient Mobile</span>
                <span className="font-semibold">
                  {pendingData?.phoneNumber}
                </span>
              </div>

              <div className="border-t pt-3 flex justify-between font-bold text-base text-primary">
                <span>Net Payout</span>
                <span>
                  MWK{' '}
                  {reviewDetails.payoutAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          )}

          <AlertDialogFooter className="flex gap-2">
            <AlertDialogCancel disabled={initiateWithdrawal.isPending}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirm}
              disabled={initiateWithdrawal.isPending}
              className="bg-primary hover:bg-primary/90 font-bold"
            >
              Confirm — receive MWK{' '}
              {reviewDetails?.payoutAmount.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
