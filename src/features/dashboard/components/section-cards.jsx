import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import piggyBank from '@/features/dashboard/assets/piggyBank.jpeg';
import { WalletIcon, PlusIcon } from 'lucide-react';
import { useAuthStore } from '@/features/auth/stores/authStore';

import { useDashboardOverview } from '@/features/dashboard/hooks/useDashboardOverview';
import { Button } from '@base-ui/react';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function SectionCards() {
  const { totalBalance, savingsAccounts, isLoading } = useDashboardOverview();
  const user = useAuthStore((state) => state.user);
  const name =
    [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'User';

  const greeting = getGreeting();

  if (isLoading) {
    return null;
  }

  return (
    <div className="">
      {savingsAccounts.length > 0 && (
        <>
          <Card className="@container/card relative overflow-hidden border-0 text-gray-300">
            <img
              src={piggyBank}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-green-950 via-green-950/95 to-transparent" />

            <div className="relative z-10 py-4 flex flex-col gap-4">
              <CardHeader className="flex flex-col gap-4">
                <p className="flex flex-col text-lg">
                  {greeting}, <span className="font-bold">{name}</span>
                </p>
                <div className="p-4 gap-3 border-l-1 lg:border-1 w-full mx-4 lg:w-1/2 border-gray-300 flex flex-col lg:rounded-lg">
                  <CardDescription className="text-gray-400">
                    Total Savings Balance
                  </CardDescription>

                  <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                    MWK {Number(totalBalance).toLocaleString()}
                  </CardTitle>

                  <Badge
                    variant="outline"
                    className="border-primary-foreground/40 text-gray-300"
                  >
                    <WalletIcon />
                    Savings
                  </Badge>
                  <p> Across all your savings accounts</p>
                </div>
              </CardHeader>
              <Button className="bg-ring rounded-md  font-bold p-2 w-fit mx-4 mt-4">
                Create a savings account
              </Button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
