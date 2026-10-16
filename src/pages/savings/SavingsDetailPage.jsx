import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

import { useSavingsAccount } from '@/features/savings/hooks/useSavingsAccount';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { SavingsStatusBadge } from '@/features/savings/components/SavingsStatusBadge';
import { ROUTES } from '@/constants/Routes';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import TransactionItem from '@/features/dashboard/components/Transaction';

export default function SavingsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useSavingsAccount(id);

  const [timeRemaining, setTimeRemaining] = useState(null);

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
    ? Math.min((account.balance / target) * 100, 100)
    : null;

  return (
    <div className="space-y-6">
      <Card className="px-4">
        <CardTitle>
          <div className=" flex items-center justify-between w-full ">
            <h1 className="text-xl font-bold ">{account.name}</h1>
            <SavingsStatusBadge status={account.status} />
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
            <Button
              onClick={() => navigate(ROUTES.DEPOSIT(id))}
              className="flex flex-col w-fit justify-center bg-card hover:bg-transparent text-primary  h-fit items-center border-0"
            >
              <div className=" rounded-full flex items-center justify-center gap-2 p-2 px-4 bg-primary text-white hover:bg-primary/90">
                <ArrowDownLeft className="stroke-2"></ArrowDownLeft>

                <p>Deposit</p>
              </div>
            </Button>

            {account.status !== 'FROZEN' && (
              <Button
                onClick={() => navigate(ROUTES.WITHDRAW(id))}
                className="flex flex-col h-fit  w-fit justify-center text-primary bg-card items-center border-0 hover:bg-transparent"
              >
                <div className="p-2 px-4 rounded-full flex gap-2 justify-center items-center  w-fit bg-primary text-white hover:bg-primary/90">
                  <p>Withdraw</p>

                  <ArrowUpRight className="stroke-2"></ArrowUpRight>
                </div>
              </Button>
            )}
          </div>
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
    </div>
  );
}
