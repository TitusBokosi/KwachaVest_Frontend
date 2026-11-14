import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useSavingsAccount } from '@/features/savings/hooks/useSavingsAccount';
import { usePauseResumeCancel } from '@/features/savings/hooks/usePauseResumeCancel';
import { savingsApi } from '@/features/savings/api/savingsApi';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { SavingsStatusBadge } from '@/features/savings/components/SavingsStatusBadge';
import { ROUTES } from '@/constants/Routes';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ArrowDownLeft, ArrowUpRight, EllipsisVertical } from 'lucide-react';
import TransactionItem from '@/features/dashboard/components/Transaction';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function SavingsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useSavingsAccount(id);

  const [timeRemaining, setTimeRemaining] = useState(null);
  const [isRenaming, setIsRenaming] = useState(false);
  const [name, setName] = useState('');
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const accountActions = usePauseResumeCancel();
  const renameAccount = useMutation({
    mutationFn: (updatedName) =>
      savingsApi.updateSavingsName({ id, name: updatedName }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['savings-account', id] });
      queryClient.invalidateQueries({ queryKey: ['savings-accounts'] });
      setIsRenaming(false);
    },
  });

  const account = data?.data;

  const target = account?.targetBasedDetails?.target;
  const maturityDate = account?.timeBasedDetails?.maturityDate;
  const isTargetReached =
    target !== undefined &&
    target !== null &&
    Number(account?.balance ?? 0) >= Number(target);
  const isMaturityReached =
    maturityDate && new Date(maturityDate).getTime() <= Date.now();

  useEffect(() => {
    if (!maturityDate) {
      setTimeRemaining(null);
      return;
    }

    const calculateTimeRemaining = () => {
      const now = new Date().getTime();
      const maturity = new Date(maturityDate).getTime();

      const difference = maturity - now;

      if (difference <= 0) {
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeRemaining({
        days,
        hours,
        minutes,
        seconds,
      });
    };

    // Calculate immediately
    calculateTimeRemaining();

    // Update every second
    const interval = setInterval(calculateTimeRemaining, 1000);

    // Cleanup when component unmounts or maturityDate changes
    return () => clearInterval(interval);
  }, [maturityDate]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!account) {
    return <p>Savings account not found.</p>;
  }

  const progress = target
    ? Math.min((Number(account.balance) / Number(target)) * 100, 100)
    : null;
  const canRename = !['CANCELLED', 'COMPLETED'].includes(account.status);
  const canCancel = ['ACTIVE', 'PAUSED'].includes(account.status);
  const hasZeroBalance = Number(account.balance) <= 0;

  const saveName = (event) => {
    event.preventDefault();
    const updatedName = name.trim();
    if (updatedName) {
      renameAccount.mutate(updatedName);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="px-4">
        <CardTitle>
          <div className=" flex items-center justify-between w-full ">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold ">{account.name}</h1>
            </div>
            <div className="flex items-center gap-2">
              <SavingsStatusBadge status={account.status} />
              {(canRename || canCancel) && (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Account actions"
                        className="size-9 text-muted-foreground"
                      />
                    }
                  >
                    <EllipsisVertical />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>Account actions</DropdownMenuLabel>
                      {canRename && (
                        <DropdownMenuItem
                          onClick={() => {
                            setName(account.name);
                            setIsRenaming(true);
                          }}
                        >
                          Rename
                        </DropdownMenuItem>
                      )}
                      {canCancel && (
                        <>
                          {account.status === 'ACTIVE' ? (
                            <DropdownMenuItem
                              disabled={accountActions.pause.isPending}
                              onClick={() => accountActions.pause.mutate(id)}
                            >
                              Pause account
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              disabled={accountActions.resume.isPending}
                              onClick={() => accountActions.resume.mutate(id)}
                            >
                              Resume account
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            variant="destructive"
                            disabled={
                              !hasZeroBalance || accountActions.cancel.isPending
                            }
                            onClick={() => setIsCancelDialogOpen(true)}
                          >
                            Cancel account
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </CardTitle>
        <CardContent className="text-center">
          <p>current balance</p>
          <p className="text-4xl font-bold">
            MK {Number(account.balance).toLocaleString()}
          </p>

          {target ? (
            <div className="flex mt-5 flex-col gap-2 justify-between">
              {isTargetReached ? (
                <p className="font-semibold text-emerald-600">
                  Congratulations, you made it to your target of MK{' '}
                  {Number(target).toLocaleString()}.
                </p>
              ) : (
                <p>
                  Target: MK {Number(target).toLocaleString()}
                  {'  '}
                  <span className="text-ring">
                    ({progress.toFixed(0)}% completed)
                  </span>
                </p>
              )}
            </div>
          ) : (
            <div className="flex mt-2 flex-col gap-2">
              {isMaturityReached ? (
                <p className="font-semibold text-emerald-600">
                  Congratulations! you made it to your target date
                </p>
              ) : (
                timeRemaining && (
                  <p className="font-semibold">
                    {timeRemaining.days}d {timeRemaining.hours}h{' '}
                    {timeRemaining.minutes}m {timeRemaining.seconds}s remaining
                  </p>
                )
              )}
            </div>
          )}
          <div className="flex items-center justify-center mt-5 gap-3">
            {account.status === 'ACTIVE' && (
              <Button
                onClick={() => navigate(ROUTES.DEPOSIT(id))}
                className="flex items-center gap-2"
              >
                <ArrowDownLeft className="stroke-2" />
                Deposit
              </Button>
            )}
            {!['FROZEN', 'CANCELLED'].includes(account.status) && (
              <Button
                onClick={() => navigate(ROUTES.WITHDRAW(id))}
                className="flex items-center gap-2"
              >
                Withdraw
                <ArrowUpRight className="stroke-2" />
              </Button>
            )}
          </div>
          {canCancel && !hasZeroBalance && (
            <p className="mt-2 text-sm text-muted-foreground">
              Withdraw the full balance before cancelling this account.
            </p>
          )}
        </CardContent>{' '}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>

        <CardContent>
          {account.transactions?.length ? (
            account.transactions.map((tx) => (
              <Link
                key={tx.id}
                transaction={tx}
                to={`/dashboard/transactions/${tx.id}`}
              >
                <TransactionItem transaction={tx}></TransactionItem>
              </Link>
            ))
          ) : (
            <p>No transactions yet.</p>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={isRenaming}
        onOpenChange={(open) => {
          if (!renameAccount.isPending) {
            setIsRenaming(open);
          }
        }}
      >
        <DialogContent
          className="sm:max-w-md"
          overlayClassName="bg-black/25 backdrop-blur-sm supports-backdrop-filter:backdrop-blur-sm"
        >
          <DialogHeader>
            <DialogTitle>Rename savings account</DialogTitle>
            <DialogDescription>
              Choose a new name for this account.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={saveName} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="savings-name">Account name</Label>
              <Input
                id="savings-name"
                value={name}
                maxLength={100}
                onChange={(event) => setName(event.target.value)}
                required
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsRenaming(false)}
                disabled={renameAccount.isPending}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={renameAccount.isPending}>
                {renameAccount.isPending ? 'Saving...' : 'Save name'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={isCancelDialogOpen}
        onOpenChange={setIsCancelDialogOpen}
      >
        <AlertDialogContent className="border border-destructive/30 bg-destructive/3 ring-destructive/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-destructive">
              Cancel this savings account?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Cancellation is permanent. The account must have a zero balance
              before it can be cancelled.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep account</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() =>
                accountActions.cancel.mutate(id, {
                  onSuccess: () => setIsCancelDialogOpen(false),
                })
              }
              disabled={accountActions.cancel.isPending || !hasZeroBalance}
            >
              Cancel account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
