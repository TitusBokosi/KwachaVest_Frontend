import { useState } from 'react';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PaginationControls } from '@/components/common/PaginationControls';

import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { getPaginatedData } from '@/lib/pagination';

import { useAuditLogs } from '@/features/admin/hooks/useAuditLogs';

export default function AdminAuditLogsPage() {
  const [userId, setUserId] = useState('');
  const [userIdInput, setUserIdInput] = useState('');
  const [action, setAction] = useState('');
  const [entityType, setEntityType] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useAuditLogs({
    ...(userId.trim() && { userId: userId.trim() }),
    ...(action.trim() && { action: action.trim() }),
    ...(entityType.trim() && {
      entityType: entityType.trim(),
    }),
    ...(from && { from: new Date(`${from}T00:00:00`).toISOString() }),
    ...(to && { to: new Date(`${to}T23:59:59`).toISOString() }),
    page,
    pageSize: 50,
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-destructive">
        Unable to load audit logs.
      </div>
    );
  }

  const pageData = getPaginatedData(data);
  const logs = pageData.items;

  return (
    <div className="w-full min-w-0 space-y-6 ">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Audit Logs
        </h1>

        <p className="text-sm text-muted-foreground">
          Review administrative activity across the platform.
        </p>
      </div>

      <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
        <input
          value={userIdInput}
          onChange={(event) => setUserIdInput(event.target.value)}
          placeholder="Filter by user ID"
          className="h-10 w-full rounded-md border bg-background px-3 text-sm sm:max-w-xs"
        />
        <Button
          variant="outline"
          onClick={() => {
            setUserId(userIdInput.trim());
            setPage(1);
          }}
        >
          Apply user filter
        </Button>
        <input
          value={action}
          onChange={(event) => {
            setAction(event.target.value);
            setPage(1);
          }}
          placeholder="Filter by action"
          className="h-10 w-full rounded-md border bg-background px-3 text-sm sm:max-w-xs"
        />

        <input
          value={entityType}
          onChange={(event) => {
            setEntityType(event.target.value);
            setPage(1);
          }}
          placeholder="Filter by entity type"
          className="h-10 w-full rounded-md border bg-background px-3 text-sm sm:max-w-xs"
        />
        <input
          type="date"
          aria-label="Audit log from date"
          value={from}
          onChange={(event) => {
            setFrom(event.target.value);
            setPage(1);
          }}
          className="h-10 rounded-md border bg-background px-3 text-sm"
        />
        <input
          type="date"
          aria-label="Audit log to date"
          value={to}
          onChange={(event) => {
            setTo(event.target.value);
            setPage(1);
          }}
          className="h-10 rounded-md border bg-background px-3 text-sm"
        />
      </div>

      {logs.length === 0 ? (
        <Card>
          <CardContent className="flex min-h-[200px] items-center justify-center">
            <p className="text-sm text-muted-foreground">
              No audit logs found.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {logs.map((log) => (
            <Card key={log.id}>
              <CardContent className="min-w-0 p-4">
                <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <Badge variant="outline">
                        {log.action ?? 'Unknown action'}
                      </Badge>

                      {log.entityType && (
                        <Badge variant="secondary">{log.entityType}</Badge>
                      )}
                    </div>

                    <p className="break-words text-sm">
                      {log.description ??
                        log.message ??
                        'Administrative activity recorded.'}
                    </p>

                    {log.userId && (
                      <p className="break-all text-xs text-muted-foreground">
                        User: {log.userId}
                      </p>
                    )}
                  </div>

                  <time className="shrink-0 text-xs text-muted-foreground">
                    {formatDate(log.createdAt)}
                  </time>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <PaginationControls
        page={pageData.page ?? page}
        totalPages={pageData.totalPages ?? 0}
        onPageChange={setPage}
      />
    </div>
  );
}


function formatDate(value) {
  if (!value) return '—';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString();
}
