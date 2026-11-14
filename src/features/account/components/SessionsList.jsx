import { useState } from 'react';
import { PaginationControls } from '@/components/common/PaginationControls';
import { getPaginatedData } from '@/lib/pagination';

import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

import { useSessions } from '../hooks/useSessions';
import { useLogoutAllDevices } from '../hooks/useLogoutAllDevices';

function formatDate(value) {
  if (!value) {
    return 'Unknown';
  }

  return new Date(value).toLocaleString();
}

export function SessionsList() {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useSessions(page);
  const logoutAll = useLogoutAllDevices();

  const pageData = getPaginatedData(data);
  const sessions = pageData.items;

  const handleLogoutAll = () => {
    logoutAll.mutate();
    setConfirmOpen(false);
  };

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading sessions...</p>;
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive">
        Unable to load sessions. Please try again.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {sessions.length === 0 ? (
          <p className="text-sm text-muted-foreground">No active sessions found.</p>
        ) : (
          sessions.map((session) => (
            <div
              key={session.id}
              className="rounded-lg border p-4 text-sm"
            >
              <p className="font-medium">
                {session.deviceInfo || 'Unknown device'}
              </p>
              <p className="text-muted-foreground">
                IP: {session.ipAddress || 'Unknown'}
              </p>
              <p className="text-muted-foreground">
                Started: {formatDate(session.createdAt)}
              </p>
              <p className="text-muted-foreground">
                Expires: {formatDate(session.expiresAt)}
              </p>
            </div>
          ))
        )}
      </div>

      <Button
        variant="destructive"
        onClick={() => setConfirmOpen(true)}
        disabled={logoutAll.isPending}
      >
        Log out of all devices
      </Button>

      <PaginationControls
        page={pageData.page ?? page}
        totalPages={pageData.totalPages ?? 0}
        onPageChange={setPage}
      />

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Log out of all devices?</AlertDialogTitle>
            <AlertDialogDescription>
              This will end every active session, including this one. You will
              need to sign in again.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogoutAll}>
              Log out everywhere
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
