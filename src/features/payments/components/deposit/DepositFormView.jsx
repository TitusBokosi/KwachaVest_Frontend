import { DepositForm } from '../DepositForm';
import { BackButton } from '../shared/BackButton';
import { PageContainer } from '../shared/PageContainer';

export function DepositFormView({ accountId, account, onSuccess, onBack }) {
  return (
    <PageContainer>
      <BackButton onClick={onBack} />
      <div className="space-y-8 sm:space-y-10">
        <header className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Deposit Funds
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Add money to your savings account securely and start growing your
            savings.
          </p>
        </header>
        <section className="max-w-2xl border-l-2 border-primary pl-4 py-1">
          <p className="text-xs tracking-wider font-semibold text-muted-foreground mb-1">
            Depositing into
          </p>
          <h2 className="text-base sm:text-lg font-semibold text-foreground break-words">
            {account.name}
          </h2>
        </section>
        <section className="w-full max-w-2xl">
          <DepositForm
            savingsAccountId={accountId}
            onSuccess={onSuccess}
          />
        </section>
      </div>
    </PageContainer>
  );
}
