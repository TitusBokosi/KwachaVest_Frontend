import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function DashboardAccountsErrorState({ onRetry }) {
  return (
    <Card className="border border-destructive/20 bg-destructive/5 text-foreground shadow-sm">
      <CardHeader className="space-y-3 py-6">
        <CardTitle className="text-xl font-semibold text-foreground">
          Unable to load your savings accounts
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          We couldn’t load your account overview right now, so your total
          balance and account list are unavailable.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button type="button" variant="destructive" onClick={onRetry}>
          Try again
        </Button>
      </CardContent>
    </Card>
  );
}
