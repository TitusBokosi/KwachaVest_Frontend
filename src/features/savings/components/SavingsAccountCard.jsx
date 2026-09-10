import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

import { SavingsStatusBadge } from './SavingsStatusBadge';
import { Badge } from '@/components/ui/badge';
import texture from '../../../features/dashboard/assets/texture.svg';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/Routes';

export function SavingsAccountCard({ account }) {
  const navigate = useNavigate();
  const isTargetReached =
    account.type === 'TARGET_BASED' &&
    account.targetBasedDetails?.target != null &&
    Number(account.balance) >= Number(account.targetBasedDetails.target);
  const isTimeReached =
    account.type === 'TIME_BASED' &&
    account.timeBasedDetails?.maturityDate &&
    new Date(account.timeBasedDetails.maturityDate).getTime() <= Date.now();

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
  const styles = getAccountStyles(account.type);
  return (
    <Card
      key={account.id}
      className={`@container/card group relative  cursor-pointer overflow-hidden border-none text-white transition-colors duration-200 ${styles.card}`}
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

              <Badge className={styles.badge}>{account.withdrawalPolicy}</Badge>
            </div>

            <p className="mb-4">
              MWK {Number(account.balance).toLocaleString()}
            </p>
          </CardTitle>
        </CardHeader>

        <CardContent>
          {account.type === 'TARGET_BASED' ? (
            isTargetReached ? (
              <p className="text-sm font-semibold text-emerald-300">
                Target reached
              </p>
            ) : (
              <p className="text-lg font-bold">
                Target:
                <span className={`text-sm font-light ${styles.muted}`}>
                  {' MK'}
                  {account.targetBasedDetails?.target}
                </span>
              </p>
            )
          ) : isTimeReached ? (
            <p className="text-sm font-semibold text-emerald-300">
              Time reached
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
}
