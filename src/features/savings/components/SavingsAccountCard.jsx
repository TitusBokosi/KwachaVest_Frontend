import { Card, CardTitle } from '@/components/ui/card';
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
    return {
      percentage: 0,
      isComplete: false,
      rightLabel: '—',
    };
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
      : `Matures: ${new Date(maturityDate).toLocaleDateString()}`,
  };
}

export function SavingsAccountCard({ account }) {
  const { percentage, isComplete, rightLabel } = getProgress(account);

  const balance = Number(account.balance).toLocaleString();

  return (
    <div
      className="
      p-4
      transition-colors duration-200
      hover:bg-muted/30
      rounded-4xl
    "
    >
      {/*mobile view*/}
      <div className="flex flex-col gap-2.5 md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <CardTitle className="text-sm font-semibold truncate">
              {account.name}
            </CardTitle>

            {account.status !== 'ACTIVE' && (
              <SavingsStatusBadge status={account.status} />
            )}
          </div>

          <div className="text-right shrink-0">
            <p className="text-[10px] text-muted-foreground">Current balance</p>
            <p className="text-base font-bold tabular-nums">MWK {balance}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t pt-2">
          <span className="text-xs text-muted-foreground truncate">
            {account.type === 'TARGET_BASED'
              ? `Target: MWK ${Number(
                  account.targetBasedDetails?.target ?? 0,
                ).toLocaleString()}`
              : rightLabel}
          </span>
          <p className="text-xs text-muted-foreground truncate"></p>

          <span
            className={`text-xs font-medium shrink-0 ${
              isComplete ? 'text-emerald-600' : 'text-muted-foreground'
            }`}
          >
            {account.type === 'TARGET_BASED'
              ? `${percentage.toFixed(0)}% `
              : `${percentage.toFixed(0)}% `}
          </span>
        </div>
      </div>

      <div
        className="
  hidden md:grid
  md:grid-cols-[1.3fr_1.2fr_1fr_1fr]
  md:items-center
  md:gap-6
"
      >
        <div className="min-w-0 flex items-center gap-2">
          <CardTitle className="text-sm truncate">{account.name}</CardTitle>

          {account.status !== 'ACTIVE' && (
            <SavingsStatusBadge status={account.status} />
          )}
        </div>

        <p
          className={`text-sm font-medium truncate ${
            isComplete ? 'text-emerald-600' : 'text-muted-foreground'
          }`}
        >
          {rightLabel}
        </p>

        <div className="flex items-center gap-2 min-w-0">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full ${
                isComplete ? 'bg-emerald-500' : 'bg-primary'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <span className="text-xs text-muted-foreground tabular-nums">
            {percentage.toFixed(0)}%
          </span>
        </div>

        <p className="text-right font-semibold text-sm tabular-nums whitespace-nowrap">
          MWK {balance}
        </p>
      </div>
    </div>
  );
}
