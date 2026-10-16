// section-cards.jsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import piggyBank from '@/features/dashboard/assets/piggyBank.jpeg';
import { PiggyBank, PlusIcon } from 'lucide-react';

import { ROUTES } from '../../../constants/Routes';
import { Link } from 'react-router-dom';

import { Button } from '@base-ui/react';

export function SectionCards({
  isLoading,
  isError,
  totalBalance,
  savingsAccounts,
  onRetry,
}) {
  const hasAccounts = (savingsAccounts?.length ?? 0) > 0;

  if (isLoading) {
    return (
      <div>
        <Card className="@container/card border-0">
          <CardHeader className="flex flex-col gap-4 py-4">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-20 w-full max-w-sm" />
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (isError) {
    return null;
  }

  return (
    <div className="relative z-10 py-4 flex flex-col gap-4 justify-center ">
      <div className="flex text-center flex-col items-center gap-4">
        {hasAccounts ? (
          <div className="p-4   w-full    flex flex-col">
            <CardDescription className="mb-3">
              Total Savings Balance
            </CardDescription>
            <div className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              MWK {Number(totalBalance).toLocaleString()}
            </div>
            <p className="text-gray-400 text-sm">
              Across all your savings accounts
            </p>
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-xl flex-col items-center justify-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-200">
              <PiggyBank className="size-6" />
            </div>

            <div className="space-y-2">
              <CardDescription className="text-sm uppercase tracking-[0.18em] text-emerald-100/75">
                Getting started
              </CardDescription>
              <CardTitle className="text-xl font-semibold text-white @[250px]/card:text-2xl">
                Open your first savings account
              </CardTitle>
              <p className="text-sm text-emerald-50/80">
                Set a target or a fixed term and start building your savings
                with a goal in mind.
              </p>
              <div className="flex justify-center mt-6">
                <Link to={ROUTES.CREATE_SAVINGS}>
                  <Button className="bg-ring rounded-md font-bold p-2 w-fit flex items-center gap-2">
                    Create a savings account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {hasAccounts && (
        <Link to={ROUTES.CREATE_SAVINGS} className="self-center">
          <Button className="bg-ring text-white rounded-md font-bold p-2 px-4 w-fit mx-4 mt-4 flex items-center gap-2">
            <PlusIcon className="size-4 stroke-4  " />
            Add account
          </Button>
        </Link>
      )}
    </div>
  );
}
