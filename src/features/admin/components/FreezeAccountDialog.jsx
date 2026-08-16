import { useState } from 'react';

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

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { useFreezeSavingsAccount } from '../hooks/useAdminSavings';

export function FreezeAccountDialog({
  accountId ,
  open,
  onOpenChange,
}) {
  const [reason, setReason] = useState('');

  const freezeAccount = useFreezeSavingsAccount();

  const handleFreeze = () => {
    freezeAccount.mutate(
      {
        id: accountId,
        reason: reason.trim() || undefined,
      },
      {
        onSuccess: () => {
          setReason('');
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-[calc(100%-2rem)] max-w-lg">
        <AlertDialogHeader>
          <AlertDialogTitle>
            Freeze savings account?
          </AlertDialogTitle>

          <AlertDialogDescription>
            This will prevent the account owner from performing
            normal operations on this savings account.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-2">
          <Label htmlFor="freeze-reason">
            Reason
          </Label>

          <Input
            id="freeze-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Optional reason"
            maxLength={500}
          />
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={freezeAccount.isPending}
          >
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={handleFreeze}
            disabled={freezeAccount.isPending}
          >
            {freezeAccount.isPending
              ? 'Freezing...'
              : 'Freeze Account'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}