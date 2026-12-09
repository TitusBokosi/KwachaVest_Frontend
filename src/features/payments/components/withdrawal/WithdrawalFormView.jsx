import { WithdrawalForm } from '../WithdrawalForm';
import { BackButton } from '../shared/BackButton';
import { PageContainer } from '../shared/PageContainer';

export function WithdrawalFormView({
  account,
  targetDetail,
  onSuccess,
  onBack,
}) {
  return (
    <PageContainer>
      <BackButton onClick={onBack} />
      <div className="space-y-8 sm:space-y-10">
        <header className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Withdraw Funds
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Withdraw funds from your savings account securely.
          </p>
        </header>
        <section className="max-w-2xl border-l-2 border-primary pl-4 py-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <p className="text-xs tracking-wider font-semibold text-muted-foreground">
              Withdrawing from
            </p>
          </div>
          <h2 className="text-base sm:text-lg font-semibold text-foreground break-words">
            {account.name}
          </h2>
        </section>
        <section className="w-full max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 border-y border-border py-5">
            <div className="min-w-0 space-y-1">
              <span className="text-xs font-medium text-muted-foreground">
                Available Balance
              </span>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground break-words">
                MK{' '}
                {Number(account.balance).toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <div className="min-w-0 space-y-1">
              <span className="text-xs font-medium text-muted-foreground">
                Withdrawal Policy
              </span>
              <p className="text-sm font-semibold text-foreground capitalize">
                {account.withdrawalPolicy.toLowerCase()}
              </p>
              {account.withdrawalPolicy === 'FLEXIBLE' && (
                <p className="text-xs text-muted-foreground leading-relaxed">
                  5% early-withdrawal penalty will apply.
                </p>
              )}
              {targetDetail && (
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {targetDetail}
                </p>
              )}
            </div>
          </div>
        </section>
        <section className="w-full max-w-2xl">
          <WithdrawalForm account={account} onSuccess={onSuccess} />
        </section>
      </div>
    </PageContainer>
  );
}
