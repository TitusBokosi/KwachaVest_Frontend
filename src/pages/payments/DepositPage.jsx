import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useSavingsAccount } from '@/features/savings/hooks/useSavingsAccount';
import { usePaymentTransactionStatus } from '@/features/payments/hooks/usePaymentTransactionStatus';
import { DepositForm } from '@/features/payments/components/DepositForm';
import { ROUTES } from '@/constants/Routes';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowLeft,
  AlertTriangle,
  Clock,
} from 'lucide-react';

export default function DepositPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: accountResponse, isLoading: isLoadingAccount } = useSavingsAccount(id);
  const account = accountResponse?.data;

  const [transaction, setTransaction] = useState(null);
  const [isPolling, setIsPolling] = useState(false);
  const [pollTimeout, setPollTimeout] = useState(false);

  // Poll transaction status if we have a transaction ID and isPolling is true
  const { data: polledTxResponse } = usePaymentTransactionStatus(
    transaction?.id,
    isPolling
  );
  const polledTx = polledTxResponse?.data ?? polledTxResponse;

  // Handle polling timeout
  useEffect(() => {
    let timer;
    if (isPolling) {
      setPollTimeout(false);
      timer = setTimeout(() => {
        setIsPolling(false);
        setPollTimeout(true);
      }, 60000); // 60 seconds timeout
    }
    return () => clearTimeout(timer);
  }, [isPolling]);

  // Monitor polled transaction status changes
  useEffect(() => {
    if (polledTx) {
      if (polledTx.status === 'SUCCESS') {
        setIsPolling(false);
        // Invalidate relevant queries to fetch fresh server state
        queryClient.invalidateQueries({ queryKey: ['savings-accounts'] });
        queryClient.invalidateQueries({ queryKey: ['savings-account', id] });
        queryClient.invalidateQueries({ queryKey: ['transactions'] });
        queryClient.invalidateQueries({ queryKey: ['saved-payment-methods'] });
      } else if (polledTx.status === 'FAILED') {
        setIsPolling(false);
      }
    }
  }, [polledTx, id, queryClient]);

  if (isLoadingAccount) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!account) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-destructive">Account Not Found</h2>
        <p className="text-muted-foreground mt-2">
          The requested savings account does not exist or you do not have permission to view it.
        </p>
        <Button className="mt-4" onClick={() => navigate(ROUTES.SAVINGS)}>
          Back to Savings
        </Button>
      </div>
    );
  }

  const handleDepositInitiated = (tx) => {
    setTransaction(tx);
    setIsPolling(true);
  };

  const handleTryAgain = () => {
    setTransaction(null);
    setPollTimeout(false);
    setIsPolling(false);
  };

  // Determine current display state
  const currentStatus = polledTx?.status ?? transaction?.status;

  // 1. Account Status Protection (Only allow deposit if ACTIVE)
  if (account.status !== 'ACTIVE' && !transaction) {
    return (
      <div className="max-w-xl mx-auto space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate(ROUTES.SAVINGS_DETAIL(id))}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-2 h-2" /> Back to Account
        </Button>
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="pt-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-destructive">Deposit Restricted</h2>
            <p className="text-sm text-muted-foreground">
              Deposits are only allowed on ACTIVE savings accounts. This account is currently{' '}
              <Badge variant="outline" className="capitalize text-destructive border-destructive">
                {account.status.toLowerCase()}
              </Badge>
              .
            </p>
            <Button onClick={() => navigate(ROUTES.SAVINGS_DETAIL(id))} className="mt-2">
              Back to Account
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 2. Polling Timeout State
  if (pollTimeout) {
    return (
      <Card className="max-w-md mx-auto border-amber-200/50 bg-amber-500/5">
        <CardContent className="pt-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto animate-pulse">
            <Clock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Processing Payment...</h2>
          <p className="text-sm text-muted-foreground leading-relaxed px-4">
            Your payment is still processing. We'll notify you once it has been confirmed.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => navigate(ROUTES.SAVINGS_DETAIL(id))} className="w-full sm:w-auto">
              View Account
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate(ROUTES.TRANSACTIONS)}
              className="w-full sm:w-auto"
            >
              View Transactions
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // 3. Processing State
  if (isPolling || (transaction && currentStatus === 'PROCESSING')) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="pt-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold">Deposit Processing</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We've sent a payment prompt to{' '}
              <span className="font-semibold text-foreground">
                {transaction?.payerPhoneNumber}
              </span>
              . Approve the payment on your phone to complete this deposit.
            </p>
          </div>
          <div className="text-xs font-medium text-muted-foreground animate-pulse">
            Waiting for payment confirmation...
          </div>
        </CardContent>
      </Card>
    );
  }

  // 4. Success State
  if (transaction && currentStatus === 'SUCCESS') {
    return (
      <Card className="max-w-md mx-auto border-emerald-200/50 bg-emerald-500/5">
        <CardContent className="pt-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-foreground">Deposit Successful!</h2>
            <p className="text-sm text-muted-foreground">Your transaction has been processed.</p>
          </div>

          <div className="bg-background/80 border border-border p-4 rounded-xl space-y-3 text-sm text-left">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Account</span>
              <span className="font-medium text-foreground">{account.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount Credited</span>
              <span className="font-bold text-emerald-600">
                MWK {transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Provider</span>
              <span className="font-medium text-foreground capitalize">
                {transaction.provider.toLowerCase()}
              </span>
            </div>
            {transaction.id && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono text-xs text-foreground truncate max-w-[180px]">
                  {transaction.id}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button onClick={() => navigate(ROUTES.SAVINGS_DETAIL(id))} className="flex-1 font-semibold">
              View Account
            </Button>
            {transaction.id && (
              <Button
                variant="outline"
                onClick={() => navigate(ROUTES.TRANSACTION_DETAIL(transaction.id))}
                className="flex-1 font-semibold"
              >
                View Transaction
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  // 5. Failure State
  if (transaction && currentStatus === 'FAILED') {
    return (
      <Card className="max-w-md mx-auto border-destructive/20 bg-destructive/5">
        <CardContent className="pt-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
            <XCircle className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-destructive">Deposit Failed</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We couldn't process this deposit. Make sure your mobile money account has enough
              funds and that you authorized the prompt.
            </p>
          </div>

          {transaction.id && (
            <div className="bg-background/80 border border-border p-3.5 rounded-xl space-y-2 text-xs text-left font-mono">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transaction ID:</span>
                <span className="text-foreground truncate max-w-[200px]">{transaction.id}</span>
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Button onClick={handleTryAgain} className="flex-1 font-semibold">
              Try Again
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate(ROUTES.SAVINGS_DETAIL(id))}
              className="flex-1 font-semibold"
            >
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // 6. Default Form State
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate(ROUTES.SAVINGS_DETAIL(id))}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Account
      </Button>

      <Card>
        <CardHeader className="space-y-1">
          <div className="flex justify-between items-start">
            <CardTitle className="text-2xl font-bold">Deposit Funds to {account.name}</CardTitle>
         
          </div>
         
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Account Context Card */}
          <div className="grid grid-cols-2 gap-4 bg-muted/30 p-4 rounded-xl border border-border text-sm">
            <div>
              <span className="text-xs text-muted-foreground block">Account Balance</span>
              <span className="font-bold text-lg text-foreground">
                MK {Number(account.balance).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div>
              <span className="text-xs text-muted-foreground block">Savings Type</span>
              <span className="font-semibold text-foreground capitalize">
                {account.type.replace('_', ' ').toLowerCase()}
              </span>
            </div>
          </div>

          <DepositForm savingsAccountId={id} onSuccess={handleDepositInitiated} />
        </CardContent>
      </Card>
    </div>
  );
}
