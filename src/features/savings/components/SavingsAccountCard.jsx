import {
  Card,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { SavingsStatusBadge } from './SavingsStatusBadge';

function getProgress(account) {
  const now = Date.now();

  if (account.type === 'TARGET_BASED') {
    const target = Number(account.targetBasedDetails?.target ?? 0);
    const balance = Number(account.balance);
    const percentage = target > 0 ? Math.min(100, (balance / target) * 100) : 0;
    const isComplete = target > 0 && balance >= target;

    return {
      percentage: Math.max(0, percentage),
      isComplete,
      rightLabel: isComplete
        ? 'Target reached'
        : `Target: MWK ${target.toLocaleString()}`,
    };
  }

  const maturityDate = account.timeBasedDetails?.maturityDate;
  if (!maturityDate) {
    return { percentage: 0, isComplete: false, rightLabel: '—' };
  }

  const created = new Date(
    account.timeBasedDetails?.startDate ?? account.createdAt,
  ).getTime();
  const maturity = new Date(maturityDate).getTime();
  const span = maturity - created;
  const isComplete = now >= maturity;
  const percentage =
    span > 0 ? Math.min(100, ((now - created) / span) * 100) : 100;

  return {
    percentage: Math.max(0, percentage),
    isComplete,
    rightLabel: isComplete
      ? 'Matured'
      : `Matures: ${new Date(maturity).toLocaleDateString()}`,
  };
}

export function SavingsAccountCard({ account }) {
  const { percentage, isComplete, rightLabel } = getProgress(account);

  return (
    <Card
      key={account.id}
      className="w-full cursor-pointer transition-colors hover:border-primary/40"
    >
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col items-start justify-between gap-2">
            <CardTitle className=" ">{account.name}</CardTitle>
            {account.status != 'ACTIVE' && (
              <SavingsStatusBadge status={account.status} />
            )}
            <span
              className={
                isComplete
                  ? 'text-sm font-medium text-emerald-600'
                  : 'text-sm text-muted-foreground'
              }
            >
              {rightLabel}
            </span>
          </div>
          <span className=" font-semibold tabular-nums text-foreground text-lg text-right">
            MWK {Number(account.balance).toLocaleString()}
          </span>
        </div>

        {/* Row 2 — progress track, gray by default, blue→green fill */}

        <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-[width] duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </CardHeader>
    </Card>
  );
}
