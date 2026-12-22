import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';

import { ROUTES } from '@/constants/Routes';
import {
  calculateWithdrawal,
  isEarlyWithdrawal,
} from '@/features/payments/components/WithdrawalBreakdownPreview';
import { AccountNotFoundView } from '@/features/payments/components/shared/AccountNotFoundView';
import { LoadingAccountView } from '@/features/payments/components/shared/LoadingAccountView';
import { WithdrawalFailureView } from '@/features/payments/components/withdrawal/WithdrawalFailureView';
import { WithdrawalFormView } from '@/features/payments/components/withdrawal/WithdrawalFormView';
import { WithdrawalLockedView } from '@/features/payments/components/withdrawal/WithdrawalLockedView';
import { WithdrawalProcessingView } from '@/features/payments/components/withdrawal/WithdrawalProcessingView';
import { WithdrawalRestrictedView } from '@/features/payments/components/withdrawal/WithdrawalRestrictedView';
import { WithdrawalSuccessView } from '@/features/payments/components/withdrawal/WithdrawalSuccessView';
import { WithdrawalTimeoutView } from '@/features/payments/components/withdrawal/WithdrawalTimeoutView';
import { usePaymentTransactionStatus } from '@/features/payments/hooks/usePaymentTransactionStatus';
import { useSavingsAccount } from '@/features/savings/hooks/useSavingsAccount';

export default function WithdrawPage() {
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

  const handleWithdrawInitiated = (tx) => {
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

  const earlyLockedWithdrawal =
    !transaction &&
    account?.withdrawalPolicy === 'LOCKED' &&
    isEarlyWithdrawal(account);

  const lockedWithdrawalMessage = account
    ? account.type === 'TIME_BASED'
      ? `This account can be withdrawn from on ${new Date(
          account.timeBasedDetails.maturityDate,
        ).toLocaleDateString()}.`
      : `This account can be withdrawn from once its target of MWK ${Number(
          account.targetBasedDetails.target,
        ).toLocaleString()} has been reached.`
    : '';

  let targetDetail = null;
  if (account?.withdrawalPolicy === 'LOCKED') {
    if (account.type === 'TIME_BASED' && account.timeBasedDetails) {
      targetDetail = `Matures on: ${new Date(
        account.timeBasedDetails.maturityDate,
      ).toLocaleDateString()}`;
    } else if (account.type === 'TARGET_BASED' && account.targetBasedDetails) {
      targetDetail = `Savings Target: MWK ${Number(
        account.targetBasedDetails.target,
      ).toLocaleString()}`;
    }
  }

  if (isLoadingAccount) return <LoadingAccountView />;

  if (!account) {
    return (
      <AccountNotFoundView
        onBackToSavings={() => navigate(ROUTES.SAVINGS)}
      />
    );
  }

  if (
    (account.status === 'FROZEN' || account.status === 'CANCELLED') &&
    !transaction
  ) {
    return <WithdrawalRestrictedView account={account} onBack={handleBack} />;
  }

  if (earlyLockedWithdrawal) {
    return (
      <WithdrawalLockedView
        message={lockedWithdrawalMessage}
        onBack={handleBack}
      />
    );
  }

  if (pollTimeout) {
    return (
      <WithdrawalTimeoutView
        onViewAccount={handleBack}
        onViewTransactions={() => navigate(ROUTES.TRANSACTIONS)}
      />
    );
  }

  if (isPolling || (transaction && currentStatus === 'PROCESSING')) {
    return <WithdrawalProcessingView transaction={transaction} />;
  }

  if (transaction && currentStatus === 'SUCCESS') {
    return (
      <WithdrawalSuccessView
        transaction={transaction}
        account={account}
        breakdown={calculateWithdrawal(transaction.amount, account)}
        onViewAccount={handleBack}
        onViewTransaction={() =>
          navigate(ROUTES.TRANSACTION_DETAIL(transaction.id))
        }
      />
    );
  }

  if (transaction && currentStatus === 'FAILED') {
    return (
      <WithdrawalFailureView
        transaction={transaction}
        onRetry={handleTryAgain}
        onBack={handleBack}
      />
    );
  }

  return (
    <WithdrawalFormView
      account={account}
      targetDetail={targetDetail}
      onSuccess={handleWithdrawInitiated}
      onBack={handleBack}
    />
  );
}
