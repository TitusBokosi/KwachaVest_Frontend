// savings.jsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ROUTES } from '@/constants/Routes';
import { useNavigate, Link } from 'react-router-dom';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import texture from '../assets/texture.svg';

export function Savings({ isLoading, isError, savingsAccounts, onRetry }) {
  const navigate = useNavigate();

  const getAccountStyles = (type) => {
    if (type === 'TARGET_BASED') {
      return {
        card: 'bg-green-950 hover:bg-green-900',
        muted: 'text-green-100/70',
        badge: 'bg-amber-500 text-white hover:bg-amber-500',
        texture: 'opacity-20',
      };
    }
    return {
      card: 'bg-blue-950 hover:bg-blue-900',
      muted: 'text-blue-100/70',
      badge: 'bg-amber-500 text-white hover:bg-amber-500',
      texture: 'opacity-20',
    };
  };

  if (isError) {
    return null;
  }

  const previewAccounts = (savingsAccounts ?? []).slice(0, 3);
  const hasMoreAccounts = (savingsAccounts ?? []).length > 3;

  return (
    <div className="mt-10 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-2xl font-bold">Your Accounts</h3>
        {hasMoreAccounts && (
          <Button asChild variant="outline" size="sm">
            <Link to="/dashboard/savings">See more</Link>
          </Button>
        )}
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : !previewAccounts.length ? (
        <div className="rounded-xl border-2  border-border/70 bg-muted/10 px-4 py-5 text-sm text-muted-foreground">
          No savings accounts yet. Start by creating your first one from the
          overview above.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {previewAccounts.map((account) => {
            const styles = getAccountStyles(account.type);
            return (
              <Card
                key={account.id}
                className={`@container/card group relative cursor-pointer overflow-hidden border-none text-white transition-colors duration-200 ${styles.card}`}
                onClick={() => navigate(ROUTES.SAVINGS_DETAIL(account.id))}
              >
                <img
                  src={texture}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${styles.texture}`}
                />
                <div className="pointer-events-none absolute inset-0 bg-black/5" />
                <div className="relative z-10 py-4">
                  <CardHeader>
                    <CardTitle className="flex flex-col justify-between gap-4 text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                      <div className="flex justify-between gap-4">
                        <p className="text-md font-light">{account.name}</p>
                        <Badge className={styles.badge}>
                          {account.withdrawalPolicy}
                        </Badge>
                      </div>
                      <p className="mb-4">
                        MWK {Number(account.balance).toLocaleString()}
                      </p>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {account.type === 'TARGET_BASED' ? (
                      <p className="text-lg font-bold">
                        Target:
                        <span className={`text-sm font-light ${styles.muted}`}>
                          {' '}
                          {account.targetBasedDetails?.target}
                        </span>
                      </p>
                    ) : (
                      <p className="text-lg font-bold">
                        Matures:
                        <span className={`text-sm font-light ${styles.muted}`}>
                          {' '}
                          {account.timeBasedDetails?.maturityDate.slice(0, 10)}
                        </span>
                      </p>
                    )}
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
