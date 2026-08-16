import { SessionsList } from '@/features/account/components/SessionsList';

export default function SessionsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-medium">Sessions</h2>
        <p className="text-sm text-muted-foreground">
          Review devices where you are signed in.
        </p>
      </div>

      <SessionsList />
    </div>
  );
}
