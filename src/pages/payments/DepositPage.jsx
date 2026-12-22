import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';

import { ROUTES } from '@/constants/Routes';
import { usePaymentTransactionStatus } from '@/features/payments/hooks/usePaymentTransactionStatus';
import { useSavingsAccount } from '@/features/savings/hooks/useSavingsAccount';
import { AccountNotFoundView } from '@/features/payments/components/shared/AccountNotFoundView';
import { LoadingAccountView } from '@/features/payments/components/shared/LoadingAccountView';
import { DepositFailureView } from '@/features/payments/components/deposit/DepositFailureView';
import { DepositFormView } from '@/features/payments/components/deposit/DepositFormView';
import { DepositProcessingView } from '@/features/payments/components/deposit/DepositProcessingView';
import { DepositRestrictedView } from '@/features/payments/components/deposit/DepositRestrictedView';
import { DepositSuccessView } from '@/features/payments/components/deposit/DepositSuccessView';
import { DepositTimeoutView } from '@/features/payments/components/deposit/DepositTimeoutView';

export default function DepositPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: accountResponse, isLoading: isLoadingAccount } =
    useSavingsAccount(id);
  const account = accountResponse?.data;

  const [transaction, setTransaction] = useState(null);
  const [isPolling, setIsPolling] = useState(false);
  const [pollTimeout, setPollTimeout] = useState(false);

  const { data: polledTxResponse } = usePaymentTransactionStatus(
    transaction?.id,
    isPolling,
  );
  const polledTx = polledTxResponse?.data ?? polledTxResponse;

  useEffect(() => {
    let timer;

    if (isPolling) {
      timer = setTimeout(() => {
        setIsPolling(false);
        setPollTimeout(true);
      }, 60000);
    }

    return () => clearTimeout(timer);
  }, [isPolling]);

  useEffect(() => {
    if (!polledTx) return;

    if (polledTx.status === 'SUCCESS') {
      setTimeout(() => setIsPolling(false), 0);
      queryClient.invalidateQueries({ queryKey: ['savings-accounts'] });
      queryClient.invalidateQueries({ queryKey: ['savings-account', id] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['saved-payment-methods'] });
    }

    if (polledTx.status === 'FAILED') {
      setTimeout(() => setIsPolling(false), 0);
    }
  }, [polledTx, id, queryClient]);

  const handleDepositInitiated = (tx) => {
    setTransaction(tx);
    setPollTimeout(false);
    setIsPolling(true);
  };

  const handleTryAgain = () => {
    setTransaction(null);
    setPollTimeout(false);
    setIsPolling(false);
  };

  const handleBack = () => navigate(ROUTES.SAVINGS_DETAIL(id));
  const currentStatus = polledTx?.status ?? transaction?.status;

  if (isLoadingAccount) return <LoadingAccountView />;

  if (!account) {
    return (
      <AccountNotFoundView
        onBackToSavings={() => navigate(ROUTES.SAVINGS)}
      />
    );
  }

  if (account.status !== 'ACTIVE' && !transaction) {
    return <DepositRestrictedView account={account} onBack={handleBack} />;
  }

  if (pollTimeout) {
    return (
      <DepositTimeoutView
        onViewAccount={handleBack}
        onViewTransactions={() => navigate(ROUTES.TRANSACTIONS)}
      />
    );
  }

  if (isPolling || (transaction && currentStatus === 'PROCESSING')) {
    return <DepositProcessingView transaction={transaction} />;
  }

  if (transaction && currentStatus === 'SUCCESS') {
    return (
      <DepositSuccessView
        transaction={transaction}
        account={account}
        onViewAccount={handleBack}
        onViewTransaction={() =>
          navigate(ROUTES.TRANSACTION_DETAIL(transaction.id))
        }
      />
    );
  }

  if (transaction && currentStatus === 'FAILED') {
    return (
      <DepositFailureView
        transaction={transaction}
        onRetry={handleTryAgain}
        onBack={handleBack}
      />
    );
  }

  return (
    <DepositFormView
      accountId={id}
      account={account}
      onSuccess={handleDepositInitiated}
      onBack={handleBack}
    />
  );
}
